"""
FastAPI Server for J.A.R.V.I.S. Personal AI Agent.
Exposes REST and Streaming endpoints for Voice, Chat, Configuration, and the Web UI.
Uses generic, model-agnostic settings and returns granular stage timings.
"""

import base64
import os
import time
from pathlib import Path
from typing import Optional, Dict, Any
from contextlib import asynccontextmanager

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, JSONResponse
from pydantic import BaseModel

from jarvis.config import get_settings, update_settings
from jarvis.voice.stt import transcribe_audio_bytes, get_stt_model
from jarvis.agent.graph import get_jarvis_graph


def startup_load_models():
    """
    Loads local models into memory strictly based on active workspace configuration.
    Called on server boot and when settings change in UI.
    """
    settings = get_settings()
    print("=" * 65)
    print(" 🚀 J.A.R.V.I.S. Voice & Memory Agent Online")
    print(f" 📁 Workspace: {settings.workspace_dir}")
    print(f" ⚡ LLM Model: {settings.llm_model} (Max Tokens: {settings.max_tokens})")

    # 1. Pre-load Configured STT Engine
    try:
        print(f" 🎙️ Loading STT Engine: [{settings.stt_engine}] ({settings.stt_model}) into memory...")
        get_stt_model()
    except Exception as e:
        print(f"⚠️ STT loading note: {e}")

    # 2. Inform Configured TTS Engine
    if settings.auto_tts_enabled:
        print(f" 🔊 TTS Engine: {settings.tts_engine} ({settings.tts_voice})")
    else:
        print(" 🔇 Auto-TTS is disabled in configuration.")

    # 3. Remote Memory MCP check
    if settings.memory_enabled and settings.mcp_server_url:
        print(f" 🧠 Remote Memory Provider [{settings.memory_provider}]: {settings.mcp_server_url}")
    else:
        print(" 🧠 Remote Memory MCP: Waiting for URL in Configuration.")
    print("=" * 65)


@asynccontextmanager
async def lifespan(app: FastAPI):
    startup_load_models()
    yield
    print("🛑 J.A.R.V.I.S. shutdown complete.")


app = FastAPI(
    title="J.A.R.V.I.S. Omnichannel Voice & Memory Agent",
    version="0.2.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

WEB_DIR = Path(__file__).resolve().parent.parent / "web"


class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = "default"


class ConfigUpdateRequest(BaseModel):
    provider: Optional[str] = None
    openrouter_api_key: Optional[str] = None
    llm_model: Optional[str] = None
    temperature: Optional[float] = None
    max_tokens: Optional[int] = None

    stt_engine: Optional[str] = None
    stt_model: Optional[str] = None
    stt_model_dir: Optional[str] = None

    tts_engine: Optional[str] = None
    tts_voice: Optional[str] = None
    auto_tts_enabled: Optional[bool] = None

    memory_provider: Optional[str] = None
    mcp_server_url: Optional[str] = None
    memory_namespace: Optional[str] = None
    memory_enabled: Optional[bool] = None


@app.get("/", response_class=HTMLResponse)
async def serve_index():
    index_file = WEB_DIR / "index.html"
    if not index_file.exists():
        return HTMLResponse("<h1>J.A.R.V.I.S. Web UI Not Found</h1>", status_code=404)
    return HTMLResponse(index_file.read_text(encoding="utf-8"))


@app.get("/api/v1/health")
async def health_check():
    return {"status": "online", "agent": "J.A.R.V.I.S."}


@app.get("/api/v1/config")
async def get_config():
    settings = get_settings()
    data = settings.model_dump()

    # Mask API key for UI display
    key = data.get("openrouter_api_key", "")
    if key and len(key) > 8:
        data["openrouter_api_key_masked"] = key[:4] + "••••••••" + key[-4:]
    else:
        data["openrouter_api_key_masked"] = "Not set"
    return data


@app.post("/api/v1/config")
async def save_config(req: ConfigUpdateRequest):
    updates = req.model_dump(exclude_unset=True)
    updated = update_settings(updates)

    # Dynamically re-sync in-memory models based on new configuration
    startup_load_models()

    return {"status": "success", "settings": updated.model_dump(exclude={"openrouter_api_key"})}


@app.post("/api/v1/voice/transcribe")
async def transcribe_voice(
    audio: UploadFile = File(...),
    language: Optional[str] = Form("en"),
):
    """Transcribes an uploaded audio file (WAV/WebM/Opus) into text."""
    try:
        content = await audio.read()
        if not content:
            raise HTTPException(status_code=400, detail="Empty audio file received.")

        transcript, lang, prob, metrics = await transcribe_audio_bytes(
            audio_bytes=content,
            language=language or "en",
            filename=audio.filename or "audio.wav",
        )

        return {
            "transcript": transcript,
            "detected_language": lang,
            "probability": prob,
            "audio_metrics": metrics,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Transcription failed: {str(e)}")


@app.post("/api/v1/chat")
async def chat_interaction(req: ChatRequest):
    """Text-based interaction through the LangGraph agent with timing metrics."""
    t_start = time.perf_counter()
    graph = get_jarvis_graph()
    initial_state = {
        "user_input": req.message,
        "session_id": req.session_id or "default",
        "timing": {},
    }

    result = await graph.ainvoke(initial_state)

    audio_base64 = None
    if result.get("audio_output"):
        audio_base64 = base64.b64encode(result["audio_output"]).decode("utf-8")

    timing = result.get("timing") or {}
    timing["total_ms"] = round((time.perf_counter() - t_start) * 1000, 1)

    return {
        "response": result.get("response_text", ""),
        "detected_language": result.get("detected_language", "en"),
        "audio_base64": audio_base64,
        "memory_updates": result.get("memory_updates", []),
        "timing": timing,
    }


@app.post("/api/v1/voice/interact")
async def voice_interaction(
    audio: UploadFile = File(...),
    session_id: Optional[str] = Form("default"),
):
    """
    End-to-End Voice Interaction:
    Audio In -> STT -> LangGraph Agent -> Response Text + TTS Audio Out.
    Returns granular timing breakdown (STT, LLM, TTS, Total).
    """
    t_start = time.perf_counter()
    try:
        content = await audio.read()
        if not content:
            raise HTTPException(status_code=400, detail="Empty audio file.")

        graph = get_jarvis_graph()
        initial_state = {
            "audio_input": content,
            "audio_filename": audio.filename or "recording.webm",
            "session_id": session_id or "default",
            "timing": {},
        }

        result = await graph.ainvoke(initial_state)

        audio_base64 = None
        if result.get("audio_output"):
            audio_base64 = base64.b64encode(result["audio_output"]).decode("utf-8")

        timing = result.get("timing") or {}
        timing["total_ms"] = round((time.perf_counter() - t_start) * 1000, 1)

        return {
            "transcript": result.get("user_input", ""),
            "response": result.get("response_text", ""),
            "detected_language": result.get("detected_language", "en"),
            "audio_base64": audio_base64,
            "audio_metrics": result.get("audio_metrics"),
            "timing": timing,
            "memory_updates": result.get("memory_updates", []),
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Voice interaction failed: {str(e)}")
