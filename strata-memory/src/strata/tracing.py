"""LangSmith observability helpers for Strata Memory.

Tracing is opt-in and only active when both ``LANGSMITH_TRACING=true`` and
``LANGSMITH_API_KEY`` are configured. When disabled, helpers are zero-overhead
no-ops.
"""

from __future__ import annotations

import functools
import logging
import os
from typing import Any, Callable, TypeVar

from openai import AsyncOpenAI

from strata.config import settings

logger = logging.getLogger("strata.tracing")

F = TypeVar("F", bound=Callable[..., Any])


def is_tracing_enabled() -> bool:
    """Return True when LangSmith tracing is enabled and an API key is configured."""
    enabled = bool(settings.langsmith_tracing and settings.langsmith_api_key)
    if enabled:
        os.environ["LANGSMITH_TRACING"] = "true"
        os.environ["LANGSMITH_API_KEY"] = settings.langsmith_api_key or ""
        os.environ["LANGSMITH_PROJECT"] = settings.langsmith_project
        os.environ["LANGSMITH_ENDPOINT"] = settings.langsmith_endpoint
    return enabled


def wrap_llm_client(client: AsyncOpenAI) -> AsyncOpenAI:
    """Wrap an AsyncOpenAI client with LangSmith tracing when enabled."""
    if not is_tracing_enabled():
        return client
    try:
        from langsmith.wrappers import wrap_openai

        return wrap_openai(client)
    except Exception as exc:  # pragma: no cover - defensive fallback
        logger.warning("Failed to wrap OpenAI client with LangSmith: %s", exc)
        return client


def trace_operation(name: str, run_type: str = "chain") -> Callable[[F], F]:
    """Decorator that traces an async or sync Strata operation when LangSmith is enabled."""

    def decorator(func: F) -> F:
        try:
            from langsmith import traceable

            traced = traceable(name=name, run_type=run_type)(func)
        except Exception:  # pragma: no cover - defensive fallback
            traced = func

        @functools.wraps(func)
        async def async_wrapper(*args: Any, **kwargs: Any) -> Any:
            if is_tracing_enabled():
                return await traced(*args, **kwargs)
            return await func(*args, **kwargs)

        return async_wrapper  # type: ignore[return-value]

    return decorator
