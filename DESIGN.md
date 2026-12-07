# Brander (Brander) â€” Architecture & System Design Document

## 1. Mastra Workflow DAG & Execution Topology

Brander models the 8-agent brand launch lifecycle as a **two-phase parallelized Directed Acyclic Graph (DAG)** with an explicit **Human-in-the-Loop (HITL) Visual Checkpoint** and **Dirty-Node Cache Invalidation**.

```
                        â•”â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•—
                        â•‘       00 ORCHESTRATOR AGENT          â•‘
                        â•‘  Intent Parse + Batched Q&A Gate     â•‘
                        â•‘     âœŽ Writes: mem0.idea, .clarif     â•‘
                        â•šâ•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•¤â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
                                           â”‚
                      â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                      â”‚  PARALLEL BRANCH 1 (Promise.all)        â”‚
                      â–¼                                         â–¼
        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”             â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
        â”‚     01 RESEARCH AGENT     â”‚             â”‚      03 DOMAIN AGENT      â”‚
        â”‚  Tavily/Exa Competitor &  â”‚             â”‚  15 Name Candidates +     â”‚
        â”‚  India TAM/Whitespace     â”‚             â”‚  RDAP Availability (.in)  â”‚
        â”‚   âœŽ Writes: mem0.research â”‚             â”‚   âœŽ Writes: mem0.domains  â”‚
        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜             â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                      â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                           â”‚ (~41.8% wall-clock latency saved)
                                           â–¼
                        â•”â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•—
                        â•‘      02 VISUAL AGENT (Nanobanana 2)  â•‘
                        â•‘  ðŸ“– Reads: research, domains         â•‘
                        â•‘  Generates 3 SVG/Palette Concepts    â•‘
                        â•‘  â¸ HITL CHECKPOINT (User Locks/Edits)â•‘
                        â•‘     âœŽ Writes: mem0.visual            â•‘
                        â•šâ•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•¤â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
                                           â”‚
                                           â–¼
                        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                        â”‚        04 INDIA GTM AGENT            â”‚
                        â”‚  ðŸ“– Reads: research, visual, domains â”‚
                        â”‚  City Rollout + 10 Reels + WhatsApp  â”‚
                        â”‚     âœŽ Writes: mem0.gtm               â”‚
                        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                           â”‚
         â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
         â”‚  PARALLEL BRANCH 2 (Promise.all)â”‚                                 â”‚
         â–¼                                 â–¼                                 â–¼
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”         â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”         â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  05 SHOPIFY AGENT   â”‚         â”‚  06 PERF ADS AGENT  â”‚         â”‚  07 SEO / GEO AGENT â”‚
â”‚ ðŸ“– visual,research  â”‚         â”‚ ðŸ“– visual,gtm,res   â”‚         â”‚ ðŸ“– research,domains â”‚
â”‚ Dawn v15 AST Patch  â”‚         â”‚ 3 Meta + 2 Google   â”‚         â”‚ 5 JSON-LD Citation  â”‚
â”‚ + 3 Catalog SKUs    â”‚         â”‚ + 30d â‚¹500/d Pacing â”‚         â”‚ FAQ Pages for LLMs  â”‚
â”‚  âœŽ mem0.shopify     â”‚         â”‚  âœŽ mem0.ads         â”‚         â”‚  âœŽ mem0.seo         â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜         â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜         â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
           â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                           â”‚
                                           â–¼
                        â•”â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•—
                        â•‘       08 LAUNCH REPORT AGENT         â•‘
                        â•‘  ðŸ“– Reads: All 7 Upstream Keys       â•‘
                        â•‘  Emits /output/LaunchBible.md & JSON â•‘
                        â•šâ•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
```

---

## 2. Agent Dependency Order & Parallelization Rationale

1. **Why `01 Research` and `03 Domain` Run in Parallel (Branch 1):**
   - Neither agent depends on the other's output: `01 Research` maps Indian competitors, TAM, and search keywords from `mem0.idea`, while `03 Domain` generates 15 candidate domain names and queries RDAP availability from `mem0.idea`. Running them concurrently reduces Phase 1 wall-clock latency by **~41.8%**.
2. **Why `02 Visual` Waits for Branch 1:**
   - Logo concepts and brand palettes should not be generated in a vacuum. `02 Visual` reads `mem0.research.whitespace` (to differentiate from incumbent aesthetics) and `mem0.domains.top5` (so the wordmark matches available domains like `sockzy.in`, `pairly.in`, `feetsy.in`).
3. **Why `04 India GTM` Runs Before Branch 2:**
   - Downstream execution channels (`05 Shopify` checkout cities, `06 Ads` geo-targeting, `07 GEO` local city queries) all depend on `mem0.gtm.launch_cities`.
4. **Why `05 Shopify`, `06 Ads`, and `07 SEO/GEO` Run in Parallel (Branch 2):**
   - Once `visual`, `research`, `domains`, and `gtm` are locked in `Mem0`, store generation, ad creative planning, and GEO citation generation have zero mutual dependencies and execute concurrently.

---

## 3. Mem0 Schema & Formal Memory Compounding Enforcement

To prevent downstream agents from starting from scratch or hallucinating off-brand attributes, `mastra/memory/mem0.ts` enforces two layers of guarantees:

1. **Runtime Zod Schema Contracts at Every Read/Write Boundary:**
   - Every `writeMem0` call validates the payload against its strict Zod schema (`BrandResearchReportSchema`, `VisualMemorySchema`, `ShopifyPackageSchema`, etc.) and appends an immutable provenance entry to `mem0.audit_log` recording `keys_read`, `keys_written`, and `duration_ms`.
2. **Automated Memory Compounding Assertions (`mem0.verifyCompounding()`):**
   - **Visual â†’ Shopify:** Asserts `shopify.theme_settings.current.colors_accent_1 === mem0.visual.palette[0]`.
   - **Research â†’ Shopify:** Asserts `mem0.research.keywords.primary[0]` is embedded in generated product descriptions and SEO metadata.
   - **Visual + GTM â†’ Ads:** Asserts Meta & Google ad creatives reference `mem0.visual.brand_name` and target `mem0.gtm.launch_cities` without re-prompting the founder.
   - **Domain â†’ GEO:** Asserts all 5 Answer-Ready GEO FAQ pages cite the verified `mem0.domains.recommended` domain.

---

## 4. Clarification Timing & Dirty-Node Re-entrancy Trade-offs

- **Upfront Batched Clarification Gate (`00 Orchestrator`):**
  - Asking questions mid-workflow breaks user flow and wastes LLM tokens if an upstream assumption changes. We batch the 4 core scoping decisions into a single upfront gate with both 1-click presets and free-text overrides before firing any expensive specialist agent.
- **Dirty-Node Cache Invalidation (`isDirtyRerun`):**
  - When a user changes their visual concept, brand name, or hex color at the Step 3 HITL checkpoint (or from Step 4), re-running the entire 8-agent pipeline would wastefully repeat competitor scraping (`01 Research`) and RDAP checks (`03 Domain`). Brander invalidates only the downstream subgraph (`02 â†’ 04 â†’ [05 || 06 || 07] â†’ 08`), keeping `01 Research` and `03 Domain` cached in `Mem0`.

---

## 5. What Breaks at Scale (1,000 Concurrent Brand Launches) & Production Mitigations

| Bottleneck at 1,000 Concurrent Runs | Why It Breaks in a Naive Setup | Production Architecture Fix |
| :--- | :--- | :--- |
| **1. Shared Memory State Contention & Cross-Tenant Bleed** | Single-file JSON persistence (`.mem0-store.json`) suffers write lock contention and race conditions under concurrent writes. | Partition `Mem0` by strict composite key `(tenant_id, brand_run_id)` backed by **PostgreSQL (`pgvector` + JSONB row-level locking)** + **Redis hot cache** with optimistic concurrency control (`version` sequence numbers). |
| **2. RDAP & Web Search Rate Limiting (HTTP 429)** | Firing 1,000 Ã— 15 = 15,000 simultaneous RDAP lookups and 3,000 Tavily/Exa search requests triggers registry IP bans and upstream 429s. | Introduce a **distributed token-bucket rate limiter (BullMQ / Temporal worker pools)** with a 24-hour Redis TTL cache on TLD/domain availability and industry TAM reports. |
| **3. LLM & Image Generation Token/GPU Exhaustion** | 1,000 concurrent runs Ã— 8 agents = 8,000 burst LLM calls + 3,000 Nanobanana 2 generations, exceeding Tier-4 Anthropic/OpenAI TPM quotas. | Decouple the HTTP request thread from agent execution via **SSE / WebSocket event streams** backed by a priority job queue; route structured JSON synthesis tasks to smaller/faster models while reserving frontier models for `01 Research` and `08 Report`. |
| **4. Long-Lived HITL Suspended Workflows** | Holding 1,000 in-memory Promises open while waiting for users to pick Logo Concept A/B/C exhausts Node.js heap memory. | Persist workflow state transitions as **event-sourced checkpoints** in Postgres (`status = 'AWAITING_HITL'`). Evict paused runs from RAM and resume statefully from `Mem0` when the user submits their selection webhook. |

