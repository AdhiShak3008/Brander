import { z } from 'zod';

export const CompetitorSchema = z.object({
  name: z.string(),
  price_range_inr: z.string(),
  delivery_sla: z.string(),
  strengths: z.string(),
  vulnerability: z.string(),
  top_customer_complaints: z.array(z.string()).optional(),
  url: z.string().optional(),
});

export const CityScoreSchema = z.object({
  city: z.string(),
  propensity_score: z.number(),
  why_buyers_convert: z.string(),
  logistics_note: z.string(),
  avoid_initially: z.boolean(),
});

export const ChannelVerdictSchema = z.object({
  primary_channel: z.enum(['D2C_SHOPIFY', 'QUICK_COMMERCE', 'MARKETPLACE_FIRST', 'OMNICHANNEL']),
  recommended_split: z.string(),
  reasoning: z.string(),
});

export const BrandResearchReportSchema = z.object({
  competitors: z.array(CompetitorSchema),
  market_size_inr: z.string(),
  whitespace: z.string(),
  keywords: z.object({
    primary: z.array(z.string()),
    secondary: z.array(z.string()),
  }),
  india_insight: z.string(),
  city_scores: z.array(CityScoreSchema).optional(),
  cities_to_avoid: z
    .array(
      z.object({
        city: z.string(),
        reason: z.string(),
      })
    )
    .optional(),
  channel_verdict: ChannelVerdictSchema.optional(),
  positioning_wedge: z.string().optional(),
  confidence_level: z.enum(['high', 'medium', 'assumption']).optional(),
  rationale_trace: z.string().optional(),
  compliance_profile: z
    .object({
      trademark_class: z.string(),
      hsn_code_hint: z.string(),
      mandatory_registrations: z.array(z.string()),
    })
    .optional(),
});

export const ContrastAuditSchema = z.object({
  primary_on_surface_ratio: z.number(),
  wcag_aa_pass: z.boolean(),
  note: z.string(),
});

export const LogoConceptSchema = z.object({
  id: z.number(),
  name: z.string(),
  tagline: z.string(),
  mood: z.string(),
  archetype_rationale: z.string().optional(),
  mood_tags: z.array(z.string()).optional(),
  ad_vibe_label: z.string().optional(),
  sample_ad_hook: z.string().optional(),
  packaging_caption: z.string().optional(),
  brand_voice_traits: z.array(z.string()).optional(),
  icon_motif: z.string().optional(),
  custom_svg_elements: z.string().optional(),
  monogram_svg: z.string().optional(),
  pattern_svg: z.string().optional(),
  packaging_mockup_prompt: z.string().optional(),
  contrast_audit: ContrastAuditSchema.optional(),
  nanobanana_prompt: z.string(),
  image_url: z.string(),
  svg_mark: z.string(),
  palette: z.array(z.string()),
  font_pairing: z.string(),
  rationale: z.string(),
});

export const VisualMemorySchema = z.object({
  brand_name: z.string(),
  logo_concepts: z.array(LogoConceptSchema),
  chosen_concept: z.number(),
  palette: z.array(z.string()),
  font_pairing: z.string(),
  mood: z.string(),
  ad_vibe_direction: z.string().optional(),
  taste_signals: z.array(z.string()).optional(),
});

export const DomainResultSchema = z.object({
  domain: z.string(),
  available: z.boolean(),
  price_inr_yr: z.number(),
  memorability_score: z.number(),
  tld: z.string(),
  reasoning: z.string(),
  phonetic_score: z.number().optional(),
  vernacular_safety: z.string().optional(),
  handle_hint: z.string().optional(),
});

export const DomainsMemorySchema = z.object({
  recommended: z.string(),
  top5: z.array(DomainResultSchema),
  all_checked_count: z.number(),
});

export const IndiaGTMPlanSchema = z.object({
  launch_cities: z.array(z.string()),
  city_strategy_rationale: z.string().optional(),
  cities_to_avoid: z.array(z.string()).optional(),
  seasonality_hooks: z.array(z.string()).optional(),
  language_mix: z.string().optional(),
  shot_list: z.array(z.string()).optional(),
  dm_quick_replies: z
    .array(
      z.object({
        question: z.string(),
        reply: z.string(),
      })
    )
    .optional(),
  retention_flows: z
    .array(
      z.object({
        trigger: z.string(),
        message: z.string(),
      })
    )
    .optional(),
  channels: z.object({
    instagram: z.string(),
    whatsapp: z.string(),
    google: z.string(),
  }),
  reel_ideas: z.array(z.string()),
  whatsapp_broadcast_flow: z.array(z.string()),
  influencer_brief: z.string(),
  week1_checklist: z.array(z.string()),
});

export const ShopifyProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  handle: z.string(),
  price_inr: z.number(),
  compare_at_price_inr: z.number(),
  sku: z.string(),
  description_html: z.string(),
  seo_keywords_used: z.array(z.string()),
  tags: z.array(z.string()),
  badge: z.string(),
});

export const ShopifyPackageSchema = z.object({
  theme_settings: z.record(z.any()),
  products: z.array(ShopifyProductSchema),
  homepage_sections: z.record(z.any()),
  collections: z.array(
    z.object({
      handle: z.string(),
      title: z.string(),
      description: z.string(),
      product_handles: z.array(z.string()),
    })
  ),
  compounding_proof: z.object({
    inherited_palette: z.array(z.string()),
    inherited_brand_name: z.string(),
    inherited_keywords: z.array(z.string()),
  }),
  unit_economics: z
    .object({
      hero_price_inr: z.number(),
      est_shipping_rto_inr: z.number(),
      est_gross_margin_pct: z.number(),
      recommended_bundle_aov_inr: z.number(),
      verdict: z.string(),
    })
    .optional(),
  buyer_objections: z
    .array(
      z.object({
        objection: z.string(),
        proof_answer: z.string(),
      })
    )
    .optional(),
});

export const AdsStrategySchema = z.object({
  meta_ads: z.array(
    z.object({
      id: z.string(),
      format: z.enum(['Reel', 'Carousel', 'Static']),
      hook: z.string(),
      body: z.string(),
      cta: z.string(),
      visual_direction: z.string(),
      audience: z.object({
        age_range: z.string(),
        cities: z.array(z.string()),
        interests: z.array(z.string()),
      }),
      budget_day_inr: z.number(),
    })
  ),
  google_campaigns: z.array(
    z.object({
      campaign_name: z.string(),
      campaign_type: z.string(),
      daily_budget_inr: z.number(),
      keywords: z.array(
        z.object({
          term: z.string(),
          match_type: z.enum(['EXACT', 'PHRASE', 'BROAD']),
          est_cpc_inr: z.string(),
        })
      ),
      ad_headline: z.string(),
    })
  ),
  pacing_30_day_plan: z.array(
    z.object({
      phase: z.string(),
      days: z.string(),
      daily_budget_inr: z.number(),
      total_phase_spend_inr: z.number(),
      objective: z.string(),
      kpi_target: z.string(),
    })
  ),
  channel_strategy_note: z.string().optional(),
});

export const SEOGEOPlanSchema = z.object({
  seo_plan: z.object({
    keyword_clusters: z.array(
      z.object({
        cluster_name: z.string(),
        intent: z.string(),
        terms: z.array(z.string()),
      })
    ),
    hindi_vernacular_queries: z.array(z.string()),
    on_page_pdp_schema: z.string(),
  }),
  geo_faqs: z.array(
    z.object({
      id: z.string(),
      target_ai_query: z.string(),
      target_engines: z.array(z.string()),
      question: z.string(),
      answer_citation_block: z.string(),
      json_ld_schema: z.record(z.any()),
    })
  ),
  content_calendar: z.array(
    z.object({
      week: z.number(),
      title: z.string(),
      format: z.string(),
      target_keyword: z.string(),
    })
  ),
});

export const DynamicQuestionCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  used_by: z.string(),
  prompt: z.string(),
  options: z.array(z.string()),
  default_value: z.string(),
});

export const StrategyWarningSchema = z.object({
  id: z.string(),
  severity: z.enum(['high', 'medium']),
  conflict: z.string(),
  recommendation: z.string(),
});

export const FounderProfileSchema = z.object({
  stage: z.enum(['solo_bootstrapped', 'small_team', 'funded_growth']),
  budget_tier: z.enum(['lean', 'moderate', 'aggressive']),
  ops_capacity: z.string(),
  tone_preference: z.string(),
});

export const ClarificationsSchema = z.object({
  target_cities: z.string(),
  price_and_payment: z.string(),
  visual_style_and_naming: z.string(),
  ad_budget_and_geo_lang: z.string(),
  sku_count: z.number().default(3),
  cod_enabled: z.boolean().default(true),
  quick_commerce_priority: z.boolean().default(true),
  strategy_warnings: z.array(StrategyWarningSchema).optional(),
  founder_profile: FounderProfileSchema.optional(),
});

export const AuditLogEntrySchema = z.object({
  agent: z.string(),
  action: z.string(),
  timestamp: z.string(),
  keys_read: z.array(z.string()),
  keys_written: z.array(z.string()),
  duration_ms: z.number().optional(),
});

export const MilestoneSchema = z.object({
  window: z.string(),
  owner_agent: z.string(),
  title: z.string(),
  actions: z.array(z.string()),
  kpi: z.string(),
});

export const LaunchBibleSchema = z.object({
  brand: z.object({
    name: z.string(),
    tagline: z.string(),
    category: z.string(),
    raw_idea: z.string(),
    market_size_inr: z.string(),
    whitespace: z.string(),
  }),
  visual: z.object({
    logo_urls: z.array(z.string()),
    palette: z.array(z.string()),
    font_pairing: z.string(),
    mood: z.string(),
  }),
  domain: z.object({
    recommended: z.string(),
    price_inr_yr: z.number(),
    alternatives: z.array(z.string()),
  }),
  gtm: IndiaGTMPlanSchema,
  shopify_files: ShopifyPackageSchema,
  ads: AdsStrategySchema,
  seo_geo: SEOGEOPlanSchema,
  roadmap_90d: z.array(MilestoneSchema),
  b2b_sell_sheet: z
    .object({
      headline: z.string(),
      mrp_range_inr: z.string(),
      retailer_margin_pct: z.string(),
      moq_units: z.number(),
      shelf_life_or_warranty: z.string(),
      pitch_bullets: z.array(z.string()),
    })
    .optional(),
  markdown_document: z.string(),
});

export const OpenClawMemorySchema = z.object({
  namespace: z.string(),
  idea: z
    .object({
      raw: z.string(),
      brand_name_candidates: z.array(z.string()),
      category: z.string(),
      dynamic_questions: z.array(DynamicQuestionCardSchema).optional(),
    })
    .optional(),
  clarifications: ClarificationsSchema.optional(),
  research: BrandResearchReportSchema.optional(),
  visual: VisualMemorySchema.optional(),
  domains: DomainsMemorySchema.optional(),
  gtm: IndiaGTMPlanSchema.optional(),
  shopify: ShopifyPackageSchema.optional(),
  ads: AdsStrategySchema.optional(),
  seo: SEOGEOPlanSchema.optional(),
  bible: LaunchBibleSchema.optional(),
  audit_log: z.array(AuditLogEntrySchema),
  dag_telemetry: z
    .object({
      parallel_research_domain_wall_ms: z.number().optional(),
      sequential_equivalent_ms: z.number().optional(),
      latency_saved_pct: z.number().optional(),
      dirty_re_runs: z.number().default(0),
      agent_statuses: z.record(z.enum(['IDLE', 'RUNNING', 'AWAITING_HITL', 'COMPLETED', 'FAILED'])),
    })
    .optional(),
});

export type Competitor = z.infer<typeof CompetitorSchema>;
export type CityScore = z.infer<typeof CityScoreSchema>;
export type ChannelVerdict = z.infer<typeof ChannelVerdictSchema>;
export type BrandResearchReport = z.infer<typeof BrandResearchReportSchema>;
export type StrategyWarning = z.infer<typeof StrategyWarningSchema>;
export type LogoConcept = z.infer<typeof LogoConceptSchema>;
export type VisualMemory = z.infer<typeof VisualMemorySchema>;
export type DomainResult = z.infer<typeof DomainResultSchema>;
export type DomainsMemory = z.infer<typeof DomainsMemorySchema>;
export type IndiaGTMPlan = z.infer<typeof IndiaGTMPlanSchema>;
export type ShopifyProduct = z.infer<typeof ShopifyProductSchema>;
export type ShopifyPackage = z.infer<typeof ShopifyPackageSchema>;
export type AdsStrategy = z.infer<typeof AdsStrategySchema>;
export type SEOGEOPlan = z.infer<typeof SEOGEOPlanSchema>;
export type DynamicQuestionCard = z.infer<typeof DynamicQuestionCardSchema>;
export type Clarifications = z.infer<typeof ClarificationsSchema>;
export type AuditLogEntry = z.infer<typeof AuditLogEntrySchema>;
export type Milestone = z.infer<typeof MilestoneSchema>;
export type LaunchBible = z.infer<typeof LaunchBibleSchema>;
export type OpenClawMemory = z.infer<typeof OpenClawMemorySchema>;
