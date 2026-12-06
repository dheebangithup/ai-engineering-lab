# Strata Memory Engine — Complete Interview Preparation Guide

This document is a comprehensive technical reference for explaining **Strata**, a standalone 4-pillar cognitive memory engine built on **Neon Serverless PostgreSQL (`pgvector` + Full-Text Search)**, **Hybrid Local/Small-LLM Routing (Laya 421M + Qwen3:8b + nomic-embed-text)**, and **FastMCP / FastAPI**.

---

## 1. Elevator Pitch

### 30-Second Pitch
> "I built **Strata**, a standalone cognitive memory engine for AI agents that solves the statelessness and context-bloat problems of standard RAG. Instead of dumping everything into a flat vector store, Strata organizes agent memory into four specialized cognitive pillars—**Semantic facts, Episodic traces, Procedural runbooks, and an Entity Graph**—backed by Neon Serverless PostgreSQL (`pgvector` + GIN full-text search). To keep ingestion fast and cheap, I built a hybrid decision gate using a **421M-parameter decision model (`laya:latest`)** and deterministic heuristics that routes simple updates via a zero-LLM fast path and escalates complex narratives to **Qwen3:8b** for structured multi-pillar extraction. Retrieval runs concurrently across all pillars using **Reciprocal Rank Fusion (RRF)**, temporal decay, and Bayesian procedural ranking, exposed over **MCP (FastMCP)** and **REST (FastAPI)**."

### 2-Minute Deep Dive
Focus on four things interviewers care about:
1. **The Problem:** Flat vector RAG fails for long-running agents because it mixes transient events with permanent facts, cannot update/supersede contradictions, lacks multi-hop entity context, and cannot learn from past execution failures.
2. **The Storage & Math:** Single-database architecture on Neon Postgres combining HNSW vector search, GIN full-text search, RRF ($k=60$) with 30-day exponential decay, bi-temporal validity (`valid_from` / `valid_until`), and Bayesian-ranked self-healing procedures.
3. **The AI / Cost Optimization:** A 3-tier **Laya Hybrid Decision Engine** (heuristics -> 421M decision model -> 8B generative LLM) that drops conversational filler, handles simple single-pillar writes without invoking the generative LLM, and routes recall queries to only the needed pillars.
4. **Production Engineering:** PgBouncer transaction-mode handling (`statement_cache_size=0`), Neon auto-suspend lifecycle management, non-blocking access count bumps, protected working-memory eviction, and 11 MCP tools + REST API + 3D PCA visualizer.

---

## 2. The Problem We Are Solving

Modern AI agents and personal assistants suffer from five core memory failures when using standard stateless prompts or naive vector RAG:

| Failure Mode | Why Naive Vector RAG Fails | How Strata Solves It |
| :--- | :--- | :--- |
| **1. Contradiction & Stale Truths** | Appending `"User lives in Bangalore"` after `"User lives in Chennai"` returns both chunks with high cosine similarity, confusing the LLM. | **Bi-temporal Semantic Versioning**: New facts with cosine similarity $\ge 0.94$ (or LLM-flagged updates) automatically set `valid_until = NOW()` on the old row (`superseded_by`) instead of deleting history. |
| **2. Flat Retrieval (No Cognitive Separation)** | Event logs, user preferences, and step-by-step runbooks all compete in the same vector index. | **4-Pillar Cognitive Architecture**: Separates *what is true* (Semantic), *what happened* (Episodic), *how to do it* (Procedural), and *how things relate* (Entity Graph). |
| **3. High Write-Path Latency & Token Cost** | Running a full 8B/70B LLM extraction pipeline on every chat turn (`"ok thanks"`, `"My port is 8080"`) wastes tokens and adds seconds of latency. | **Laya 3-Tier Policy Gate**: Drops filler (`is_signal=False`), routes simple single-pillar updates on a **Zero-LLM Fast Path**, and reserves `qwen3:8b` for compound multi-pillar narratives. |
| **4. No Execution Learning / Self-Healing** | If a stored runbook/command fails because a flag changed, naive RAG keeps serving the broken steps forever. | **Bayesian Ranking + Self-Healing**: `memory_feedback` tracks `success_count` / `fail_count`, demotes failing procedures, and triggers `PROCEDURE_PATCH_PROMPT` to auto-repair and bump the procedure `version`. |
| **5. Working Memory Eviction Bug** | Naive FIFO context truncation evicts tool outputs still needed by the next reasoning step, causing infinite tool-retry loops. | **Protected Working Memory (`WorkingMemoryManager`)**: Pins active tool outputs (`protected=True`) against token-budget eviction until dependent steps explicitly unprotect them. |

---

## 3. High-Level Architecture & Components

```text
+-------------------------------------------------------------------------+
|                        CLIENT / AGENT LAYER                             |
|   Claude Desktop / Cursor IDE (MCP)  |  Custom Agents (REST / SDK)      |
+--------------------------------------+----------------------------------+
                                       |
                   +-------------------+-------------------+
                   |                                       |
                   v                                       v
+----------------------------------+    +---------------------------------+
|   FastMCP Server (11 Tools)      |    |   FastAPI REST API & Web UI     |
|   stdio & SSE transports         |    |   /v1/memory/*, 3D PCA, OAuth   |
+------------------+---------------+    +----------------+----------------+
                   |                                     |
                   +------------------+------------------+
                                      |
                                      v
+-------------------------------------------------------------------------+
|                    SERVICE ORCHESTRATION LAYER                          |
|   src/strata/service.py  |  WorkingMemoryManager (Protected FIFO)       |
+------------------+----------------------------------+-------------------+
                   | Write Path                       | Read Path
                   v                                  v
+----------------------------------+    +---------------------------------+
|  Laya Hybrid Decision Engine     |    |  Parallel Recall Engine         |
|  - L1: Deterministic Heuristics  |    |  - Single-pass Query Embedding  |
|  - L2: laya:latest (421M)        |    |  - Laya Query Intent Routing    |
|  - L3: qwen3:8b JSON Extraction  |    |  - asyncio.gather across 4      |
+------------------+---------------+    |    pillars + Hybrid RRF + XML   |
                   |                    +----------------+----------------+
                   |                                     |
                   +------------------+------------------+
                                      |
                                      v
+-------------------------------------------------------------------------+
|                NEON SERVERLESS POSTGRESQL + PGVECTOR                    |
|  memories (Semantic & Episodic) | procedural_memories | entity_nodes/   |
|  HNSW (vector_cosine_ops) + GIN (tsvector)            | entity_edges    |
+-------------------------------------------------------------------------+
```

### Core Modules in `src/strata/`
- **`config.py` (`StrataSettings`)**: Pydantic settings managing DB pools, Ollama/OpenAI endpoints, dynamic recall/contradiction thresholds, Laya controls, Neon compute auto-suspend, and retention policies.
- **`db.py`**: `asyncpg` connection pool with PgBouncer transaction-mode support (`statement_cache_size=0`), resilient DNS fallback (`_resilient_getaddrinfo` / `resolve_neon_host`) for Neon AWS endpoints, and schema migration runner (`strata-migrate`).
- **`embedder.py` (`LocalEmbedder`)**: Loop-aware `AsyncOpenAI` singleton generating 768-dimensional embeddings (`nomic-embed-text`).
- **`laya/decision_engine.py` (`LayaDecisionEngine`)**: 3-tier Write Policy Gate and Retrieval Intent Classifier.
- **`llm_processor/router.py` & `prompts.py`**: Pre-fetches top similar memories/procedures/entities, executes Laya fast path or invokes `qwen3:8b` for structured JSON extraction, edit resolution, procedure patching, and episodic distillation.
- **`pillars/`**: Dedicated async CRUD and search modules for `semantic.py`, `episodic.py`, `procedural.py`, and `entity_graph.py`.
- **`recall.py`**: Parallel retrieval (`asyncio.gather`), Hybrid RRF invocation, `min_score` filtering, background access-count bumping, and token-budgeted `<strata_memory_context>` XML builder.
- **`working_memory.py` (`WorkingMemoryManager`)**: Short-term session trajectory buffer with protected eviction.
- **`neon_control.py`**: Calls Neon Management API to suspend compute after tool calls when `NEON_KEEP_ALIVE=false`.
- **`projector.py` & `ui_auth.py` & `local_oauth.py`**: 3D PCA projection of 768-dim memory embeddings for the Web UI, session cookie auth, and local OAuth 2.0 server for MCP clients.

---

## 4. The Models & AI Stack

Strata uses a **specialized multi-model architecture** rather than a single monolithic LLM:

### 1. Decision Model: `laya:latest` (421M parameters, via local Ollama)
- **Role:** Binary/multi-class classification gatekeeper (not a text generator).
- **How it's invoked:** `ollama run laya:latest --ask "<question>" --choice "k=v"` with a 500ms timeout (`ask_laya_model`), paired with sub-millisecond Level-1 deterministic heuristics.
- **What it decides:**
  - **Signal Gate:** Drops conversational filler (`"ok"`, `"thanks"`, `"hi"`, `"got it"`) without touching the DB or LLM.
  - **Complexity Gate:** Splits input on sentence boundaries (handling decimals like `3.12` via regex lookbehind `r"(?<=[.!?])\s+|\n+"`). Single-sentence facts/updates/events stay on the **Zero-LLM Fast Path**; multi-sentence narratives (`>= laya_complexity_threshold`) or compound clauses escalate to `qwen3:8b`.
  - **Incident / Update Discrimination:** Distinguishes a one-off `episodic` incident vs. a permanent `semantic` preference, and detects explicit update cues (`"switched to"`, `"changed to"`, `"actually"`).
  - **Retrieval Intent Routing:** When `pillars=["auto"]`, classifies the recall query (e.g., `"how to"` -> `procedural`; `"who"` / `"relationship"` -> `entity`) so Strata only queries relevant pillars.

### 2. Generative Extraction & Repair LLM: `qwen3:8b` (via `AsyncOpenAI` -> Ollama `/v1`)
- **Role:** Structured JSON extraction, natural-language editing, self-healing, and distillation.
- **Why `qwen3:8b` + `reasoning_effort="none"`:** In `call_llm_json`, Strata sets `response_format={"type": "json_object"}` and suppresses slow chain-of-thought reasoning blocks (`reasoning_effort="none"` for `qwen3`) so structured extraction completes fast and deterministically.
- **4 Core Prompts (`src/strata/llm_processor/prompts.py`):**
  1. `EXTRACTION_SYSTEM_PROMPT`: Decomposes compound text into atomic `semantic_ops`, `episodic_ops`, `procedural_ops`, and `entity_ops` against pre-fetched existing DB context.
  2. `EDIT_INSTRUCTION_PROMPT`: Translates natural language corrections (e.g., `"Update my Postgres port to 5433"`) into targeted `supersede`, `update`, or `delete` operations.
  3. `PROCEDURE_PATCH_PROMPT`: Triggered when `memory_feedback(success=False)` is called on a procedure; rewrites `steps` and `prerequisites` using the failure context and increments `version`.
  4. `DISTILLATION_PROMPT`: Triggered by `memory_prune`; consolidates batches of expired episodic traces into durable semantic facts.

### 3. Embedding Model: `nomic-embed-text` (768 dimensions, via `AsyncOpenAI` -> Ollama `/v1`)
- **Role:** Dense semantic vectorization for HNSW similarity search, contradiction detection, procedural trigger matching, and entity seed discovery.
- **Optimization:** `memory_recall_internal` embeds the query **exactly once** (`embed_one`) and reuses the 768-dim vector across all parallel pillar queries.

---

## 5. Deep Dive: The 4 Cognitive Pillars & Database Schema

All long-term data lives in **Neon Serverless PostgreSQL** with `pgvector` (`vector(768)`), `pg_trgm`, and `pgcrypto`, partitioned by `namespace` for multi-tenancy.

### Pillar 1: Semantic Memory (Facts, Preferences, Domain Truths)
- **Table:** `memories` (`type = 'semantic'`)
- **Key Columns:** `memory_id`, `namespace`, `summary`, `embedding vector(768)`, `payload JSONB`, `tags TEXT[]`, `confidence FLOAT`, `utility_score INT`, `valid_from`, `valid_until`, `reaffirmed_at`, `superseded_by UUID`, `access_count INT`.
- **Bi-Temporal Superseding:**
  - On insert (`add_or_supersede_semantic`), Strata searches active semantic rows in the namespace by cosine similarity.
  - If similarity $\ge \text{contradiction\_threshold}$ (default `0.94`) or an explicit `supersede_target_id` is provided, the old row is **not deleted**; its `valid_until = NOW()` and `superseded_by = new_id` are set inside a transaction.
  - Queries filter `WHERE valid_until IS NULL OR valid_until > NOW()`, guaranteeing active truth without losing audit history.

### Pillar 2: Episodic Memory (Timestamped Experiences & Traces)
- **Table:** `memories` (`type = 'episodic'`)
- **Key Columns:** Same `memories` table with structured `payload` storing `situation`, `action_taken`, `outcome`, and `success` (`bool`).
- **Lifecycle & Distillation:**
  - Configured with `episodic_default_ttl_days` (default `30`).
  - `memory_feedback` adjusts `utility_score` (`+1` on success, `-2` on failure).
  - If `utility_score <= toxic_utility_threshold` (default `-5`), the memory is automatically retired (`valid_until = NOW()`).
  - `memory_prune` distills batches of expired episodes (`distillation_batch_size=20`) into permanent semantic facts via `DISTILLATION_PROMPT`, then hard-purges old superseded rows beyond `superseded_retention_days` (`90` days).

### Pillar 3: Procedural Memory (Versioned Runbooks & Skills)
- **Table:** `procedural_memories`
- **Key Columns:** `procedure_id`, `namespace`, `name` (unique per namespace), `description`, `trigger_condition`, `trigger_embedding vector(768)`, `steps JSONB`, `prerequisites JSONB`, `version INT`, `changelog JSONB`, `success_count INT`, `fail_count INT`, `is_active BOOL`.
- **Bayesian Composite Ranking (`search_procedures`):**
  $$\text{Composite Score} = 0.75 \times (1 - \text{CosineDistance}) + 0.25 \times \left(\frac{\text{success\_count} + 1}{\text{success\_count} + \text{fail\_count} + 2}\right)$$
  *(Laplace smoothing prevents 0-division and smoothly balances semantic trigger match with historical reliability.)*
- **Self-Healing:** Calling `memory_feedback(target_type="procedural", success=False, failure_reason="...")` increments `fail_count` and invokes `qwen3:8b` (`PROCEDURE_PATCH_PROMPT`) to patch the broken steps, append to `changelog`, and increment `version`.

### Pillar 4: Entity Graph Memory (Bi-Temporal Property Graph)
- **Tables:** `entity_nodes` (`entity_id`, `namespace`, `name`, `entity_type`, `embedding vector(768)`, `properties JSONB`, `is_active`) and `entity_edges` (`edge_id`, `namespace`, `source_entity_id`, `relation_type`, `target_entity_id`, `fact_summary`, `properties JSONB`, `valid_from`, `valid_until`).
- **2-Phase 1-Hop Traversal (`search_entity_subgraph`):**
  1. **Seed Discovery:** Finds top `entity_nodes` matching either substring `name ILIKE '%query%'` or vector similarity $\ge \text{entity\_similarity\_threshold}$ (`0.40`).
  2. **1-Hop Expansion:** Joins active `entity_edges` (`valid_until IS NULL OR valid_until > NOW()`) where either `source_entity_id` or `target_entity_id` is in `seed_nodes`, returning connected relationships ordered by `valid_from DESC`.

---

## 6. Write Path vs. Read Path Walkthrough

### Write Path (`memory_ingest`)
1. **Embed Once:** `LocalEmbedder.embed_one(raw_text)` computes the 768-dim vector.
2. **Context Pre-fetch:** `prefetch_relevant_context` queries top active semantic (`5`), procedural (`3`), and entity (`5`) matches in Neon to give the router awareness of existing state.
3. **Laya Policy Gate (`laya_engine.evaluate`):**
   - If `is_signal=False` (filler): returns immediately with 0 writes.
   - If `complexity="simple"` and `use_decision_model=True`: builds a `MemoryExtractionPlan` directly in Python/Laya (**Zero-LLM Fast Path**, `<15ms`).
   - If `complexity="complex"`: sends `raw_text` + pre-fetched context to `qwen3:8b` (`EXTRACTION_SYSTEM_PROMPT`), which decomposes it into multi-pillar operations.
4. **Transactional Execution:** Inserts/supersedes into `memories`, `procedural_memories`, and `entity_nodes`/`entity_edges` inside DB transactions.

### Read Path (`memory_recall`)
1. **Embed Once:** `LocalEmbedder.embed_one(query)`.
2. **Intent Gate:** If `pillars=["auto"]`, `laya_engine.classify_query_intent(query)` picks the relevant pillars; `"all"` selects all four.
3. **Parallel Execution (`asyncio.gather`):**
   - `_fetch_hybrid()`: Calls PostgreSQL `hybrid_memory_search()` for Semantic + Episodic in one round-trip.
   - `_fetch_procedural()`: Runs Bayesian-ranked `search_procedures()`.
   - `_fetch_entity()`: Runs 2-phase `search_entity_subgraph()`.
4. **Hybrid RRF Scoring (inside SQL `hybrid_memory_search`):**
   $$\text{Score} = \left(\frac{1}{60 + \text{rank}_{\text{vec}}} + \frac{1}{60 + \text{rank}_{\text{txt}}}\right) \times \left(0.65 + 0.35 \times 0.5^{\frac{\Delta t}{30\text{ days}}}\right) + \left(\text{clamp}(\text{utility\_score}, -5, 20) \times 0.001\right)$$
5. **Post-Processing:** Filters by `min_score`, fires non-blocking `asyncio.create_task(bump_access_counts(...))`, and packs results into a token-budgeted `<strata_memory_context>` XML string (`len(text) // 4`).

---

## 7. Interfaces, Scaling & Production Details

- **11 FastMCP Tools (`strata-mcp` via `stdio` or `sse`):**
  - Long-term: `memory_recall`, `memory_ingest`, `memory_store_explicit`, `memory_edit`, `memory_feedback`, `memory_delete`, `memory_prune`, `memory_purge_namespace`.
  - Working memory: `working_memory_record_tool_output`, `working_memory_unprotect`, `working_memory_get_context`.
- **FastAPI REST API (`strata-api`) & Visualizer:** Full HTTP endpoints (`/v1/memory/*`), session-authenticated Web UI (`ui_auth.py`), local OAuth 2.0 flow (`local_oauth.py`), and a 3D PCA embedding projection endpoint (`projector.py`).
- **Scalability ($O(\log N)$):**
  - `HNSW` indexes (`m=16, ef_construction=64`, `vector_cosine_ops`) on `memories.embedding`, `procedural_memories.trigger_embedding`, and `entity_nodes.embedding` keep vector search sub-linear as rows grow.
  - `GIN` index on `to_tsvector('english', summary)` accelerates keyword matching.
  - Composite `(namespace, type)` and partial active indexes (`WHERE valid_until IS NULL`) keep working sets small.
- **Neon Serverless Optimization:**
  - Uses `-pooler` URL with `DB_STATEMENT_CACHE_SIZE=0` for PgBouncer transaction pooling.
  - Auto-suspends Neon compute via Management API (`maybe_suspend_neon_compute`) when `NEON_KEEP_ALIVE=false`.

---

## 8. Likely Interview Questions & Strong Answers

### Q1: Why did you build on PostgreSQL + `pgvector` instead of using a dedicated Vector DB (Pinecone/Qdrant) + Graph DB (Neo4j)?
**Answer:**
- **Transactional Consistency:** When a semantic fact supersedes an old one and updates an entity edge in the same `ingest` call, PostgreSQL gives us ACID transactions across all four pillars in a single database.
- **Hybrid Search in One Query:** Inside `hybrid_memory_search`, Postgres combines HNSW vector search, `tsvector` full-text search, bi-temporal filtering (`valid_until`), Reciprocal Rank Fusion, and temporal decay in a single SQL round-trip—avoiding cross-service network hops and distributed sync bugs.
- **Operational Simplicity & Cost:** Neon Serverless Postgres scales to zero when idle (`NEON_KEEP_ALIVE=false`) and avoids managing three separate stateful clusters.

### Q2: Why use a 421M-parameter model (`laya`) in front of `qwen3:8b`? Why not just use `qwen3:8b` for everything?
**Answer:**
- **Cost & Latency:** Calling an 8B generative model on every user message to output JSON adds 1–3+ seconds of latency and burns compute—even for trivial inputs like `"thanks"` or single-fact updates like `"My API port is 8080"`.
- **Separation of Concerns:** `laya` acts as a fast classification gatekeeper (signal vs. filler, simple vs. compound, pillar routing). Simple single-pillar writes bypass `qwen3:8b` completely (Zero-LLM Fast Path), while complex multi-sentence narratives that genuinely require decomposition are escalated to `qwen3:8b`.
- **Resilience:** If `laya` times out (500ms budget) or is unavailable, `LayaDecisionEngine` gracefully falls back to deterministic Level-1 heuristics or `qwen3:8b` (`laya_fallback_to_llm=true`).

### Q3: How do you prevent memory poisoning or outdated facts from corrupting future agent answers?
**Answer:**
1. **Bi-temporal Superseding:** Contradicting facts ($\ge 0.94$ cosine similarity or explicit edit) set `valid_until = NOW()` on the old record so `hybrid_memory_search` never surfaces it as active truth.
2. **Utility & Toxic Retirement:** Negative feedback (`memory_feedback`) decrements `utility_score` by 2; once it hits `toxic_utility_threshold` (`-5`), the memory is automatically retired.
3. **Bayesian Procedural Ranking & Self-Healing:** Failing runbooks drop in composite score immediately and are patched with a bumped `version` and `changelog` entry.

### Q4: How does retrieval work when a user asks a single query across all 4 memory types?
**Answer:**
- First, the query is embedded **once** (`nomic-embed-text`).
- If `pillars="auto"`, Laya classifies query intent to skip irrelevant pillars; if `"all"`, all four are targeted.
- Then `asyncio.gather` dispatches `_fetch_hybrid()` (Semantic + Episodic via SQL RRF), `_fetch_procedural()` (Bayesian ranking), and `_fetch_entity()` (2-phase 1-hop graph traversal) **in parallel** against the `asyncpg` pool.
- Finally, results are filtered by `min_score`, access counts are bumped asynchronously in the background (`asyncio.create_task`), and everything is packed into a token-budgeted XML context block.

### Q5: What is the "Eviction Policy Bug" in agent working memory, and how did you fix it?
**Answer:**
- In long multi-step tool-calling loops, naive FIFO truncation can evict an earlier tool output while the agent still needs it for a downstream step—forcing the agent to re-call the same tool repeatedly.
- `WorkingMemoryManager` adds a `protected=True` flag for active tool outputs (`working_memory_record_tool_output`). When the token budget is exceeded, eviction skips protected items and removes the oldest *unprotected* items first until the dependent step calls `working_memory_unprotect`.
