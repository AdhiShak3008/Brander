import { Agent } from '../core.js';
import { callGroqJSON } from '../llm.js';
import {
  AdsStrategy,
  AdsStrategySchema,
  BrandResearchReport,
  DomainsMemory,
  IndiaGTMPlan,
  VisualMemory,
} from '../memory/schema.js';
import { readMem0, writeMem0 } from '../tools/mem0Tools.js';

export const adsAgent = new Agent({
  id: '06_ads',
  name: 'Performance Ads Agent',
  instructions: `Reads research, GTM, and visual from Mem0. Produces 3 Meta ad creative briefs (hooks, body, CTA), 2 Google Search campaign structures with keywords and match types, audience targeting spec for India, and a 30-day budget pacing plan starting at â‚¹500/day.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { readMem0, writeMem0 },
});

export async function executeAdsAgent(namespace: string, useLiveApi = true) {
  const start = Date.now();
  const idea = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '06_ads' },
  })) as { raw: string } | undefined;

  const research = (await readMem0.execute({
    context: { namespace, key: 'research', agent: '06_ads' },
  })) as BrandResearchReport;

  const gtm = (await readMem0.execute({
    context: { namespace, key: 'gtm', agent: '06_ads' },
  })) as IndiaGTMPlan;

  const visual = (await readMem0.execute({
    context: { namespace, key: 'visual', agent: '06_ads' },
  })) as VisualMemory;

  const domains = (await readMem0.execute({
    context: { namespace, key: 'domains', agent: '06_ads' },
  })) as DomainsMemory | undefined;

  const brandName = visual.brand_name;
  const primaryHex = visual.palette[0] || '#111110';
  const domain = domains?.recommended || 'brand.in';
  const cities = gtm.launch_cities;
  const kwPrimary = research.keywords.primary;
  const selectedConcept = visual.logo_concepts[visual.chosen_concept || 0];
  const adVibe = visual.ad_vibe_direction || selectedConcept?.ad_vibe_label || 'Direct To Consumer';

  const channelVerdict = research.channel_verdict;
  const channelStrategyNote = channelVerdict
    ? `${channelVerdict.primary_channel} (${channelVerdict.recommended_split}) â€” ${channelVerdict.reasoning}`
    : 'D2C_SHOPIFY â€” Direct conversion funnels on Meta Reels + High-Intent Google Search.';

  const fallbackStrategy: AdsStrategy = {
    channel_strategy_note: channelStrategyNote,
    meta_ads: [
      {
        id: 'meta-ad-01',
        format: 'Reel',
        hook: selectedConcept?.sample_ad_hook || `Discover ${brandName} â€” crafted for discerning customers.`,
        body: `Meet ${brandName} (${domain}). Engineered with uncompromised quality, delivered straight to your door across ${cities.slice(0, 2).join(' & ')}.`,
        cta: `Explore on ${domain}`,
        visual_direction: `High-definition product spotlight with ${primaryHex} background and "${selectedConcept?.packaging_caption || 'Signature Edition'}" packaging callout.`,
        audience: {
          age_range: '21â€“42',
          cities,
          interests: ['Online Shopping', 'D2C Brands India', 'Premium Quality Goods', 'UPI Payments'],
        },
        budget_day_inr: 500,
      },
      {
        id: 'meta-ad-02',
        format: 'Carousel',
        hook: `Why settle for ordinary when you can get ${brandName}?`,
        body: `We examined everything customers were frustrated with in legacy brands and rebuilt it the right way. Order today with UPI and Cash on Delivery.`,
        cta: `Order Now`,
        visual_direction: `Split screen highlighting product authenticity and transparent details in ${brandName}'s signature aesthetic.`,
        audience: {
          age_range: '21â€“40',
          cities,
          interests: ['Sustainable Living', 'Modern Lifestyle', 'Quick Commerce'],
        },
        budget_day_inr: 500,
      },
      {
        id: 'meta-ad-03',
        format: 'Static',
        hook: `The new standard in ${kwPrimary[0] || 'everyday essentials'}.`,
        body: `Join thousands of customers in ${cities[0] || 'India'} who made the switch to ${brandName}. Free express delivery available.`,
        cta: `Claim Launch Offer`,
        visual_direction: `Customer unboxing testimonial and product demonstration highlighting craftsmanship.`,
        audience: {
          age_range: '22â€“45',
          cities,
          interests: ['Lifestyle Upgrades', 'Convenience', 'Curated Brands'],
        },
        budget_day_inr: 500,
      },
    ],
    google_campaigns: [
      {
        campaign_name: `[Search] ${brandName} - Brand Exact`,
        campaign_type: 'SEARCH',
        daily_budget_inr: 400,
        keywords: [
          { term: `[${brandName.toLowerCase()}]`, match_type: 'EXACT', est_cpc_inr: 'â‚¹8â€“â‚¹14' },
          { term: `"${brandName.toLowerCase()} online"`, match_type: 'PHRASE', est_cpc_inr: 'â‚¹12â€“â‚¹22' },
        ],
        ad_headline: `${brandName} Official Store Â· Order Direct`,
      },
      {
        campaign_name: `[Search] ${kwPrimary[0] || 'Product'} High Intent`,
        campaign_type: 'SEARCH',
        daily_budget_inr: 600,
        keywords: [
          { term: `[buy ${kwPrimary[0] || 'product'}]`, match_type: 'EXACT', est_cpc_inr: 'â‚¹18â€“â‚¹35' },
          { term: `"${kwPrimary[0] || 'product'} online India"`, match_type: 'PHRASE', est_cpc_inr: 'â‚¹15â€“â‚¹28' },
        ],
        ad_headline: `Authentic ${brandName} Â· Direct To Consumer`,
      },
    ],
    pacing_30_day_plan: [
      {
        phase: 'Phase 1: Creative & Hook Testing',
        days: 'Days 1â€“7',
        daily_budget_inr: 500,
        total_phase_spend_inr: 3500,
        objective: 'Test 3 Meta creative hooks and lock lowest CAC audiences',
        kpi_target: 'CTR > 2.1% Â· CPC < â‚¹14',
      },
      {
        phase: 'Phase 2: Scale Winning Creative & Activate Search',
        days: 'Days 8â€“21',
        daily_budget_inr: 1200,
        total_phase_spend_inr: 16800,
        objective: 'Scale winning Reel hook and activate Google Brand Search',
        kpi_target: 'ROAS > 2.8x Â· Blended CPA < â‚¹220',
      },
      {
        phase: 'Phase 3: Retargeting & City Push',
        days: 'Days 22â€“30',
        daily_budget_inr: 2000,
        total_phase_spend_inr: 18000,
        objective: 'Dynamic product ads + WhatsApp VIP re-engagement',
        kpi_target: 'ROAS > 3.4x Â· Repeat Rate > 18%',
      },
    ],
  };

  let adsStrategy = fallbackStrategy;

  if (useLiveApi) {
    const { data } = await callGroqJSON<AdsStrategy>(
      `You are Agent 06 (Performance Marketing Specialist) in Brander.
Generate 3 high-converting Meta Ad briefs (hook, body, CTA, visual direction), 2 Google Search campaign ad groups, Indian geographic targeting spec, and a 30-day budget pacing plan starting at â‚¹500/day tailored to this exact brand and product.`,
      `Brand: ${brandName} (${domain})
Idea: "${idea?.raw || brandName}"
Primary Keywords: ${kwPrimary.join(', ')}
Advertising Vibe: "${adVibe}"
Channel Verdict: ${channelStrategyNote}
Launch Cities: ${cities.join(', ')}
Competitors: ${research.competitors.map(c => c.name).join(', ')}`,
      fallbackStrategy,
      AdsStrategySchema
    );
    adsStrategy = {
      ...data,
      channel_strategy_note: data.channel_strategy_note || channelStrategyNote,
    };
  }

  const durationMs = Date.now() - start;
  await writeMem0.execute({
    context: {
      namespace,
      key: 'ads',
      agent: '06_ads',
      keysRead: ['research', 'visual', 'gtm', 'domains'],
      durationMs,
      value: adsStrategy,
    },
  });

  return { ads: adsStrategy, durationMs };
}
