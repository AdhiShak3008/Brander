import { z } from 'zod';
import { createTool } from '../core.js';
import { callGroqJSON, generateNanoBananaImage } from '../llm.js';
import { LogoConcept, LogoConceptSchema } from '../memory/schema.js';

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function computeContrastRatio(hexA: string, hexB: string): number {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  if (!rgbA || !rgbB) return 4.5;
  const lumA = relativeLuminance(rgbA);
  const lumB = relativeLuminance(rgbB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

function buildContrastAudit(palette: string[]) {
  const ratio = computeContrastRatio(palette[0] || '#1C1A17', palette[2] || '#FAF8F5');
  const pass = ratio >= 3.0; // Large/UI display threshold
  return {
    primary_on_surface_ratio: ratio,
    wcag_aa_pass: pass,
    note: pass
      ? `Strong ${ratio}:1 contrast on surface backdrop â€” safe for Shopify buttons & packaging.`
      : `Low ${ratio}:1 contrast on surface â€” use ${palette[1] || '#141413'} ink for body text and buttons.`,
  };
}

function inferDynamicArchetypes(raw: string): [string, string, string] {
  const lower = raw.toLowerCase();
  if (/hair|skin|serum|cosmetic|ayurved|wellness|beauty|spf/i.test(lower)) {
    return ['Clinical Apothecary', 'Botanical Quiet Luxury', 'Sunlit Coastal Ritual'];
  }
  if (/coffee|matcha|tea|snack|chocolate|food|drink|protein|spice/i.test(lower)) {
    return ['Heritage Roastery Craft', 'Nordic Clean Pantry', 'Vibrant Street Pop'];
  }
  return ['Tactile Challenger', 'Swiss Architectural', 'Cult Everyday Utility'];
}

function pickPaletteFromUserHint(hint: string, idx: number): string[] | null {
  const lower = hint.toLowerCase();
  if (/olive|forest|sage|botanical|green|emerald|matcha|earth/i.test(lower)) {
    const sets = [
      ['#2D4F1E', '#182414', '#F6F4EC'],
      ['#3F6212', '#1C1917', '#FAF8F2'],
      ['#1E3A2F', '#141413', '#F2F5F0'],
    ];
    return sets[idx % sets.length];
  }
  if (/blue|cobalt|navy|ocean|water|rain|indigo/i.test(lower)) {
    const sets = [
      ['#1D4ED8', '#0F172A', '#F4F7FB'],
      ['#0F4C81', '#111827', '#F8FAFC'],
      ['#1E3A8A', '#18181B', '#EFF6FF'],
    ];
    return sets[idx % sets.length];
  }
  if (/terracotta|rust|amber|gold|warm|bread|honey|spice|orange/i.test(lower)) {
    const sets = [
      ['#B45309', '#291D14', '#FDF8F2'],
      ['#C2410C', '#1C1917', '#FFF7ED'],
      ['#9A3412', '#271913', '#FAF5EE'],
    ];
    return sets[idx % sets.length];
  }
  if (/black|mono|minimal|swiss|editorial|white|luxury/i.test(lower)) {
    const sets = [
      ['#18181B', '#09090B', '#FAFAFA'],
      ['#27272A', '#111110', '#F4F4F5'],
      ['#1C1917', '#0C0A09', '#F5F5F4'],
    ];
    return sets[idx % sets.length];
  }
  return null;
}

function createAlgorithmicFallbackConcepts(raw: string, adVibeHint = ''): LogoConcept[] {
  const words = raw
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 3 && !['want', 'sell', 'make', 'with', 'that', 'from', 'like', 'brand', 'launch', 'product'].includes(w.toLowerCase()));
  
  const root = (words[0] || 'Aura').charAt(0).toUpperCase() + (words[0] || 'Aura').slice(1).toLowerCase();
  const sub = (words[1] || 'Craft').charAt(0).toUpperCase() + (words[1] || 'Craft').slice(1).toLowerCase();
  const [arch0, arch1, arch2] = inferDynamicArchetypes(adVibeHint || raw);
  const hintPal0 = pickPaletteFromUserHint(adVibeHint, 0) || ['#1C1A17', '#C86D1E', '#FAF8F5'];
  const hintPal1 = pickPaletteFromUserHint(adVibeHint, 1) || ['#1E3A2F', '#141413', '#F4F1EA'];
  const hintPal2 = pickPaletteFromUserHint(adVibeHint, 2) || ['#B84A27', '#1F2421', '#FFFDF9'];
  const hintLabel = adVibeHint ? adVibeHint.slice(0, 42) : 'Founder-Directed Concept';

  return [
    {
      id: 0,
      name: `${root}${sub}`,
      tagline: 'SIGNATURE EDITION',
      mood: arch0,
      archetype_rationale: `Tailored directly to your direction: "${hintLabel}".`,
      mood_tags: ['Founder-Directed', 'High-Contrast', 'Bespoke'],
      ad_vibe_label: hintLabel,
      sample_ad_hook: `The uncompromised approach to ${raw.slice(0, 50)}. Built for those who demand the real thing.`,
      packaging_caption: 'PURITY TESTED Â· SMALL BATCH Â· AUTHENTIC PROVENANCE',
      brand_voice_traits: ['Authoritative', 'High-Contrast', 'Uncompromising'],
      icon_motif: 'custom_svg',
      custom_svg_elements:
        '<circle cx="40" cy="40" r="28" fill="none" stroke="currentColor" stroke-width="2.5"/><polygon points="40,16 60,52 20,52" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.5"/><circle cx="40" cy="40" r="6" fill="currentColor"/>',
      monogram_svg: `<rect x="12" y="12" width="56" height="56" rx="14" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.5"/><text x="40" y="48" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor">${root.charAt(0)}${sub.charAt(0)}</text>`,
      pattern_svg: `<circle cx="20" cy="20" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="60" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 60 L60 20" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>`,
      packaging_mockup_prompt: `Tactile matte carton with debossed ${root}${sub} emblem in ${arch0} aesthetic, studio lighting --ar 4:5`,
      contrast_audit: buildContrastAudit(['#1C1A17', '#C86D1E', '#FAF8F5']),
      nanobanana_prompt: `Bold avant-garde luxury brand emblem for ${raw} --ar 1:1 --v nanobanana-2`,
      image_url: 'https://assets.brander.dev/nanobanana/concept-0.svg',
      svg_mark: `${root.toUpperCase()}${sub.toUpperCase()}`,
      palette: hintPal0,
      font_pairing: 'Fraunces Serif + Space Mono',
      rationale: 'Built around your stated aesthetic & color direction for immediate shelf recognition.',
    },
    {
      id: 1,
      name: `Vero${root}`,
      tagline: 'TRANSPARENT EXCELLENCE',
      mood: arch1,
      archetype_rationale: `Editorial variation honoring "${hintLabel}" with clean geometry.`,
      mood_tags: ['Founder-Directed', 'Editorial', 'Architectural'],
      ad_vibe_label: `${hintLabel} (Editorial)`,
      sample_ad_hook: `Nothing unnecessary. Just pure, intentional craftsmanship behind every single detail.`,
      packaging_caption: 'CLEAN LABEL Â· 100% TRACEABLE Â· ZERO SHORTCUTS',
      brand_voice_traits: ['Quiet Luxury', 'Architectural', 'Pure'],
      icon_motif: 'custom_svg',
      custom_svg_elements:
        '<rect x="18" y="18" width="44" height="44" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="40" r="14" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>',
      monogram_svg: `<circle cx="40" cy="40" r="26" fill="none" stroke="currentColor" stroke-width="2"/><text x="40" y="47" text-anchor="middle" font-size="24" font-weight="600" fill="currentColor">V${root.charAt(0)}</text>`,
      pattern_svg: `<rect x="14" y="14" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="50" y="50" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.2"/>`,
      packaging_mockup_prompt: `Minimalist frosted glass / kraft pouch for Vero${root} with Swiss typographic label --ar 4:5`,
      contrast_audit: buildContrastAudit(['#1E3A2F', '#141413', '#F4F1EA']),
      nanobanana_prompt: `Minimalist Swiss luxury wordmark and geometry for ${raw} --ar 1:1 --v nanobanana-2`,
      image_url: 'https://assets.brander.dev/nanobanana/concept-1.svg',
      svg_mark: `VERO${root.toUpperCase()}`,
      palette: hintPal1,
      font_pairing: 'Syne Bold + Plus Jakarta Sans',
      rationale: 'Refined typographic variation within your requested creative direction.',
    },
    {
      id: 2,
      name: `${root}Joy`,
      tagline: 'CRAFTED WITH JOY',
      mood: arch2,
      archetype_rationale: `Expressive variation within "${hintLabel}" built for social hooks and packaging.`,
      mood_tags: ['Founder-Directed', 'Expressive', 'Social-First'],
      ad_vibe_label: `${hintLabel} (Expressive)`,
      sample_ad_hook: `Finally, a brand that makes choosing quality feel exciting, approachable, and effortless.`,
      packaging_caption: 'FRESH DROPS Â· SHAREABLE Â· MADE FOR EVERYDAY SMILES',
      brand_voice_traits: ['Vibrant', 'Social-First', 'Joyful'],
      icon_motif: 'custom_svg',
      custom_svg_elements:
        '<circle cx="40" cy="40" r="26" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M26 44 Q40 56 54 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="31" cy="32" r="3.5" fill="currentColor"/><circle cx="49" cy="32" r="3.5" fill="currentColor"/>',
      monogram_svg: `<polygon points="40,12 66,40 40,68 14,40" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.2"/><text x="40" y="47" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">${root.charAt(0)}J</text>`,
      pattern_svg: `<path d="M12 24 Q26 12 40 24 T68 24" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 54 Q26 42 40 54 T68 54" fill="none" stroke="currentColor" stroke-width="1.5"/>`,
      packaging_mockup_prompt: `Vibrant unboxing mailer box for ${root}Joy with sticker seal and custom tissue pattern --ar 4:5`,
      contrast_audit: buildContrastAudit(['#B84A27', '#1F2421', '#FFFDF9']),
      nanobanana_prompt: `Playful energetic emblem badge for ${raw} --ar 1:1 --v nanobanana-2`,
      image_url: 'https://assets.brander.dev/nanobanana/concept-2.svg',
      svg_mark: `${root.toUpperCase()}JOY`,
      palette: hintPal2,
      font_pairing: 'Instrument Serif + Plus Jakarta Sans',
      rationale: 'Warm, approachable variation still anchored to your requested mood and palette.',
    },
  ];
}

export const generateLogoConcept = createTool({
  id: 'nanobanana_generate',
  description:
    'Generate 3 completely unique brand identities, bespoke SVG vector emblem artwork, packaging captions & advertising vibe directions via live Nanobanana 2 + Groq LLM synthesis.',
  inputSchema: z.object({
    prompt: z.string(),
    style: z.string().default('adaptive'),
    aspect_ratio: z.string().default('1:1'),
    brand_context: z.string(),
    idea_raw: z.string().optional(),
    ad_vibe_hint: z.string().optional(),
    taste_critique: z.string().optional(),
    locked_palette: z.array(z.string()).optional(),
    locked_name: z.string().optional(),
    useLiveApi: z.boolean().default(true),
  }),
  execute: async ({ context }): Promise<LogoConcept[]> => {
    const raw = context.idea_raw || context.prompt;
    const combinedHint = [context.ad_vibe_hint, context.taste_critique].filter(Boolean).join(' Â· ');
    const fallback = createAlgorithmicFallbackConcepts(raw, combinedHint);

    if (!context.useLiveApi) {
      return fallback;
    }

    const { data } = await callGroqJSON<{ concepts: LogoConcept[] }>(
      `You are Agent 02: Creative & Visual Director (powered by Nanobanana 2) inside Brander.
CRITICAL RULE â€” FOLLOW THE FOUNDER'S RECOMMENDATION FIRST:
Do NOT invent random styles on your own if the founder gave you a direction or critique.
Every single one of the 3 concepts MUST directly execute the founder's "Founder Creative Vibe Direction" and "Founder Taste Calibration Critique" (their requested colors, mood, naming style, or aesthetic).
Produce 3 distinct, creative variations WITHIN the founder's requested direction (varying emblem geometry, typography weight, and sub-tone) rather than ignoring what they asked for.

EXECUTION GUIDELINES:
1. DYNAMIC ARCHETYPE ("mood", "archetype_rationale", "mood_tags"):
   - "mood": Name the specific variation within the founder's requested direction (2-4 evocative words).
   - "archetype_rationale": 1 sentence explaining how this concept honors the founder's exact request + product.
   - "mood_tags": 3 descriptive aesthetic tags.
2. BRAND NAMES & TAGLINES:
   - Invent 3 completely unexpected, phonetically memorable brand names that feel like real cult brands. Avoid clichÃ© naming patterns.
   - Taglines should be punchy, thought-provoking, or manifesto-style (3-6 words).
2. BESPOKE MULTI-ASSET VECTOR SYSTEM ("custom_svg_elements", "monogram_svg", "pattern_svg", "packaging_mockup_prompt"):
   - "custom_svg_elements": Design a RICH, recognizable multi-layered vector emblem inside viewBox="0 0 80 80" (coordinates 8..72) using 6 to 12 coordinated SVG elements (<path>, <circle>, <rect>, <polygon>, <ellipse>). Do NOT draw just 1 or 2 thin lines! Combine solid filled silhouettes (fill="currentColor" fill-opacity="0.2" to "0.95") with crisp outlines and recognizable product/symbol shapes.
   - "monogram_svg": Design a compact favicon / app-icon monogram (also viewBox="0 0 80 80") using initials or a simplified glyph.
   - "pattern_svg": Design a minimal geometric unboxing/tissue-paper tile pattern inside viewBox="0 0 80 80".
   - "packaging_mockup_prompt": A physical product-in-context mockup prompt matched to the actual product form factor (e.g., dropper bottle, kraft pouch, rigid box).
3. COLOR STORIES:
   - Don't just pick safe colors. Invent compelling 3-color palettes that reflect the exact soul, texture, and mood of the product (e.g., deep smoked obsidian, electric matcha, warm burnt honey, aged parchment, raw terracotta, midnight cobalt, or sun-drenched ochre).
   - palette[0]: Primary signature hue (the hero brand color).
   - palette[1]: Deep ink / structural shade.
   - palette[2]: Light backdrop / tinted canvas surface.
4. ADVERTISING VIBE & REEL HOOKS:
   - "ad_vibe_label": Evocative 3-6 word creative direction (e.g., "1970s Italian Riviera Bakery" or "Cyber-Clean Performance Nutrition").
   - "sample_ad_hook": A show-stopping, scroll-stopping headline that immediately sells the vision.
   - "packaging_caption": 3 signature packaging badges or manifesto lines printed on the box.
   - "brand_voice_traits": 3 rich personality adjectives.
   - "font_pairing": Recommend evocative pairings (e.g. "Fraunces Serif + Space Mono", "Syne Bold + Plus Jakarta Sans", "Instrument Serif + Inter", "Clash Display + JetBrains Mono").

Return JSON matching:
{
  "concepts": [
    {
      "id": 0,
      "name": "DistinctBrandName",
      "tagline": "PUNCHY 3-5 WORD PRODUCT TAGLINE",
      "mood": "Invented Product-Native Archetype",
      "archetype_rationale": "Why this visual territory fits the product and buyer",
      "mood_tags": ["Tag 1", "Tag 2", "Tag 3"],
      "ad_vibe_label": "Evocative Creative Direction Title",
      "sample_ad_hook": "Scroll-stopping 1-2 sentence ad headline tailored to this exact product",
      "packaging_caption": "PROOF POINT 1 Â· PROOF POINT 2 Â· PROOF POINT 3",
      "brand_voice_traits": ["Trait 1", "Trait 2", "Trait 3"],
      "icon_motif": "custom_svg",
      "custom_svg_elements": "<path d=\\"...\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.5\\"/>",
      "monogram_svg": "<circle cx=\\"40\\" cy=\\"40\\" r=\\"26\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"/>",
      "pattern_svg": "<circle cx=\\"20\\" cy=\\"20\\" r=\\"4\\" fill=\\"currentColor\\" fill-opacity=\\"0.25\\"/>",
      "packaging_mockup_prompt": "Physical product mockup description matched to this exact product",
      "nanobanana_prompt": "Hyper-detailed Midjourney/Nanobanana 2 prompt --ar 1:1 --v nanobanana-2",
      "image_url": "https://assets.brander.dev/nanobanana/concept-0.svg",
      "svg_mark": "DISTINCTBRANDNAME",
      "palette": ["#HeroHex", "#InkHex", "#SurfaceHex"],
      "font_pairing": "Typography Pairing",
      "rationale": "Compelling creative director rationale for this visual identity direction"
    }
  ]
}`,
      `Founder Product Thesis: "${raw}"
Founder Creative Vibe Direction: "${context.ad_vibe_hint || 'Distinctive, world-class & visionary'}"
${context.taste_critique ? `Founder Taste Calibration Critique (MUST APPLY): "${context.taste_critique}"` : ''}
${context.locked_palette?.length ? `Founder Locked Palette (preserve for Concept 0): ${JSON.stringify(context.locked_palette)}` : ''}
${context.locked_name ? `Founder Locked Brand Name (preserve for Concept 0): "${context.locked_name}"` : ''}
Market Research Context: ${context.brand_context}`,
      { concepts: fallback },
      z.object({ concepts: z.array(LogoConceptSchema).length(3) })
    );

    const usedNames = new Set<string>();
    const concepts = data.concepts.map((c, idx) => {
      let name =
        idx === 0 && context.locked_name
          ? context.locked_name.trim()
          : (c.name || fallback[idx]?.name || `Concept ${idx + 1}`).trim();
      if (usedNames.has(name.toLowerCase())) {
        name = `${name} ${idx + 1}`;
      }
      usedNames.add(name.toLowerCase());

      const pal =
        idx === 0 && context.locked_palette && context.locked_palette.length >= 2
          ? [...context.locked_palette]
          : Array.isArray(c.palette) && c.palette.length >= 2
          ? [...c.palette]
          : [...(fallback[idx]?.palette || ['#1C1A17', '#C86D1E', '#FAF8F5'])];
      
      // Ensure palette[0] is not a pale background color
      if (/^#[fFeE][0-9a-fA-F]{5}$/.test(pal[0]) && pal[1] && !/^#[fFeE][0-9a-fA-F]{5}$/.test(pal[1])) {
        const tmp = pal[0];
        pal[0] = pal[1];
        pal[2] = tmp;
      }

      return {
        ...c,
        id: idx,
        name,
        svg_mark: name.toUpperCase(),
        palette: pal,
        monogram_svg: c.monogram_svg || fallback[idx]?.monogram_svg,
        pattern_svg: c.pattern_svg || fallback[idx]?.pattern_svg,
        packaging_mockup_prompt: c.packaging_mockup_prompt || fallback[idx]?.packaging_mockup_prompt,
        contrast_audit: buildContrastAudit(pal),
      };
    });

    // Attempt real Nano Banana (Gemini Image Gen) raster logo generation when GEMINI_API_KEY is configured
    await Promise.all(
      concepts.map(async (c, idx) => {
        const imgPrompt = `Clean, iconic, flat vector-style brand logo mark for "${c.name}" (${raw}). Style: ${c.mood}. Colors: ${c.palette[0]} primary, ${c.palette[1]} dark ink on ${c.palette[2]} solid background. Centered emblem, professional brand identity, no clutter, no mockup frame. ${c.nanobanana_prompt}`;
        const realUrl = await generateNanoBananaImage(imgPrompt, `${c.name}-${idx}`);
        if (realUrl) {
          c.image_url = realUrl;
        }
      })
    );

    return concepts;
  },
});
