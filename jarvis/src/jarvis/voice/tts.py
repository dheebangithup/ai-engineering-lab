"""
Text-to-Speech (TTS) Service using Microsoft Edge-TTS.
Provides ultra-fast neural speech synthesis with zero local GPU/RAM footprint.
"""

import asyncio
from typing import Optional
import edge_tts
from jarvis.config import get_settings

DEFAULT_FAST_VOICE = "en-US-GuyNeural"
BACKUP_FAST_VOICES = ["en-US-GuyNeural", "en-US-AriaNeural", "en-US-ChristopherNeural"]


def select_best_voice(forced_voice: Optional[str] = None) -> str:
    """Selects the configured voice."""
    if forced_voice:
        return forced_voice
    settings = get_settings()
    return settings.tts_voice or DEFAULT_FAST_VOICE


async def _stream_voice(text: str, voice: str, rate: str, pitch: str) -> bytes:
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
    audio_chunks = []
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_chunks.append(chunk["data"])
    return b"".join(audio_chunks)


async def synthesize_speech_bytes(
    text: str,
    voice: Optional[str] = None,
    rate: str = "+0%",
    pitch: str = "+0Hz",
    timeout_per_voice: float = 5.0,
) -> bytes:
    """
    Synthesizes speech from text and returns MP3 audio bytes using Microsoft Edge-TTS.
    Uses strict 5-second per-voice timeout to prevent websocket hangs and retries fast backup voices.
    """
    if not text.strip():
        return b""

    chosen_voice = select_best_voice(voice)
    attempt_voices = list(dict.fromkeys([chosen_voice] + BACKUP_FAST_VOICES))

    for v in attempt_voices:
        try:
            audio = await asyncio.wait_for(
                _stream_voice(text, v, rate, pitch),
                timeout=timeout_per_voice,
            )
            if audio:
                return audio
        except asyncio.TimeoutError:
            print(f"⚠️ Voice [{v}] timed out after {timeout_per_voice}s. Trying fast backup...")
            continue
        except Exception as e:
            print(f"⚠️ Edge-TTS error on voice [{v}]: {e}. Trying fast backup...")
            continue

    return b""
