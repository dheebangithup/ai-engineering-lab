"""
J.A.R.V.I.S. Workspace Configuration and Settings Module.
All configuration parameters use generic, engine-agnostic names.
Persisted in $JARVIS_WORKSPACE/config.json.
"""

import json
import os
from pathlib import Path
from pydantic import BaseModel, Field
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent.parent.parent
load_dotenv(dotenv_path=ROOT_DIR / ".env")


def get_workspace_dir() -> Path:
    ws_env = os.getenv("JARVIS_WORKSPACE")
    if ws_env:
        ws_path = Path(ws_env).expanduser().resolve()
    else:
        ws_path = Path.home() / ".jarvis"
    ws_path.mkdir(parents=True, exist_ok=True)
    return ws_path


def get_config_file() -> Path:
    return get_workspace_dir() / "config.json"


class JarvisSettings(BaseModel):
    # Workspace & Network
    workspace_dir: str = Field(default_factory=lambda: str(get_workspace_dir()))
    host: str = Field(default=os.getenv("HOST", "0.0.0.0"))
    port: int = Field(default=int(os.getenv("PORT", "8000")))

    # LLM Engine
    provider: str = Field(default="openrouter")
    openrouter_api_key: str = Field(default="")
    openrouter_base_url: str = Field(default="https://openrouter.ai/api/v1")
    llm_model: str = Field(default="google/gemini-2.5-flash")
    temperature: float = Field(default=0.7)
    max_tokens: int = Field(default=1500)

    # Speech-to-Text (STT) Engine
    stt_engine: str = Field(default="parakeet-tdt")
    stt_model: str = Field(default="parakeet-tdt-0.6b-v2-int8")
    stt_model_dir: str = Field(
        default_factory=lambda: str(get_workspace_dir() / "models" / "stt")
    )

    # Text-to-Speech (TTS) Engine
    tts_engine: str = Field(default="edge-tts")
    tts_voice: str = Field(default="en-US-BrianMultilingualNeural")
    auto_tts_enabled: bool = Field(default=True)

    # Memory Engine
    memory_provider: str = Field(default="strata")
    mcp_server_url: str = Field(default="")
    memory_namespace: str = Field(default="jarvis_personal")
    memory_enabled: bool = Field(default=True)


def load_settings_from_workspace() -> JarvisSettings:
    """Loads settings from $JARVIS_WORKSPACE/config.json."""
    cfg_file = get_config_file()
    initial_dict = {}

    if cfg_file.exists():
        try:
            with open(cfg_file, "r", encoding="utf-8") as f:
                saved_data = json.load(f)
                if isinstance(saved_data, dict):
                    initial_dict = saved_data
                    print(f"📁 Loaded Jarvis configuration from workspace: {cfg_file}")
        except Exception as e:
            print(f"⚠️ Warning reading workspace config ({cfg_file}): {e}")

    if not initial_dict.get("openrouter_api_key") and os.getenv("OPENROUTER_API_KEY"):
        initial_dict["openrouter_api_key"] = os.getenv("OPENROUTER_API_KEY")

    return JarvisSettings(**initial_dict)


# Singleton instance
_settings = load_settings_from_workspace()


def get_settings() -> JarvisSettings:
    return _settings


def update_settings(updates: dict) -> JarvisSettings:
    global _settings
    current_data = _settings.model_dump()

    for k, v in updates.items():
        if k in current_data and v is not None:
            current_data[k] = v

    _settings = JarvisSettings(**current_data)

    # Persist directly into workspace config.json
    cfg_file = get_config_file()
    try:
        with open(cfg_file, "w", encoding="utf-8") as f:
            json.dump(_settings.model_dump(), f, indent=2)
        print(f"💾 Persisted updated configuration to workspace: {cfg_file}")
    except Exception as e:
        print(f"⚠️ Error saving configuration to workspace: {e}")

    return _settings
