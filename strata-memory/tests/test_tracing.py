"""Unit tests for opt-in LangSmith tracing helpers."""

import os
import pytest
from openai import AsyncOpenAI

from strata import tracing
from strata.config import settings


def test_tracing_disabled_by_default(monkeypatch):
    monkeypatch.setattr(settings, "langsmith_tracing", False)
    monkeypatch.setattr(settings, "langsmith_api_key", None)

    assert tracing.is_tracing_enabled() is False

    raw_client = AsyncOpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
    assert tracing.wrap_llm_client(raw_client) is raw_client


def test_tracing_enabled_sets_env_and_wraps_client(monkeypatch):
    monkeypatch.setattr(settings, "langsmith_tracing", True)
    monkeypatch.setattr(settings, "langsmith_api_key", "ls_test_key_123")
    monkeypatch.setattr(settings, "langsmith_project", "strata-prod-test")
    monkeypatch.setattr(settings, "langsmith_endpoint", "https://api.smith.langchain.com")

    assert tracing.is_tracing_enabled() is True
    assert os.environ["LANGSMITH_TRACING"] == "true"
    assert os.environ["LANGSMITH_API_KEY"] == "ls_test_key_123"
    assert os.environ["LANGSMITH_PROJECT"] == "strata-prod-test"

    raw_client = AsyncOpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
    wrapped = tracing.wrap_llm_client(raw_client)
    # wrap_openai wraps the chat/embeddings methods on the client instance
    assert hasattr(wrapped.chat.completions.create, "__wrapped__")


@pytest.mark.asyncio
async def test_trace_operation_passthrough_when_disabled(monkeypatch):
    monkeypatch.setattr(settings, "langsmith_tracing", False)
    monkeypatch.setattr(settings, "langsmith_api_key", None)

    @tracing.trace_operation("test.op", run_type="chain")
    async def sample(x: int) -> int:
        return x * 2

    assert await sample(21) == 42
