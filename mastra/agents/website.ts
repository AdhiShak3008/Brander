import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { Agent } from '../core.js';
import { callGroqJSON } from '../llm.js';
import { mem0 } from '../memory/mem0.js';
import { BranderMemory } from '../memory/schema.js';
import { generateLiveStorefrontHtml } from '../tools/deliverables.js';

export const websiteAgent = new Agent({
  id: '05b_website',
  name: 'Website & HTML Architect Agent',
  instructions: `Reads visual, shopify, research, gtm, domains, and seo from Mem0. Crafts a bespoke, agency-grade HTML storefront showcase AND a complete copy-paste LLM Website Builder Prompt for external tools (v0, Bolt, Lovable, Cursor).`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: {},
});

export function buildWebsiteLlmPrompt(mem: BranderMemory): string {
  const brand = mem.visual?.brand_name || 'Brand';
  const concept = mem.visual?.logo_concepts?.[mem.visual?.chosen_concept || 0] || mem.visual?.logo_concepts?.[0];
  const p0 = mem.visual?.palette?.[0] || '#1C1A17';
  const p1 = mem.visual?.palette?.[1] || '#141413';
  const p2 = mem.visual?.palette?.[2] || '#FAF8F5';
  const domain = mem.domains?.recommended || 'brand.in';
  const products = mem.shopify?.products || [];
  const objections = mem.shopify?.buyer_objections || [];

  return `You are a Senior D2C Brand & Frontend Architect. Build a high-converting, responsive e-commerce website for "${brand}" (${domain}).

1. BRAND IDENTITY & DESIGN SYSTEM:
- Brand Name: ${brand}
- Tagline: ${concept?.tagline || 'Signature Edition'}
- Creative Archetype / Vibe: ${mem.visual?.mood || 'Category Leader'} â€” ${mem.visual?.ad_vibe_direction || ''}
- Color Palette:
  - Primary Accent: ${p0}
  - Deep Ink / Text: ${p1}
  - Light Surface / Backdrop: ${p2}
- Typography: ${mem.visual?.font_pairing || 'Fraunces + Plus Jakarta Sans'} (load via Google Fonts)
- Inline SVG Emblem (viewBox="0 0 80 80"):
  <svg viewBox="0 0 80 80" width="40" height="40">${concept?.custom_svg_elements || ''}</svg>

2. POSITIONING & STORYTELLING:
- Product Idea: ${mem.idea?.raw || brand}
- Strategic Whitespace: ${mem.research?.whitespace || ''}
- Positioning Wedge: ${mem.research?.positioning_wedge || ''}
- Target Launch Cities: ${(mem.gtm?.launch_cities || ['Mumbai', 'Bengaluru']).join(', ')}
- Layout Section Order: ${(mem.shopify?.homepage_sections?.layout_strategy || ['hero_banner', 'featured_collection', 'buyer_objection_faq']).join(' -> ')}

3. PRODUCT CATALOG (â‚¹ INR):
${products.map((p, i) => `- SKU ${i + 1}: ${p.title} (${p.badge}) â€” â‚¹${p.price_inr} (Compare at â‚¹${p.compare_at_price_inr})\n  Copy: ${p.description_html.replace(/<[^>]+>/g, '')}`).join('\n')}

4. BUYER OBJECTION KILLERS (INCLUDE AS TRUST SECTION):
${objections.map(o => `- Q: ${o.objection}\n  A: ${o.proof_answer}`).join('\n')}

5. TECHNICAL & CONVERSION REQUIREMENTS:
- Mobile-first responsive layout with sticky navbar, interactive slide-over Cart Drawer, 1-Tap UPI + Cash on Delivery badges, and embedded Schema.org FAQPage JSON-LD for AI search (ChatGPT/Perplexity).
- Ensure WCAG AA contrast on all buttons and dark cards.`;
}

const websiteHtmlCache = new Map<string, string>();

export function getCachedWebsiteHtml(namespace: string): string | undefined {
  return websiteHtmlCache.get(namespace);
}

export async function executeWebsiteAgent(namespace: string, useLiveApi = true) {
  const start = Date.now();
  const snap = mem0.readSnapshot(namespace);
  const fallbackHtml = generateLiveStorefrontHtml(snap);
  const llmBuildPrompt = buildWebsiteLlmPrompt(snap);

  let htmlDocument = fallbackHtml;

  if (useLiveApi && snap.visual && snap.shopify) {
    const brand = snap.visual.brand_name;
    const concept = snap.visual.logo_concepts?.[snap.visual.chosen_concept || 0] || snap.visual.logo_concepts?.[0];
    const { data } = await callGroqJSON<{ html_document: string }>(
      `You are Agent 05b (Senior Web Designer & HTML Architect) in Brander.
Generate a COMPLETE, self-contained, agency-grade single-file HTML5 storefront showcase for "${brand}".
DESIGN REQUIREMENTS:
- Load the Google Fonts for "${snap.visual.font_pairing}" in <head>.
- Use the exact CSS variables: primary=${snap.visual.palette[0]}, ink=${snap.visual.palette[1]}, surface=${snap.visual.palette[2]}.
- Ensure crisp contrast (white/light text on dark surfaces, dark ink on light surfaces).
- Include: Announcement bar, sticky Header with SVG logo + Cart button, asymmetric Editorial Hero with product/brand showcase card, Trust/UPI/COD strip, 3-column Product Grid with interactive "Add to Cart" buttons, Buyer Objection Proof section, FAQ section, and working JS Cart Drawer.
- Return ONLY JSON: { "html_document": "<!DOCTYPE html>..." }`,
      `Brand: ${brand} (${snap.domains?.recommended || 'brand.in'})
Archetype: ${snap.visual.mood}
Tagline: ${concept?.tagline || ''}
Hero Headline: ${snap.shopify.homepage_sections?.hero_banner?.headline || ''}
Hero Subheadline: ${snap.shopify.homepage_sections?.hero_banner?.subheadline || ''}
SVG Emblem Elements (viewBox="0 0 80 80"): ${concept?.custom_svg_elements || ''}
Products: ${JSON.stringify(snap.shopify.products)}
Buyer Objections: ${JSON.stringify(snap.shopify.buyer_objections || [])}
Launch Cities: ${(snap.gtm?.launch_cities || []).join(', ')}`,
      { html_document: fallbackHtml },
      z.object({ html_document: z.string().min(400) })
    );

    if (data?.html_document && data.html_document.toLowerCase().includes('<html')) {
      htmlDocument = data.html_document;
    }
  }

  websiteHtmlCache.set(namespace, htmlDocument);

  try {
    const outDir = path.resolve(process.cwd(), 'output');
    const siteDir = path.join(outDir, 'site');
    fs.mkdirSync(siteDir, { recursive: true });
    fs.writeFileSync(path.join(siteDir, 'index.html'), htmlDocument, 'utf-8');
    fs.writeFileSync(path.join(outDir, 'website-prompt.txt'), llmBuildPrompt, 'utf-8');
  } catch {
    // Non-fatal
  }

  return {
    html_document: htmlDocument,
    llm_build_prompt: llmBuildPrompt,
    durationMs: Date.now() - start,
  };
}
