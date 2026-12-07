---
title: Brander
emoji: 🚀
colorFrom: yellow
colorTo: gray
sdk: docker
app_port: 7860
pinned: false
---

# Brander — Intelligent Multi-Agent Brand Launch Engine

> **One product thesis in. A strategy-vetted, launch-ready D2C brand, storefront, and asset kit out.**  
> Built with **TypeScript**, **Zod**, **Mastra-style Agent Primitives**, **Nanobanana 2**, and **Mem0 Shared Memory**.

Brander takes a founder's raw product idea and orchestrates **specialist AI agents** over a shared, auditable `Mem0` memory store. Instead of dumping static templates, it studies the product, scores Indian launch cities and distribution channels, checks D2C unit economics, lets founders steer or build their own brand identity, offers a **Phase-Aware Brand Concierge** for candid feedback, and outputs a **live HTML storefront**, **Brand Book**, **Shopify CSV**, **packaging labels**, and an **LLM website build prompt**.

---

## Core Capabilities

### 1. Adaptive Strategy & Market Intelligence
- **Contradiction & Blind-Spot Catcher (`00_orchestrator`):** Flags mismatched assumptions during intake (e.g., luxury positioning at â‚¹199, perishable/10-min products targeting Pan-India Day-1 shipping, or high-AOV COD without RTO protection) and profiles founder stage & ops capacity.
- **Product-to-City Propensity Scoring (`01_research` â†’ `04_gtm`):** Scores Indian cities on buyer conversion fit (climate, income, quick-commerce density, logistics) and highlights regions to **avoid initially** due to COD RTO or transit risks.
- **Channel-Fit Arbitrage (`01_research` â†’ `06_ads`):** Recommends whether to lead with **Shopify D2C**, **Quick-Commerce (Zepto/Blinkit)**, **Marketplaces**, or **Omnichannel** based on ticket size and buying urgency.
- **Competitor Weakness Mining & India Compliance:** Extracts recurring competitor complaints into a `positioning_wedge` USP and identifies the likely **Nice Trademark Class**, **HSN/GST slab**, and **mandatory registrations** (FSSAI, Legal Metrology, etc.).

### 2. Founder-Directed Creative Studio (`02_visual` + `nanobanana`)
- **Founder-First Direction:** `nanobanana` honors your stated creative vibe and taste critique as primary constraints, inventing product-native visual archetypes rather than forcing fixed templates.
- **Taste-Calibration Loop:** Lock a specific direction's **Palette** or **Name** (`A / B / C`) and supply micro-critiques (*"More earthy, less corporate"*) across iterations, with cross-session taste persistence in `Mem0`.
- **Create Your Own Concept (Direction D):** Build your own brand concept from scratch (Brand Name, Tagline, Symbol Idea â†’ SVG emblem, 3-color palette, Font Pairing, Ad Hook) right alongside `nanobanana`'s 3 directions and switch freely before locking.
- **Multi-Asset Kit & WCAG Guardrail:** Generates primary emblem, favicon monogram, unboxing pattern, packaging mockup prompt, and deterministic WCAG contrast ratio checks.

### 3. Phase-Aware Brand Concierge (`concierge.ts`)
- Slide-over **Brand Concierge** drawer across phases (`research`, `visual`, `domains`, `gtm`, `shopify`, `ads`, `seo`).
- Gives **honest, candid trade-off feedback** before locking changes, proposes targeted partial patches (`proposed_patch`), logs every edit to `Mem0`'s `audit_log`, and selectively refreshes only affected downstream sections.

### 4. Real Business Deliverables (Not Just `.md` / `.json`)
- **Live HTML Storefront (`05b_website` â†’ `/preview` & `output/site/index.html`):** Responsive, interactive storefront styled in your brand's Google Fonts, palette, and SVG emblem with a working Cart Drawer, 1-Tap UPI/COD badges, buyer-objection proof, and Schema.org FAQPage JSON-LD.
- **Website LLM Prompt (`website-llm-prompt.txt`):** Copy-paste specification ready for v0, Bolt, Lovable, Cursor, or any LLM to scaffold a full production site.
- **Brand Book (`/api/download/brand-book` & `output/BrandBook.html`):** Print-ready Brand Book covering color swatches, typography, emblem/monogram/pattern kit, India compliance, B2B sell sheet, and 90-day roadmap.
- **Shopify Products CSV (`/api/download/shopify-csv` & `output/shopify-products.csv`):** Upload-ready catalog CSV with unit-economics sanity checks and objection-first product descriptions.
- **Brand & Packaging Label Kit (`/api/download/brand-kit`):** Downloadable SVG logos, favicon monogram, unboxing pattern, MRP packaging label, and QR thank-you insert card.

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional for Live LLM & Search)
Copy `.env.example` to `.env` and add your keys:
```bash
cp .env.example .env
```
| Variable | Purpose |
| :--- | :--- |
| `GROQ_API_KEY` | Enables live LLM synthesis across all agents, `nanobanana`, and the Brand Concierge |
| `GROQ_MODEL` | Model ID (defaults to `openai/gpt-oss-120b`) |
| `TAVILY_API_KEY` | Optional web search fallback |
| `GOOGLE_SEARCH_CX` / `GOOGLE_SEARCH_API_KEY` | Optional Google Custom Search fallback |
| `PORT` | Server port (defaults to `4173`) |

> **Note:** Brander also includes deterministic algorithmic fallbacks when running offline or without API keys (`useLiveApi = false`).

### 3. Start the Web Studio
```bash
npm run dev
```
Open **[http://localhost:4173](http://localhost:4173)** in your browser.

### 4. Other Commands
```bash
npm run typecheck          # Verify TypeScript types (tsc --noEmit)
npm run test:compounding   # Run Mem0 compounding, isolation & dirty-rerun tests
npm run demo               # Run CLI end-to-end demo
```

---

## Key API Endpoints

| Method & Route | Description |
| :--- | :--- |
| `POST /api/workflow/questions` | Generates 4 product-tailored scoping questions |
| `POST /api/workflow/phase1` | Runs Intake + Parallel (`01_research` â€– `03_domain`) + `02_visual` |
| `POST /api/workflow/regenerate-visual` | Re-runs `02_visual` with Ad Vibe, taste critique & palette/name locks |
| `POST /api/workflow/custom-visual` | Creates Founder Custom Concept (Direction D) in `Mem0` |
| `POST /api/workflow/phase2` | Locks visual/domain and runs `04_gtm` â†’ (`05_shopify` â€– `06_ads` â€– `07_seo_geo`) â†’ `08_report` â€– `05b_website` |
| `POST /api/workflow/what-if` | Selective downstream simulation for updated cities or pricing |
| `POST /api/workflow/telemetry` | Ingests post-launch ROAS/CTR/winning cities and updates `04_gtm` & `06_ads` |
| `POST /api/concierge/chat` | Phase-aware concierge chat with candid trade-offs & proposed patch |
| `POST /api/concierge/apply` | Applies approved concierge patch to `Mem0` and syncs downstream agents |
| `GET /preview` | Serves the live HTML storefront generated by `05b_website` |
| `GET /api/download/brand-book` | Printable Brand Book HTML (Save as PDF) |
| `GET /api/download/shopify-csv` | Upload-ready Shopify Products CSV |
| `GET /api/download/brand-kit` | Brand & Packaging SVG Kit + `website_llm_prompt` JSON |
| `GET /api/download/website-prompt` | Copy-paste LLM Website Builder prompt (`.txt`) |
| `GET /api/download/launch-bible` | Master `LaunchBible.md` download |

---

## Repository Structure

```text
â”œâ”€â”€ mastra/
â”‚   â”œâ”€â”€ core.ts                    # Agent & createTool primitives
â”‚   â”œâ”€â”€ llm.ts                     # Groq LLM client + multi-engine web search
â”‚   â”œâ”€â”€ agents/
â”‚   â”‚   â”œâ”€â”€ orchestrator.ts        # 00 Orchestrator (Scoping, Contradiction Catcher, Founder Profiler)
â”‚   â”‚   â”œâ”€â”€ research.ts            # 01 Research Agent (Competitors, City Scores, Channel Fit, Compliance)
â”‚   â”‚   â”œâ”€â”€ visual.ts              # 02 Visual Agent (Nanobanana 2 + Custom Founder Concept Builder)
â”‚   â”‚   â”œâ”€â”€ domain.ts              # 03 Domain Agent (RDAP/DNS + Phonetic/Vernacular Check)
â”‚   â”‚   â”œâ”€â”€ gtm.ts                 # 04 India GTM Agent (Cities, Reels, Shot-List, DM Replies, Retention)
â”‚   â”‚   â”œâ”€â”€ shopify.ts             # 05 Shopify Agent (Catalog, Unit Economics, Objection-First PDPs)
â”‚   â”‚   â”œâ”€â”€ website.ts             # 05b Website & HTML Architect Agent + LLM Build Prompt
â”‚   â”‚   â”œâ”€â”€ ads.ts                 # 06 Performance Ads Agent (Meta + Google + 30d Pacing)
â”‚   â”‚   â”œâ”€â”€ seo.ts                 # 07 SEO / GEO Agent (5 AI-Search Citation FAQs + JSON-LD)
â”‚   â”‚   â”œâ”€â”€ report.ts              # 08 Launch Report Agent (LaunchBible + B2B Sell Sheet)
â”‚   â”‚   â””â”€â”€ concierge.ts           # Phase-Aware Concierge Chatbot & Selective Patch Sync
â”‚   â”œâ”€â”€ tools/
â”‚   â”‚   â”œâ”€â”€ deliverables.ts        # HTML Storefront, Shopify CSV, Brand Book, SVG Label Kit
â”‚   â”‚   â”œâ”€â”€ nanobanana.ts          # Founder-directed concept generator + WCAG contrast audit
â”‚   â”‚   â”œâ”€â”€ webSearch.ts           # Multi-engine discovery + city/channel/compliance intelligence
â”‚   â”‚   â”œâ”€â”€ checkDomain.ts         # Domain availability + phonetic/handle scoring
â”‚   â”‚   â”œâ”€â”€ shopifyAssets.ts       # Dawn v15 config + unit economics + dynamic section order
â”‚   â”‚   â”œâ”€â”€ geoContent.ts          # Objection-first GEO FAQs + JSON-LD
â”‚   â”‚   â””â”€â”€ mem0Tools.ts           # readMem0, writeMem0, askUser, delegateToAgent
â”‚   â”œâ”€â”€ memory/
â”‚   â”‚   â”œâ”€â”€ schema.ts              # Zod contracts for all Mem0 keys
â”‚   â”‚   â””â”€â”€ mem0.ts                # Namespace-isolated Mem0 + cross-session founder profile + audit log
â”‚   â””â”€â”€ workflows/
â”‚       â””â”€â”€ brander.ts            # Two-phase DAG, dirty re-runs, What-If & telemetry loops
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ server.ts                  # HTTP Server + REST API + Download/Preview routes
â”‚   â”œâ”€â”€ ui.ts                      # Multi-route Web Studio + Brand Concierge Drawer
â”‚   â”œâ”€â”€ demo.ts                    # CLI end-to-end demonstration runner
â”‚   â””â”€â”€ verify-compounding.ts      # Automated compounding & isolation test suite
â””â”€â”€ DESIGN.md                      # Architecture & scale notes
```
