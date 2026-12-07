import { z } from 'zod';
import { Agent } from '../core.js';
import { callGroqJSON } from '../llm.js';
import { mem0 } from '../memory/mem0.js';
import { DynamicQuestionCard, DynamicQuestionCardSchema, StrategyWarning } from '../memory/schema.js';
import { askUser, delegateToAgent, readMem0, writeMem0 } from '../tools/mem0Tools.js';

export const orchestrator = new Agent({
  id: '00_orchestrator',
  name: 'Brander Orchestrator',
  instructions: `You are the brain of Brander. You receive a brand idea and coordinate 8 specialist agents. Always read from Mem0 before delegating. Always ask clarifying questions BEFORE starting expensive agents. Present a status update after each agent completes.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { delegateToAgent, readMem0, writeMem0, askUser },
});

function createAlgorithmicScopingQuestions(rawIdea: string): DynamicQuestionCard[] {
  return [
    {
      id: 'q1',
      title: '01. LAUNCH GEOGRAPHY & CHANNELS',
      used_by: 'Market Scout & City Planner',
      prompt: 'Which Indian cities and distribution channels should we launch in first?',
      options: [
        'Bengaluru â†’ Mumbai â†’ Delhi NCR â†’ Hyderabad (Express + D2C)',
        'Bengaluru & Mumbai Flagship Metros First',
        'Pan-India D2C E-commerce + WhatsApp Ordering',
      ],
      default_value: 'Bengaluru â†’ Mumbai â†’ Delhi NCR â†’ Hyderabad (Express + D2C)',
    },
    {
      id: 'q2',
      title: '02. PRICE POINT & HERO OFFER',
      used_by: 'Store & Catalog Builder',
      prompt: 'What price architecture and payment options fit your target buyers?',
      options: [
        'â‚¹299 to â‚¹499 Â· UPI + Cash on Delivery',
        'â‚¹599 to â‚¹999 Premium Pack Â· UPI & Cards Exclusive',
        'â‚¹199 Accessible Discovery Trial Pack',
      ],
      default_value: 'â‚¹299 to â‚¹499 Â· UPI + Cash on Delivery',
    },
    {
      id: 'q3',
      title: '03. ADVERTISING VIBE & VISUAL IDENTITY',
      used_by: 'Logo Artist & Ad Creative Director',
      prompt: 'What emotional aesthetic and advertising tone should your brand project?',
      options: [
        'Bold & High-Velocity Â· Category Challenger Energy',
        'Quiet Luxury & Architectural Â· Clean-Label Purity',
        'Warm Crafted & Social Â· Joyful & Approchable',
      ],
      default_value: 'Bold & High-Velocity Â· Category Challenger Energy',
    },
    {
      id: 'q4',
      title: '04. MARKETING HOOK & DAILY BUDGET',
      used_by: 'Reels, Ads & AI Search Ranker',
      prompt: 'What core angle should our initial ads attack, and at what daily ad spend?',
      options: [
        'â‚¹500/day â†’ Problem vs Solution Reels & AI Search SEO',
        'â‚¹1,200/day â†’ Micro-Creator Drops + Hyper-Local Pin-Code Ads',
        'â‚¹500/day â†’ Organic Reels + WhatsApp Early Access Community',
      ],
      default_value: 'â‚¹500/day â†’ Problem vs Solution Reels & AI Search SEO',
    },
  ];
}

export async function generateTailoredQuestions(
  namespace: string,
  rawIdea: string,
  useLiveApi = true
): Promise<{ category: string; candidates: string[]; questions: DynamicQuestionCard[] }> {
  const start = Date.now();
  const fallbackQuestions = createAlgorithmicScopingQuestions(rawIdea);
  const fallbackCategory = 'D2C Consumer Brand & E-commerce';
  const fallbackCandidates = ['BrandOne', 'BrandTwo', 'BrandThree'];

  let category = fallbackCategory;
  let candidates = fallbackCandidates;
  let questions = fallbackQuestions;

  if (useLiveApi) {
    const Schema = z.object({
      category: z.string(),
      candidates: z.array(z.string()).min(3),
      questions: z.array(DynamicQuestionCardSchema).length(4),
    });

    const { data } = await callGroqJSON(
      `You are Agent 00 (Orchestrator) of Brander.
Given ANY founder's product or brand thesis, analyze its specific industry, and generate 4 hyper-tailored scoping questions specifically for this product (especially Q3 which asks about the Advertising Vibe, Visual Palette Mood & Creative Hook angle they want!).
Return JSON matching:
{
  "category": "Specific industry category label",
  "candidates": ["DistinctName1", "DistinctName2", "DistinctName3"],
  "questions": [
    {
      "id": "q1",
      "title": "01. LAUNCH GEOGRAPHY & CHANNELS",
      "used_by": "Market Scout & City Planner",
      "prompt": "Specific question about Indian cities & distribution channels for this product?",
      "options": ["Option 1", "Option 2", "Option 3"],
      "default_value": "Option 1"
    },
    {
      "id": "q2",
      "title": "02. PRICING & HERO OFFER",
      "used_by": "Store & Catalog Builder",
      "prompt": "Specific question about pricing in â‚¹ INR & hero offer setup for this product?",
      "options": ["Option 1", "Option 2", "Option 3"],
      "default_value": "Option 1"
    },
    {
      "id": "q3",
      "title": "03. ADVERTISING VIBE & VISUAL IDENTITY",
      "used_by": "Logo Artist & Ad Creative Director",
      "prompt": "Specific question about the emotional advertising vibe, color mood, and personality?",
      "options": ["Specific Vibe 1 (with color/mood hint)", "Specific Vibe 2 (with color/mood hint)", "Specific Vibe 3 (with color/mood hint)"],
      "default_value": "Specific Vibe 1 (with color/mood hint)"
    },
    {
      "id": "q4",
      "title": "04. MARKETING HOOK & DAILY BUDGET",
      "used_by": "Reels, Ads & AI Search Ranker",
      "prompt": "Specific question about the #1 marketing hook angle and daily â‚¹ budget?",
      "options": ["Option 1", "Option 2", "Option 3"],
      "default_value": "Option 1"
    }
  ]
}`,
      `Founder Thesis: "${rawIdea}"`,
      { category: fallbackCategory, candidates: fallbackCandidates, questions: fallbackQuestions },
      Schema
    );

    category = data.category;
    candidates = data.candidates;
    questions = data.questions;
  }

  await writeMem0.execute({
    context: {
      namespace,
      key: 'idea',
      agent: '00_orchestrator',
      keysRead: [],
      durationMs: Date.now() - start,
      value: {
        raw: rawIdea,
        brand_name_candidates: candidates,
        category,
        dynamic_questions: questions,
      },
    },
  });

  return { category, candidates, questions };
}

function inferFounderProfile(
  rawIdea: string,
  clarifications: {
    target_cities: string;
    price_and_payment: string;
    visual_style_and_naming: string;
    ad_budget_and_geo_lang: string;
  }
) {
  const budgetLower = clarifications.ad_budget_and_geo_lang.toLowerCase();
  const isAggressive = /1,?200|1,?500|2,?000|3,?000|5,?000/i.test(budgetLower);
  const isOrganicFirst = /organic|whatsapp|bootstrapped|solo/i.test(budgetLower + ' ' + rawIdea.toLowerCase());

  return {
    stage: (isAggressive ? 'small_team' : 'solo_bootstrapped') as 'solo_bootstrapped' | 'small_team' | 'funded_growth',
    budget_tier: (isAggressive ? 'moderate' : 'lean') as 'lean' | 'moderate' | 'aggressive',
    ops_capacity: isOrganicFirst
      ? 'Lean solo ops â€” prioritize low-touch WhatsApp automation & 1-2 metro hubs'
      : 'Growth-ready â€” can run paid creative tests + multi-city 3PL dispatch',
    tone_preference: clarifications.visual_style_and_naming,
  };
}

export function validateStrategyCoherence(
  rawIdea: string,
  clarifications: {
    target_cities: string;
    price_and_payment: string;
    visual_style_and_naming: string;
    ad_budget_and_geo_lang: string;
  }
): StrategyWarning[] {
  const warnings: StrategyWarning[] = [];
  const ideaLower = rawIdea.toLowerCase();
  const citiesLower = clarifications.target_cities.toLowerCase();
  const priceLower = clarifications.price_and_payment.toLowerCase();
  const vibeLower = clarifications.visual_style_and_naming.toLowerCase();
  const budgetLower = clarifications.ad_budget_and_geo_lang.toLowerCase();

  const priceMatches = priceLower.match(/â‚¹?\s*(\d[\d,]*)/g) || [];
  const numericPrices = priceMatches
    .map(p => parseInt(p.replace(/[^0-9]/g, ''), 10))
    .filter(n => !Number.isNaN(n) && n > 0);
  const maxPrice = numericPrices.length > 0 ? Math.max(...numericPrices) : 499;

  const isLuxuryVibe = /luxury|editorial|artisanal|bespoke|quiet luxury|premium/i.test(vibeLower);
  if (isLuxuryVibe && maxPrice <= 299) {
    warnings.push({
      id: 'warn-luxury-low-price',
      severity: 'high',
      conflict: `Visual vibe targets "${clarifications.visual_style_and_naming}" while price is capped around â‚¹${maxPrice}.`,
      recommendation: 'Bundle into a â‚¹599+ starter kit to protect luxury perception & ad margins, or pivot tone to accessible-mass.',
    });
  }

  const isLocalOrPerishable = /10\s*min|fresh|perishable|bakery|cold|ice|zepto|blinkit/i.test(ideaLower);
  if (isLocalOrPerishable && /pan-india|pan india|all india/i.test(citiesLower)) {
    warnings.push({
      id: 'warn-perishable-pan-india',
      severity: 'high',
      conflict: 'Product requires rapid/local fulfillment, but "Pan-India" shipping was selected for Day 1.',
      recommendation: 'Restrict Day-1 launch to 1â€“2 dense metro clusters before expanding nationwide.',
    });
  }

  const codRequested = /cod|cash/i.test(priceLower) || !/prepaid|upi only/i.test(priceLower);
  if (maxPrice >= 999 && codRequested) {
    warnings.push({
      id: 'warn-high-aov-cod',
      severity: 'medium',
      conflict: `High ticket price (â‚¹${maxPrice}) with Cash on Delivery enabled exposes you to 20â€“30% RTO risk.`,
      recommendation: 'Offer a â‚¹100 UPI prepaid discount or automated WhatsApp OTP verification on COD orders.',
    });
  }

  const highSpend = /1,?200|1,?500|2,?000|3,?000|5,?000/i.test(budgetLower);
  if (highSpend && maxPrice <= 299) {
    warnings.push({
      id: 'warn-paid-ads-low-aov',
      severity: 'medium',
      conflict: `Scaling paid ads on a â‚¹${maxPrice} single unit rarely clears Indian Meta CAC (â‚¹180â€“â‚¹300).`,
      recommendation: 'Default Shopify hero offer to a 3-pack bundle (â‚¹599+) or prioritize Blinkit/Zepto discovery.',
    });
  }

  return warnings;
}

export async function runOrchestratorIntake(
  namespace: string,
  rawIdea: string,
  clarifications?: {
    target_cities: string;
    price_and_payment: string;
    visual_style_and_naming: string;
    ad_budget_and_geo_lang: string;
  },
  useLiveApi = true
) {
  const existing = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '00_orchestrator' },
  })) as { raw: string; brand_name_candidates: string[]; category: string; dynamic_questions?: DynamicQuestionCard[] } | undefined;

  let category = existing?.category || 'D2C Consumer Brand';
  let candidates = existing?.brand_name_candidates || ['BrandOne', 'BrandTwo', 'BrandThree'];

  if (!existing || existing.raw !== rawIdea) {
    const generated = await generateTailoredQuestions(namespace, rawIdea, useLiveApi);
    category = generated.category;
    candidates = generated.candidates;
  }

  let strategyWarnings: StrategyWarning[] = [];

  if (clarifications) {
    strategyWarnings = validateStrategyCoherence(rawIdea, clarifications);
    const founderProfile = inferFounderProfile(rawIdea, clarifications);
    mem0.updateUserProfile({
      past_categories: [category],
      taste_signals: [clarifications.visual_style_and_naming],
    });
    await writeMem0.execute({
      context: {
        namespace,
        key: 'clarifications',
        agent: '00_orchestrator',
        keysRead: ['idea'],
        durationMs: 12,
        value: {
          ...clarifications,
          sku_count: 3,
          cod_enabled:
            clarifications.price_and_payment.toLowerCase().includes('cod') ||
            clarifications.price_and_payment.toLowerCase().includes('cash') ||
            !clarifications.price_and_payment.toLowerCase().includes('prepaid'),
          quick_commerce_priority: true,
          strategy_warnings: strategyWarnings,
          founder_profile: founderProfile,
        },
      },
    });
  }

  return { category, candidates, strategyWarnings };
}
