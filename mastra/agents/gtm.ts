import { Agent } from '../core.js';
import { callGroqJSON } from '../llm.js';
import {
  BrandResearchReport,
  Clarifications,
  DomainsMemory,
  IndiaGTMPlan,
  IndiaGTMPlanSchema,
  VisualMemory,
} from '../memory/schema.js';
import { readMem0, writeMem0 } from '../tools/mem0Tools.js';

export const gtmAgent = new Agent({
  id: '04_gtm',
  name: 'India GTM Agent',
  instructions: `Reads research + domain + visual from Mem0. Creates an India-specific GTM plan: city priority order, WhatsApp broadcast strategy, Instagram Reel content calendar (10 ideas), influencer tier (nano/micro for India), and channel budget split.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { readMem0, writeMem0 },
});

export async function executeGTMAgent(namespace: string, useLiveApi = true) {
  const start = Date.now();
  const idea = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '04_gtm' },
  })) as { raw: string } | undefined;

  const research = (await readMem0.execute({
    context: { namespace, key: 'research', agent: '04_gtm' },
  })) as BrandResearchReport | undefined;

  const visual = (await readMem0.execute({
    context: { namespace, key: 'visual', agent: '04_gtm' },
  })) as VisualMemory | undefined;

  const domains = (await readMem0.execute({
    context: { namespace, key: 'domains', agent: '04_gtm' },
  })) as DomainsMemory | undefined;

  const clarifications = (await readMem0.execute({
    context: { namespace, key: 'clarifications', agent: '04_gtm' },
  })) as Clarifications | undefined;

  const brandName = visual?.brand_name || 'Brand';
  const domain = domains?.recommended || 'brand.in';
  const selectedConcept = visual?.logo_concepts?.[visual.chosen_concept || 0];
  const adVibe = visual?.ad_vibe_direction || selectedConcept?.ad_vibe_label || 'High-Impact Consumer Launch';

  const scoredCities =
    research?.city_scores
      ?.filter(c => !c.avoid_initially)
      .sort((a, b) => b.propensity_score - a.propensity_score)
      .map(c => c.city) || [];

  const rawCities = clarifications?.target_cities?.trim();
  const parsedCities = rawCities
    ? rawCities
        .replace(/\(.*?\)/g, '')
        .split(/â†’|,|and|\//i)
        .map(s => s.replace(/Zomato|Swiggy|Cloud Kitchens|High-Street|D2C|Â·/gi, '').trim())
        .filter(s => s.length >= 2 && s.length <= 24)
    : [];

  // Use product-scored cities when available unless user entered non-default custom cities
  const isDefaultMetros =
    parsedCities.length >= 3 &&
    parsedCities[0] === 'Bengaluru' &&
    parsedCities[1] === 'Mumbai' &&
    parsedCities[2] === 'Delhi NCR';

  const launch_cities =
    scoredCities.length > 0 && (!rawCities || isDefaultMetros)
      ? scoredCities
      : parsedCities.length > 0
      ? parsedCities
      : ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad'];

  const cityStrategyRationale = research?.city_scores?.length
    ? research.city_scores
        .slice(0, 3)
        .map(c => `${c.city} (${c.propensity_score}/100): ${c.why_buyers_convert}`)
        .join(' | ')
    : `Prioritizing ${launch_cities.slice(0, 2).join(' & ')} for initial D2C density and low RTO.`;

  const citiesToAvoid = research?.cities_to_avoid?.map(c => `${c.city} â€” ${c.reason}`) || [];
  const hasTier2 = launch_cities.some(c => /jaipur|surat|kochi|pune|indore|lucknow|chandigarh/i.test(c));

  const seasonalityHooks = [
    `Monsoon & Festive Gifting Spike: Bundle ${brandName} for Diwali/Festive hampers in ${launch_cities[0] || 'top metros'}.`,
    `Payday Weekend Drops (1stâ€“5th of month): Push 3-pack value offers via WhatsApp & Reels.`,
  ];
  const languageMix = hasTier2
    ? '60% Hinglish / Conversational + 40% Clean English (matched to Tier-1/Tier-2 audience)'
    : '75% Clean English + 25% Relatable Hinglish Reel Hooks';

  const shotList = [
    `Shot 01 (Hero Flat-Lay): Place ${brandName} on textured stone/linen in morning window light â€” 4:5 vertical.`,
    `Shot 02 (3-Sec Macro Hook): Close-up texture/pour/unboxing in natural light for Reel Hook #1.`,
    `Shot 03 (Scale & Hand-Feel): Hold product in hand next to everyday object so buyers judge exact size.`,
    `Shot 04 (Proof & Label): Crisp close-up of ingredients/materials & "${selectedConcept?.packaging_caption || 'QUALITY TESTED'}" stamp.`,
    `Shot 05 (Unboxing POV): Overhead 5-second clip opening the ${brandName} box on a desk.`,
  ];

  const dmQuickReplies = [
    {
      question: 'Is Cash on Delivery (COD) available?',
      reply: `Yes! COD is available in ${launch_cities.slice(0, 3).join(', ')}. Or pay via UPI on ${domain} for â‚¹50 instant off + priority dispatch!`,
    },
    {
      question: 'How fast will my order arrive?',
      reply: `Orders dispatch within 24 hours and arrive in 1â€“3 days across ${launch_cities.slice(0, 2).join(' & ')}.`,
    },
    {
      question: 'Is it safe / authentic?',
      reply: `100% â€” every batch of ${brandName} is quality-checked and backed by our hassle-free replacement guarantee.`,
    },
    {
      question: 'What is your return/refund policy?',
      reply: `Damaged or wrong item? Send a quick photo here within 48 hours and we'll ship a free replacement or refund immediately.`,
    },
  ];

  const retentionFlows = [
    {
      trigger: 'Abandoned Cart (30 mins)',
      message: `Hey! Left your ${brandName} order behind? Complete with 1-tap UPI on ${domain} for â‚¹50 off + priority dispatch.`,
    },
    {
      trigger: 'Order Dispatched',
      message: `Your ${brandName} package is on the way! Track live here and reply anytime if you need help.`,
    },
    {
      trigger: 'Post-Delivery Review (Day 4)',
      message: `Hope you're loving ${brandName}! Reply with a quick 1-line review or photo to unlock 15% off your next refill.`,
    },
    {
      trigger: 'Refill / Reorder Nudge (Day 28)',
      message: `Running low? Tap to reorder your ${brandName} favorite in 10 seconds with VIP early-supporter pricing.`,
    },
  ];

  const fallbackPlan: IndiaGTMPlan = {
    launch_cities,
    city_strategy_rationale: cityStrategyRationale,
    cities_to_avoid: citiesToAvoid,
    seasonality_hooks: seasonalityHooks,
    language_mix: languageMix,
    shot_list: shotList,
    dm_quick_replies: dmQuickReplies,
    retention_flows: retentionFlows,
    channels: {
      instagram: 'Organic Reels + Micro-Creator Unboxings',
      whatsapp: 'Automated VIP Dispatch & 1-Tap Reorder Hub',
      google: 'High-Intent Search & Local Pin-Code Discovery',
    },
    reel_ideas: [
      `Hook 01: "${selectedConcept?.sample_ad_hook || `Why we built ${brandName}`}"`,
      `Hook 02: "Side-by-side benchmark: Legacy options vs ${brandName}."`,
      `Hook 03: "Blind reaction test with first-time customers in ${launch_cities[0]}."`,
      `Hook 04: "Behind the scenes: The craftsmanship and ingredient/material truth of ${brandName}."`,
      `Hook 05: "Unboxing the ${brandName} signature package: What arrives at your doorstep."`,
      `Hook 06: "3 signs you should upgrade to ${brandName} this month."`,
      `Hook 07: "Founder story: Why traditional brands cut corners and why ${brandName} won't."`,
      `Hook 08: "Customer spotlight: Real feedback from our first 100 orders."`,
      `Hook 09: "Packaging breakdown: Clean, sustainable, and crafted for perfection."`,
      `Hook 10: "Exclusive launch offer for ${launch_cities.slice(0, 2).join(' & ')} customers."`,
    ],
    whatsapp_broadcast_flow: [
      `Broadcast 01: "ðŸ‘‹ Welcome to ${brandName}! Your launch access is live on ${domain}."`,
      `Broadcast 02: "ðŸ“¦ Order update: Your package has been prepared with zero shortcuts."`,
      `Broadcast 03: "ðŸ’¬ 48-Hour check-in: How was your first experience with ${brandName}?"`,
      `Broadcast 04: "ðŸŽ VIP perk: Claim your early-supporter refill/reorder pass."`,
    ],
    influencer_brief: `Partner with 25 nano/micro creators (5k-40k followers) in ${launch_cities[0]} and ${launch_cities[1]}. Focus on authentic usage, raw honesty, and pointing viewers to ${domain}.`,
    week1_checklist: [
      `Launch announcement across all brand social handles in chosen palette (${visual?.palette[0] || '#111110'})`,
      `Activate WhatsApp Business API automated greeting and catalog flow`,
      `Deploy initial 5 Instagram Reels matching "${adVibe}"`,
      `Dispatch creator sample kits across ${launch_cities[0]} and ${launch_cities[1]}`,
      `Monitor initial organic conversions and customer reviews on ${domain}`,
    ],
  };

  let gtmPlan = fallbackPlan;

  if (useLiveApi) {
    const { data } = await callGroqJSON<IndiaGTMPlan>(
      `You are Agent 04 (India Go-To-Market Specialist) in Brander.
Synthesize an India-tailored GTM plan, exactly 10 high-converting shoot-ready Instagram Reel hooks, a 4-step WhatsApp broadcast sequence, and an influencer brief specifically for this product and its advertising vibe.`,
      `Product: "${idea?.raw || brandName}"
Brand Name: "${brandName}"
Domain: "${domain}"
Advertising Vibe: "${adVibe}"
Recommended Launch Cities (by propensity): ${launch_cities.join(', ')}
City Propensity Rationale: ${cityStrategyRationale}
Channel Verdict: ${research?.channel_verdict?.primary_channel || 'D2C_SHOPIFY'} (${research?.channel_verdict?.recommended_split || 'D2C First'})
Market Whitespace: ${research?.whitespace || 'Unmet customer demand'}`,
      fallbackPlan,
      IndiaGTMPlanSchema
    );
    gtmPlan = {
      ...data,
      city_strategy_rationale: data.city_strategy_rationale || cityStrategyRationale,
      cities_to_avoid: data.cities_to_avoid?.length ? data.cities_to_avoid : citiesToAvoid,
      seasonality_hooks: data.seasonality_hooks?.length ? data.seasonality_hooks : seasonalityHooks,
      language_mix: data.language_mix || languageMix,
      shot_list: data.shot_list?.length ? data.shot_list : shotList,
      dm_quick_replies: data.dm_quick_replies?.length ? data.dm_quick_replies : dmQuickReplies,
      retention_flows: data.retention_flows?.length ? data.retention_flows : retentionFlows,
    };
  }

  const durationMs = Date.now() - start;
  await writeMem0.execute({
    context: {
      namespace,
      key: 'gtm',
      agent: '04_gtm',
      keysRead: ['research', 'visual', 'domains', 'clarifications'],
      durationMs,
      value: gtmPlan,
    },
  });

  return { gtm: gtmPlan, durationMs };
}
