import { z } from 'zod';
import { callGroqJSON } from '../llm.js';
import { mem0, MemoryKey } from '../memory/mem0.js';
import { BranderMemory } from '../memory/schema.js';
import { executeAdsAgent } from './ads.js';
import { executeGTMAgent } from './gtm.js';
import { executeReportAgent } from './report.js';
import { executeSEOAgent } from './seo.js';
import { executeShopifyAgent } from './shopify.js';

export type ConciergePhase = 'research' | 'visual' | 'domains' | 'gtm' | 'shopify' | 'ads' | 'seo';

export interface ConciergeMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ConciergeChatResponse {
  phase: ConciergePhase;
  reply: string;
  honest_tradeoff: string;
  patch_summary: string;
  proposed_patch: Record<string, any> | null;
  affected_downstream: string[];
}

const ConciergeResponseSchema = z.object({
  reply: z.string(),
  honest_tradeoff: z.string(),
  patch_summary: z.string(),
  proposed_patch: z.record(z.any()).nullable(),
  affected_downstream: z.array(z.string()),
});

const DOWNSTREAM_MAP: Record<ConciergePhase, MemoryKey[]> = {
  research: ['gtm', 'ads', 'seo', 'bible'],
  visual: ['shopify', 'ads', 'bible'],
  domains: ['gtm', 'ads', 'seo', 'bible'],
  gtm: ['shopify', 'ads', 'seo', 'bible'],
  shopify: ['bible'],
  ads: ['bible'],
  seo: ['bible'],
};

const PHASE_PERSONA: Record<ConciergePhase, string> = {
  research: 'Market & City Research Concierge (focuses on competitors, Indian city propensity, channel fit, and whitespace)',
  visual: 'Brand & Visual Concierge (focuses on brand name, tagline, palette hexes, typography, packaging caption, and ad vibe)',
  domains: 'Domain & Naming Concierge (focuses on .in/.com domain choice, memorability, and brand-fit)',
  gtm: 'India Go-To-Market Concierge (focuses on launch cities, Reel hooks, WhatsApp broadcasts, and influencer brief)',
  shopify: 'Storefront & Pricing Concierge (focuses on SKU titles, â‚¹ INR pricing, unit economics, and buyer-objection copy)',
  ads: 'Performance Ads Concierge (focuses on Meta ad hooks/body/CTAs, Google keywords, and 30-day â‚¹ budget pacing)',
  seo: 'SEO & AI Search (GEO) Concierge (focuses on keyword clusters, Hindi/vernacular queries, and AI citation FAQs)',
};

function deepMergePatch(base: any, patch: any): any {
  if (patch === null || patch === undefined) return base;
  if (Array.isArray(patch)) return patch;
  if (typeof patch !== 'object' || typeof base !== 'object' || base === null) return patch;

  const out = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined) {
      out[k] =
        typeof v === 'object' && v !== null && !Array.isArray(v) && typeof out[k] === 'object' && out[k] !== null && !Array.isArray(out[k])
          ? deepMergePatch(out[k], v)
          : v;
    }
  }
  return out;
}

function createFallbackConciergeResponse(
  phase: ConciergePhase,
  userMessage: string,
  snap: BranderMemory
): ConciergeChatResponse {
  const lower = userMessage.toLowerCase();
  const downstream = DOWNSTREAM_MAP[phase].filter(k => Boolean((snap as any)[k]));

  if (phase === 'gtm' && snap.gtm) {
    const cityMatch = userMessage.match(/\b(pune|kochi|jaipur|surat|ahmedabad|hyderabad|chennai|mumbai|bengaluru|delhi)\b/gi);
    if (cityMatch && cityMatch.length > 0) {
      const uniqueCities = Array.from(new Set(cityMatch.map(c => c.charAt(0).toUpperCase() + c.slice(1).toLowerCase())));
      return {
        phase,
        reply: `Got it â€” shifting your launch priority to ${uniqueCities.join(', ')}. Focusing on fewer, tighter hubs first cuts courier delays and makes your ad spend work harder.`,
        honest_tradeoff: `Narrowing to ${uniqueCities.join(', ')} reduces initial addressable reach compared to all metros, but improves delivery speed and lowers Cash-on-Delivery return risk.`,
        patch_summary: `Update Launch Cities to: ${uniqueCities.join(' â†’ ')}`,
        proposed_patch: { launch_cities: uniqueCities },
        affected_downstream: downstream,
      };
    }
  }

  if (phase === 'shopify' && snap.shopify?.products?.length) {
    const priceMatch = userMessage.match(/â‚¹?\s*(\d{3,4})/);
    if (priceMatch) {
      const newPrice = parseInt(priceMatch[1], 10);
      const updatedProducts = snap.shopify.products.map((p, idx) =>
        idx === 0 ? { ...p, price_inr: newPrice, compare_at_price_inr: Math.round(newPrice * 1.35) } : p
      );
      return {
        phase,
        reply:
          newPrice < 400
            ? `I can update your flagship SKU to â‚¹${newPrice}, but be careful: after shipping (~â‚¹80) and COD return buffer, â‚¹${newPrice} leaves very little room for paid Meta ads.`
            : `Raising your flagship SKU to â‚¹${newPrice} gives you much healthier margin to absorb Indian shipping and Meta ad costs.`,
        honest_tradeoff:
          newPrice < 400
            ? 'Higher click-through rate on impulse buys, but tight unit economics unless bundled.'
            : 'Slightly higher buyer hesitation at checkout, so lead with strong proof/reviews.',
        patch_summary: `Update flagship SKU price to â‚¹${newPrice}`,
        proposed_patch: { products: updatedProducts },
        affected_downstream: downstream,
      };
    }
  }

  if (phase === 'visual' && snap.visual) {
    const hexMatch = userMessage.match(/#[0-9a-fA-F]{6}/);
    if (hexMatch) {
      const pal = [...snap.visual.palette];
      pal[0] = hexMatch[0];
      return {
        phase,
        reply: `I can switch your primary brand color to ${hexMatch[0]}. Just make sure it contrasts cleanly with your light surface color (${pal[2] || '#FAF8F5'}) on mobile buttons.`,
        honest_tradeoff: 'Changing the primary hue will cascade into your Shopify theme buttons and announcement bar.',
        patch_summary: `Update primary brand color to ${hexMatch[0]}`,
        proposed_patch: { palette: pal },
        affected_downstream: downstream,
      };
    }
  }

  return {
    phase,
    reply: `I'm your ${PHASE_PERSONA[phase]}. Tell me the exact change you want (e.g., a city to swap, a price in â‚¹, a hook to rewrite, or a color/name tweak) and I'll give you honest feedback before applying it.`,
    honest_tradeoff: lower.includes('?')
      ? 'Ask me to propose a specific change once you decide which trade-off you prefer.'
      : 'No changes queued yet â€” be specific about what you want modified in this section.',
    patch_summary: 'No changes proposed yet',
    proposed_patch: null,
    affected_downstream: downstream,
  };
}

export async function chatWithPhaseConcierge(params: {
  namespace: string;
  phase: ConciergePhase;
  userMessage: string;
  history?: ConciergeMessage[];
  useLiveApi?: boolean;
}): Promise<ConciergeChatResponse> {
  const { namespace, phase, userMessage, history = [], useLiveApi = true } = params;
  const snap = mem0.readSnapshot(namespace);
  const currentSection = (snap as any)[phase];
  const fallback = createFallbackConciergeResponse(phase, userMessage, snap);

  if (!currentSection) {
    return {
      phase,
      reply: `The "${phase}" section hasn't been generated yet. Run the workflow up to this phase first, then I can help you critique and modify it.`,
      honest_tradeoff: 'Nothing to modify yet.',
      patch_summary: 'Section not generated yet',
      proposed_patch: null,
      affected_downstream: [],
    };
  }

  if (!useLiveApi) {
    return fallback;
  }

  const downstream = DOWNSTREAM_MAP[phase].filter(k => Boolean((snap as any)[k]));
  const compactContext = {
    idea: snap.idea?.raw,
    category: snap.idea?.category,
    clarifications: snap.clarifications,
    unit_economics: snap.shopify?.unit_economics,
    current_phase_data: currentSection,
  };

  const recentHistory = history
    .slice(-4)
    .map(m => `${m.role.toUpperCase()}: ${m.content}`)
    .join('\n');

  const { data } = await callGroqJSON(
    `You are the ${PHASE_PERSONA[phase]} inside Brander (Brander).
Your job is to act as an HONEST, CANDID business partner for the founder before they lock changes.
RULES:
1. Give candid, constructive feedback in "reply". If the user's idea has a flaw (bad margin, weak city fit, confusing name, weak ad hook), say so politely and clearly.
2. Explain the real business trade-off in "honest_tradeoff".
3. If the user is asking for a change (or agrees to a change), output a valid partial JSON object in "proposed_patch" that matches the exact field names of current_phase_data so it can be merged cleanly. Do NOT invent new top-level keys that don't belong to current_phase_data. If they are only asking a question without requesting an edit, set "proposed_patch" to null.
4. Summarize the proposed edit in 1 short sentence in "patch_summary".
5. Set "affected_downstream" to ${JSON.stringify(downstream)}.

Return JSON matching:
{
  "reply": "Candid 2-4 sentence response",
  "honest_tradeoff": "1 sentence real trade-off",
  "patch_summary": "1 short line describing what will change (or 'No change proposed')",
  "proposed_patch": { ... } or null,
  "affected_downstream": ${JSON.stringify(downstream)}
}`,
    `Current Phase: "${phase}"
Context Snapshot:
${JSON.stringify(compactContext, null, 2)}

Recent Conversation:
${recentHistory || '(none)'}

Founder Message: "${userMessage}"`,
    {
      reply: fallback.reply,
      honest_tradeoff: fallback.honest_tradeoff,
      patch_summary: fallback.patch_summary,
      proposed_patch: fallback.proposed_patch,
      affected_downstream: downstream,
    },
    ConciergeResponseSchema
  );

  return {
    phase,
    reply: data.reply,
    honest_tradeoff: data.honest_tradeoff,
    patch_summary: data.patch_summary,
    proposed_patch: data.proposed_patch,
    affected_downstream: data.affected_downstream?.length ? data.affected_downstream : downstream,
  };
}

export async function applyConciergePatch(params: {
  namespace: string;
  phase: ConciergePhase;
  proposedPatch: Record<string, any>;
}): Promise<{ memory: BranderMemory; synced_agents: string[] }> {
  const { namespace, phase, proposedPatch } = params;
  const start = Date.now();
  const snap = mem0.readSnapshot(namespace);
  const current = (snap as any)[phase];

  if (!current) {
    throw new Error(`Cannot apply patch: "${phase}" has not been generated yet.`);
  }

  const merged = deepMergePatch(current, proposedPatch);
  mem0.write(namespace, phase, merged, `concierge_${phase}`, [phase], Date.now() - start);

  if (snap.dag_telemetry) {
    snap.dag_telemetry.dirty_re_runs = (snap.dag_telemetry.dirty_re_runs || 0) + 1;
  }

  const synced: string[] = [phase];
  const downstream = DOWNSTREAM_MAP[phase];

  // Selectively re-run only downstream agents that have already been generated
  for (const key of downstream) {
    if (!(snap as any)[key]) continue;
    if (key === 'gtm') {
      mem0.setAgentStatus(namespace, '04_gtm', 'RUNNING');
      await executeGTMAgent(namespace);
      mem0.setAgentStatus(namespace, '04_gtm', 'COMPLETED');
      synced.push('gtm');
    } else if (key === 'shopify') {
      mem0.setAgentStatus(namespace, '05_shopify', 'RUNNING');
      await executeShopifyAgent(namespace);
      mem0.setAgentStatus(namespace, '05_shopify', 'COMPLETED');
      synced.push('shopify');
    } else if (key === 'ads') {
      mem0.setAgentStatus(namespace, '06_ads', 'RUNNING');
      await executeAdsAgent(namespace);
      mem0.setAgentStatus(namespace, '06_ads', 'COMPLETED');
      synced.push('ads');
    } else if (key === 'seo') {
      mem0.setAgentStatus(namespace, '07_seo_geo', 'RUNNING');
      await executeSEOAgent(namespace);
      mem0.setAgentStatus(namespace, '07_seo_geo', 'COMPLETED');
      synced.push('seo');
    } else if (key === 'bible') {
      mem0.setAgentStatus(namespace, '08_report', 'RUNNING');
      await executeReportAgent(namespace);
      mem0.setAgentStatus(namespace, '08_report', 'COMPLETED');
      synced.push('bible');
    }
  }

  return {
    memory: mem0.readSnapshot(namespace),
    synced_agents: synced,
  };
}

