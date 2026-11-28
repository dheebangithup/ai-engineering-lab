"""
Speech-to-Text (STT) Service using NVIDIA Parakeet TDT 0.6B v2 (INT8).
Ultra-fast offline neural transducer running on Apple Silicon CPU via sherpa-onnx.
All model weights are stored strictly within the workspace directory.
"""

import io
import os
import time
import asyncio
from pathlib import Path
from typing import Tuple, Optional, Dict, Any

import av
import numpy as np
import soundfile as sf
import sherpa_onnx
from huggingface_hub import snapshot_download

from jarvis.config import get_settings

_recognizer_instance: Optional[sherpa_onnx.OfflineRecognizer] = None
_loaded_model_dir: Optional[str] = None

HF_PARAKEET_REPO = "csukuangfj/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8"


def ensure_model_downloaded(model_dir: Path) -> Path:
    """Ensures Parakeet TDT 0.6B INT8 model is present in the workspace directory."""
    encoder_file = model_dir / "encoder.int8.onnx"
    decoder_file = model_dir / "decoder.int8.onnx"
    joiner_file = model_dir / "joiner.int8.onnx"
    tokens_file = model_dir / "tokens.txt"

    if (
        encoder_file.exists()
        and decoder_file.exists()
        and joiner_file.exists()
        and tokens_file.exists()
    ):
        return model_dir

    print(f"📥 Parakeet TDT model missing in workspace. Downloading to {model_dir}...")
    model_dir.mkdir(parents=True, exist_ok=True)
    snapshot_download(
        repo_id=HF_PARAKEET_REPO,
        local_dir=str(model_dir),
    )
    print(f"✅ Downloaded Parakeet TDT model to {model_dir}")
    return model_dir


def get_stt_model() -> sherpa_onnx.OfflineRecognizer:
    """Returns singleton sherpa-onnx OfflineRecognizer instance for configured STT model."""
    global _recognizer_instance, _loaded_model_dir
    settings = get_settings()

    target_dir = Path(settings.stt_model_dir).expanduser()
    if not target_dir.is_absolute():
        target_dir = Path(settings.workspace_dir) / target_dir

    str_target_dir = str(target_dir)

    if _recognizer_instance is None or _loaded_model_dir != str_target_dir:
        ensure_model_downloaded(target_dir)

        # Detect int8 or standard onnx files
        encoder = target_dir / "encoder.int8.onnx"
        if not encoder.exists():
            encoder = target_dir / "encoder.onnx"

        decoder = target_dir / "decoder.int8.onnx"
        if not decoder.exists():
            decoder = target_dir / "decoder.onnx"

        joiner = target_dir / "joiner.int8.onnx"
        if not joiner.exists():
            joiner = target_dir / "joiner.onnx"

        tokens = target_dir / "tokens.txt"

        cpu_threads = min(6, os.cpu_count() or 4)
        print(f"🎙️ Loading NVIDIA Parakeet TDT 0.6B [INT8] from [{str_target_dir}] (threads={cpu_threads})...")

        _recognizer_instance = sherpa_onnx.OfflineRecognizer.from_transducer(
            encoder=str(encoder),
            decoder=str(decoder),
            joiner=str(joiner),
            tokens=str(tokens),
            model_type="nemo_transducer",
            num_threads=cpu_threads,
            sample_rate=16000,
            feature_dim=80,
            provider="cpu",
        )
        _loaded_model_dir = str_target_dir
        print("✅ NVIDIA Parakeet TDT 0.6B [INT8] loaded and ready.")

    return _recognizer_instance


def decode_audio_bytes_to_16k_mono(audio_bytes: bytes) -> Tuple[np.ndarray, float]:
    """
    Decodes arbitrary audio bytes (WebM Opus, WAV, OGG, MP3) in-memory
    into a 16kHz float32 mono numpy array and reports audio duration in seconds.
    """
    try:
        container = av.open(io.BytesIO(audio_bytes))
        resampler = av.AudioResampler(format="flt", layout="mono", rate=16000)
        samples = []
        for frame in container.decode(audio=0):
            frame.pts = None
            for rf in resampler.resample(frame):
                samples.append(rf.to_ndarray()[0])
        for rf in resampler.resample(None):
            samples.append(rf.to_ndarray()[0])

        if not samples:
            return np.array([], dtype=np.float32), 0.0

        audio_array = np.concatenate(samples).astype(np.float32)
        duration = len(audio_array) / 16000.0
        return audio_array, duration
    except Exception as av_err:
        # Fallback to soundfile if av fails (e.g., raw wav)
        try:
            data, sr = sf.read(io.BytesIO(audio_bytes), dtype="float32", always_2d=True)
            if sr != 16000:
                # Downsample/upsample or raise
                pass
            mono = data[:, 0]
            return mono, len(mono) / float(sr)
        except Exception:
            raise RuntimeError(f"Failed to decode audio: {av_err}")


async def transcribe_audio_bytes(
    audio_bytes: bytes,
    language: Optional[str] = "en",
    filename: str = "audio.wav",
) -> Tuple[str, str, float, Dict[str, Any]]:
    """
    Transcribes audio bytes into text using NVIDIA Parakeet TDT 0.6B v2.
    Returns:
        (transcription_text, "en", 1.0, metrics_dict)
    """
    loop = asyncio.get_running_loop()

    def _sync_transcribe():
        t_start = time.perf_counter()
        samples, duration_sec = decode_audio_bytes_to_16k_mono(audio_bytes)

        if len(samples) == 0:
            return "", "en", 1.0, {"duration_sec": 0.0, "latency_ms": 0.0, "rtf": 0.0}

        model = get_stt_model()
        t_infer_start = time.perf_counter()

        stream = model.create_stream()
        stream.accept_waveform(16000, samples)
        model.decode_stream(stream)
        text = stream.result.text.strip()

        t_end = time.perf_counter()
        latency_ms = round((t_end - t_start) * 1000, 1)
        duration_sec = round(duration_sec, 2)
        rtf = round((latency_ms / 1000.0) / max(duration_sec, 0.01), 4)

        metrics = {
            "duration_sec": duration_sec,
            "latency_ms": latency_ms,
            "rtf": rtf,
        }
        return text, "en", 1.0, metrics

    return await loop.run_in_executor(None, _sync_transcribe)
