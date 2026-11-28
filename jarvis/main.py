"""
J.A.R.V.I.S. Personal AI Voice & Memory Agent Application Entrypoint.
Starts the FastAPI server with Web UI and Voice API on port 8000.
Pre-warms local models in memory for zero cold-start latency.
"""

import sys
import uvicorn
from jarvis.config import get_settings


def main():
    settings = get_settings()
    print("=" * 65)
    print(" 🤖 J.A.R.V.I.S. Voice & Memory Agent Online")
    print(f" 🌐 Web UI & API Gateway: http://localhost:{settings.port}")
    print(f" ⚡ LLM Engine: {settings.provider} / {settings.llm_model}")
    print(f" 🎙️ STT Engine: {settings.stt_engine} [{settings.stt_model}]")
    print(f" 🔊 TTS Engine: {settings.tts_engine} ({settings.tts_voice})")
    print(f" 🧠 Orchestrator: LangGraph StateGraph")
    print("=" * 65)

    uvicorn.run(
        "jarvis.api.server:app",
        host=settings.host,
        port=settings.port,
        reload=False,
    )


if __name__ == "__main__":
    main()
