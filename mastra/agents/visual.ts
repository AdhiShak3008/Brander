import { z } from 'zod';
import { Agent } from '../core.js';
import { callGroqJSON, generateNanoBananaImage } from '../llm.js';
import { mem0 } from '../memory/mem0.js';
import {
  BrandResearchReport,
  Clarifications,
  DomainsMemory,
  LogoConcept,
  VisualMemory,
} from '../memory/schema.js';
import { readMem0, writeMem0 } from '../tools/mem0Tools.js';
import { computeContrastRatio, generateLogoConcept } from '../tools/nanobanana.js';

export const visualAgent = new Agent({
  id: '02_visual',
  name: 'Visual Agent',
  instructions: `Reads Research report, Clarifications (advertising vibe), and Domain candidates from Mem0. Generates 3 distinct logo & advertising identity concept directions using Nanobanana 2. Outputs image URLs + brand palette + advertising vibe to Mem0.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { generateLogoConcept, readMem0, writeMem0 },
});

export interface VisualOverrideOptions {
  chosenConceptIndex?: number;
  customBrandName?: string;
  customPrimaryHex?: string;
  customAdVibePrompt?: string;
  critiqueNotes?: string;
  lockPaletteFromIndex?: number;
  lockNameFromIndex?: number;
  regenerateConcepts?: boolean;
}

export async function executeVisualAgent(namespace: string, overrides?: VisualOverrideOptions) {
  const start = Date.now();
  const idea = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '02_visual' },
  })) as { raw: string } | undefined;

  const research = (await readMem0.execute({
    context: { namespace, key: 'research', agent: '02_visual' },
  })) as BrandResearchReport | undefined;

  const domains = (await readMem0.execute({
    context: { namespace, key: 'domains', agent: '02_visual' },
  })) as DomainsMemory | undefined;

  const clarifications = (await readMem0.execute({
    context: { namespace, key: 'clarifications', agent: '02_visual' },
  })) as Clarifications | undefined;

  const existingVisual = (await readMem0.execute({
    context: { namespace, key: 'visual', agent: '02_visual' },
  })) as VisualMemory | undefined;

  const adVibeHint =
    overrides?.customAdVibePrompt?.trim() ||
    clarifications?.visual_style_and_naming ||
    existingVisual?.ad_vibe_direction ||
    'Category-authentic, high-impact advertising vibe';

  const globalProfile = mem0.getUserProfile();
  const tasteSignals = Array.from(
    new Set([
      ...(globalProfile.taste_signals.slice(-2) || []),
      ...(existingVisual?.taste_signals || []),
    ])
  );
  if (overrides?.critiqueNotes?.trim()) {
    tasteSignals.push(overrides.critiqueNotes.trim());
  }

  const lockedPalette =
    overrides?.lockPaletteFromIndex !== undefined
      ? existingVisual?.logo_concepts?.[overrides.lockPaletteFromIndex]?.palette
      : undefined;
  const lockedName =
    overrides?.lockNameFromIndex !== undefined
      ? existingVisual?.logo_concepts?.[overrides.lockNameFromIndex]?.name
      : undefined;

  // Reuse existing concepts if simply locking a concept without requesting regeneration
  let concepts = existingVisual?.logo_concepts;
  if (
    !concepts ||
    concepts.length === 0 ||
    overrides?.regenerateConcepts ||
    overrides?.customAdVibePrompt ||
    overrides?.critiqueNotes
  ) {
    concepts = await generateLogoConcept.execute({
      context: {
        prompt: `Generate 3 distinct brand & advertising identity directions for ${idea?.raw || 'Brand'}`,
        style: 'adaptive',
        aspect_ratio: '1:1',
        brand_context: `${research?.whitespace || ''} | Consumer insight: ${research?.india_insight || ''} | Top domains: ${
          domains?.top5?.map(d => d.domain).join(', ') || 'brand.in'
        }`,
        idea_raw: idea?.raw,
        ad_vibe_hint: adVibeHint,
        taste_critique: tasteSignals.length > 0 ? tasteSignals.join(' | ') : undefined,
        locked_palette: lockedPalette,
        locked_name: lockedName,
      },
    });
  }

  const idx = overrides?.chosenConceptIndex ?? 0;
  const selected = concepts[idx] || concepts[0];

  const finalBrandName = overrides?.customBrandName?.trim() || selected.name;
  const finalPalette = overrides?.customPrimaryHex?.trim()
    ? [overrides.customPrimaryHex.trim(), selected.palette[1] || '#1C1A17', selected.palette[2] || '#FAF7F0']
    : selected.palette;

  if (overrides?.customBrandName || overrides?.customPrimaryHex) {
    selected.name = finalBrandName;
    selected.palette = finalPalette;
    selected.svg_mark = finalBrandName.toUpperCase();
  }

  const visualData: VisualMemory = {
    brand_name: finalBrandName,
    logo_concepts: concepts,
    chosen_concept: idx,
    palette: finalPalette,
    font_pairing: selected.font_pairing,
    mood: selected.mood,
    ad_vibe_direction: selected.ad_vibe_label || adVibeHint,
    taste_signals: tasteSignals.length > 0 ? tasteSignals : undefined,
  };

  const durationMs = Date.now() - start;
  mem0.updateUserProfile({
    liked_palettes: [finalPalette],
    liked_fonts: [selected.font_pairing],
    taste_signals: tasteSignals,
  });
  await writeMem0.execute({
    context: {
      namespace,
      key: 'visual',
      agent: '02_visual',
      keysRead: ['idea', 'research', 'domains', 'clarifications'],
      durationMs,
      value: visualData,
    },
  });

  return { visual: visualData, durationMs };
}

export interface CustomConceptInput {
  name: string;
  tagline?: string;
  mood?: string;
  symbolIdea?: string;
  palette: [string, string, string];
  fontPairing?: string;
  adHook?: string;
  packagingCaption?: string;
}

export async function createCustomVisualConcept(
  namespace: string,
  input: CustomConceptInput,
  useLiveApi = true
) {
  const start = Date.now();
  const existingVisual = (await readMem0.execute({
    context: { namespace, key: 'visual', agent: '02_visual' },
  })) as VisualMemory | undefined;

  const baseConcepts = (existingVisual?.logo_concepts || []).slice(0, 3);
  const name = input.name.trim() || existingVisual?.brand_name || 'FounderBrand';
  const initials = name
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2) || name.slice(0, 2).toUpperCase();

  let customSvg =
    '<circle cx="40" cy="40" r="26" fill="none" stroke="currentColor" stroke-width="2.5"/><polygon points="40,16 58,54 22,54" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2"/>';

  if (useLiveApi && input.symbolIdea?.trim()) {
    const { data } = await callGroqJSON<{ custom_svg_elements: string }>(
      `You are Nanobanana 2 SVG Emblem Artist. Draw a RICH, recognizable, multi-layered vector emblem inside viewBox="0 0 80 80" (coordinates 8..72) matching the founder's exact symbol description. Use 6 to 12 coordinated <path>, <circle>, <rect>, <polygon> elements combining filled silhouettes (fill="currentColor" fill-opacity="0.25" to "0.9") and crisp strokesâ€”never just 2 thin lines! Return JSON: { "custom_svg_elements": "..." }`,
      `Brand: "${name}"\nFounder Symbol Idea: "${input.symbolIdea}"`,
      { custom_svg_elements: customSvg },
      z.object({ custom_svg_elements: z.string().min(10) })
    );
    if (data?.custom_svg_elements) {
      customSvg = data.custom_svg_elements;
    }
  }

  let realImageUrl = 'https://assets.brander.dev/nanobanana/concept-custom.svg';
  if (useLiveApi) {
    const imgPrompt = `Clean, iconic, flat vector-style brand logo mark for "${name}". Visual symbol: ${input.symbolIdea || input.mood || 'modern emblem'}. Colors: ${input.palette[0]} primary, ${input.palette[1]} ink on ${input.palette[2]} solid background. Centered professional brand logo.`;
    const generatedUrl = await generateNanoBananaImage(imgPrompt, `${name}-custom`);
    if (generatedUrl) {
      realImageUrl = generatedUrl;
    }
  }

  const ratio = computeContrastRatio(input.palette[0], input.palette[2]);
  const customConcept: LogoConcept = {
    id: 3,
    name,
    tagline: (input.tagline || 'FOUNDER EDITION').trim().toUpperCase(),
    mood: input.mood?.trim() || 'Founder Custom',
    archetype_rationale: `Created directly by the founder${input.symbolIdea ? ` around "${input.symbolIdea}"` : ''}.`,
    mood_tags: ['Founder-Built', 'Custom Identity', 'Bespoke'],
    ad_vibe_label: input.mood?.trim() || 'Founder Custom Direction',
    sample_ad_hook: input.adHook?.trim() || `Built from scratch with ${name}: zero compromises, pure craft.`,
    packaging_caption: (input.packagingCaption || 'FOUNDER EDITION Â· AUTHENTIC CRAFT').trim().toUpperCase(),
    brand_voice_traits: ['Founder-Led', 'Authentic', 'Distinctive'],
    icon_motif: 'custom_svg',
    custom_svg_elements: customSvg,
    monogram_svg: `<rect x="12" y="12" width="56" height="56" rx="14" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.5"/><text x="40" y="48" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor">${initials}</text>`,
    pattern_svg: `<circle cx="20" cy="20" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="60" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/>`,
    packaging_mockup_prompt: `Custom founder-designed packaging for ${name} in ${input.palette.join(', ')} --ar 4:5`,
    contrast_audit: {
      primary_on_surface_ratio: ratio,
      wcag_aa_pass: ratio >= 3.0,
      note:
        ratio >= 3.0
          ? `Strong ${ratio}:1 contrast on surface backdrop.`
          : `Low ${ratio}:1 contrast â€” consider darker primary or ink for buttons.`,
    },
    nanobanana_prompt: `Founder-crafted brand emblem for ${name}: ${input.symbolIdea || input.mood || 'custom'} --ar 1:1`,
    image_url: realImageUrl,
    svg_mark: name.toUpperCase(),
    palette: input.palette,
    font_pairing: input.fontPairing || 'Fraunces Serif + Space Mono',
    rationale: `Founder-designed brand direction${input.symbolIdea ? ` featuring "${input.symbolIdea}"` : ''}.`,
  };

  const allConcepts = [...baseConcepts, customConcept];
  const chosenIdx = allConcepts.length - 1;

  const visualData: VisualMemory = {
    brand_name: name,
    logo_concepts: allConcepts,
    chosen_concept: chosenIdx,
    palette: input.palette,
    font_pairing: customConcept.font_pairing,
    mood: customConcept.mood,
    ad_vibe_direction: customConcept.ad_vibe_label,
    taste_signals: existingVisual?.taste_signals,
  };

  const durationMs = Date.now() - start;
  mem0.updateUserProfile({
    liked_palettes: [input.palette],
    liked_fonts: [customConcept.font_pairing],
  });

  await writeMem0.execute({
    context: {
      namespace,
      key: 'visual',
      agent: '02_visual',
      keysRead: ['visual'],
      durationMs,
      value: visualData,
    },
  });

  return { visual: visualData, durationMs };
}
