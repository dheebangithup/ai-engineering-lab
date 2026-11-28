"""
Text-to-Speech (TTS) Service using Microsoft Edge-TTS.
Provides natural English neural voice synthesis with zero local GPU/RAM footprint.
"""

import asyncio
from typing import Optional
import edge_tts
from jarvis.config import get_settings

DEFAULT_FALLBACK_VOICE = "en-US-BrianMultilingualNeural"


def select_best_voice(forced_voice: Optional[str] = None) -> str:
    """Selects the configured English neural voice."""
    if forced_voice:
        return forced_voice
    settings = get_settings()
    return settings.tts_voice or DEFAULT_FALLBACK_VOICE


async def synthesize_speech_bytes(
    text: str,
    voice: Optional[str] = None,
    rate: str = "+0%",
    pitch: str = "+0Hz",
) -> bytes:
    """
    Synthesizes speech from text and returns MP3 audio bytes using Microsoft Edge-TTS.
    Includes automatic graceful fallback if a particular upstream voice endpoint times out.
    """
    if not text.strip():
        return b""

    chosen_voice = select_best_voice(voice)

    for attempt_voice in [chosen_voice, DEFAULT_FALLBACK_VOICE, "en-US-GuyNeural"]:
        try:
            communicate = edge_tts.Communicate(text=text, voice=attempt_voice, rate=rate, pitch=pitch)
            audio_chunks = []
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio_chunks.append(chunk["data"])

            if audio_chunks:
                return b"".join(audio_chunks)
        except Exception as e:
            print(f"⚠️ Edge-TTS error on voice [{attempt_voice}]: {e}. Attempting fallback...")
            continue

    return b""
