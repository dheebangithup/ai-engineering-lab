"""
LangGraph Agent Orchestration Engine.
Manages the end-to-end flow:
Audio/Text In -> STT -> Memory Recall -> LLM -> Memory Ingest -> TTS.
Records granular timing telemetry for every stage and total turnaround.
"""

import time
from typing import TypedDict, Optional, List, Dict, Any
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage, BaseMessage
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, START, END

from jarvis.config import get_settings
from jarvis.voice.stt import transcribe_audio_bytes
from jarvis.voice.tts import synthesize_speech_bytes
from jarvis.voice.cleaner import clean_for_speech


class JarvisAgentState(TypedDict, total=False):
    # Inputs
    user_input: str
    audio_input: Optional[bytes]
    audio_filename: Optional[str]
    session_id: str

    # Intermediate State & Telemetry
    detected_language: str
    recalled_context: str
    messages: List[BaseMessage]
    audio_metrics: Optional[Dict[str, Any]]
    timing: Dict[str, Any]

    # Outputs
    response_text: str
    audio_output: Optional[bytes]
    memory_updates: List[str]


SYSTEM_PROMPT = """You are J.A.R.V.I.S., a helpful, intelligent personal AI assistant.
You communicate naturally, concisely, and intelligently in English.
Guidelines:
1. Tone: Friendly, sharp, concise, and conversational. Avoid robotic or verbose filler phrases.
2. Spoken Clarity: Structure your responses so they sound smooth and natural when read aloud by text-to-speech.
3. Memory: When relevant user memory context is provided below, seamlessly apply it to personalize your answers without saying "According to my database".

{memory_section}
"""


async def stt_node(state: JarvisAgentState) -> Dict[str, Any]:
    """Transcribes audio input if present, measuring STT latency and audio duration."""
    timing = dict(state.get("timing") or {})
    audio_bytes = state.get("audio_input")
    user_text = state.get("user_input", "")

    if audio_bytes and len(audio_bytes) > 0:
        filename = state.get("audio_filename") or "audio.wav"
        transcript, lang, prob, metrics = await transcribe_audio_bytes(audio_bytes, filename=filename)
        timing.update({
            "duration_sec": metrics.get("duration_sec", 0.0),
            "stt_ms": metrics.get("latency_ms", 0.0),
            "rtf": metrics.get("rtf", 0.0),
        })
        return {
            "user_input": transcript,
            "detected_language": lang,
            "audio_metrics": metrics,
            "timing": timing,
        }

    timing.update({
        "duration_sec": 0.0,
        "stt_ms": 0.0,
        "rtf": 0.0,
    })
    return {
        "user_input": user_text,
        "detected_language": "en",
        "audio_metrics": None,
        "timing": timing,
    }


async def memory_recall_node(state: JarvisAgentState) -> Dict[str, Any]:
    """
    Retrieves relevant user context from Strata MCP.
    """
    settings = get_settings()
    user_input = state.get("user_input", "")

    if not settings.memory_enabled or not user_input.strip():
        return {"recalled_context": ""}

    return {"recalled_context": ""}


async def llm_node(state: JarvisAgentState) -> Dict[str, Any]:
    """Invokes LLM provider with memory, measuring LLM generation latency."""
    settings = get_settings()
    timing = dict(state.get("timing") or {})
    user_input = state.get("user_input", "").strip()

    if not user_input:
        timing["llm_ms"] = 0.0
        return {
            "response_text": "I didn't catch that. Could you please repeat?",
            "timing": timing,
        }

    recalled = state.get("recalled_context", "")
    memory_section = f"User Memory Context:\n{recalled}" if recalled else ""
    sys_content = SYSTEM_PROMPT.format(memory_section=memory_section)

    llm = ChatOpenAI(
        model=settings.llm_model,
        api_key=settings.openrouter_api_key or "dummy-key",
        base_url=settings.openrouter_base_url,
        temperature=settings.temperature,
        max_tokens=settings.max_tokens,
    )

    history = state.get("messages", [])
    call_messages = [SystemMessage(content=sys_content)] + history + [HumanMessage(content=user_input)]

    t0 = time.perf_counter()
    try:
        response = await llm.ainvoke(call_messages)
        t1 = time.perf_counter()
        timing["llm_ms"] = round((t1 - t0) * 1000, 1)
        resp_text = response.content if isinstance(response.content, str) else str(response.content)
    except Exception as e:
        t1 = time.perf_counter()
        timing["llm_ms"] = round((t1 - t0) * 1000, 1)
        print(f"⚠️ LLM Call error: {e}")
        resp_text = f"Error communicating with LLM Provider: {str(e)}. Please check your API key in Settings."

    return {
        "response_text": resp_text,
        "messages": history + [HumanMessage(content=user_input), AIMessage(content=resp_text)],
        "timing": timing,
    }


async def memory_ingest_node(state: JarvisAgentState) -> Dict[str, Any]:
    """
    Analyzes conversation turn for permanent user facts/preferences.
    """
    settings = get_settings()
    user_input = state.get("user_input", "").strip()
    detected_memories = []

    if settings.memory_enabled and user_input:
        triggers = ["working on", "my project", "my name is", "i prefer", "remember that"]
        if any(t in user_input.lower() for t in triggers):
            memory_item = f"User noted: {user_input}"
            detected_memories.append(memory_item)
            print(f"🧠 Detected memory candidate: {memory_item}")

    return {"memory_updates": detected_memories}


async def tts_node(state: JarvisAgentState) -> Dict[str, Any]:
    """Synthesizes response text into voice audio, measuring TTS synthesis latency."""
    settings = get_settings()
    timing = dict(state.get("timing") or {})
    resp_text = state.get("response_text", "")

    if not settings.auto_tts_enabled or not resp_text:
        timing["tts_ms"] = 0.0
        timing["total_ms"] = round(timing.get("stt_ms", 0.0) + timing.get("llm_ms", 0.0), 1)
        return {"audio_output": None, "timing": timing}

    try:
        clean_speech = clean_for_speech(resp_text)
        if not clean_speech:
            timing["tts_ms"] = 0.0
            timing["total_ms"] = round(timing.get("stt_ms", 0.0) + timing.get("llm_ms", 0.0), 1)
            return {"audio_output": None, "timing": timing}

        t0 = time.perf_counter()
        audio_bytes = await synthesize_speech_bytes(clean_speech)
        t1 = time.perf_counter()
        timing["tts_ms"] = round((t1 - t0) * 1000, 1)
        timing["total_ms"] = round(
            timing.get("stt_ms", 0.0) + timing.get("llm_ms", 0.0) + timing.get("tts_ms", 0.0), 1
        )
        return {"audio_output": audio_bytes, "timing": timing}
    except Exception as e:
        print(f"⚠️ TTS synthesis error: {e}")
        timing["tts_ms"] = 0.0
        timing["total_ms"] = round(timing.get("stt_ms", 0.0) + timing.get("llm_ms", 0.0), 1)
        return {"audio_output": None, "timing": timing}


def build_jarvis_graph() -> StateGraph:
    builder = StateGraph(JarvisAgentState)

    builder.add_node("stt", stt_node)
    builder.add_node("recall", memory_recall_node)
    builder.add_node("llm", llm_node)
    builder.add_node("ingest", memory_ingest_node)
    builder.add_node("tts", tts_node)

    # Edge pipeline
    builder.add_edge(START, "stt")
    builder.add_edge("stt", "recall")
    builder.add_edge("recall", "llm")
    builder.add_edge("llm", "ingest")
    builder.add_edge("ingest", "tts")
    builder.add_edge("tts", END)

    return builder.compile()


_jarvis_graph = None


def get_jarvis_graph():
    global _jarvis_graph
    if _jarvis_graph is None:
        _jarvis_graph = build_jarvis_graph()
    return _jarvis_graph
