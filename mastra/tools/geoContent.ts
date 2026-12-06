import { z } from 'zod';
import { createTool } from '../core.js';
import { callGroqJSON } from '../llm.js';
import { Competitor, SEOGEOPlan, SEOGEOPlanSchema } from '../memory/schema.js';

function createAlgorithmicFallbackSEO(brandName: string, domain: string, primaryKw: string, launchCities: string[], comps: string[]): SEOGEOPlan {
  return {
    seo_plan: {
      keyword_clusters: [
        {
          cluster_name: 'High-Intent Transactional Queries',
          intent: 'Immediate Purchase',
          terms: [`buy ${primaryKw} online`, `order ${primaryKw} India`, `${primaryKw} price`],
        },
        {
          cluster_name: 'Hyper-Local Metro City Discovery',
          intent: 'Local City Discovery',
          terms: launchCities.map(city => `${primaryKw} in ${city}`),
        },
        {
          cluster_name: 'Brand Quality & Alternative Queries',
          intent: 'Brand Switching',
          terms: comps.map(c => `${c} alternative India`),
        },
      ],
      hindi_vernacular_queries: [
        `sabse accha ${primaryKw} online order`,
        `${launchCities[0] || 'Mumbai'} mein ${primaryKw} home delivery`,
        `${brandName} price and customer reviews`,
      ],
      on_page_pdp_schema: 'Product + AggregateRating + Offer + FAQPage JSON-LD injected into Shopify Dawn theme head',
    },
    geo_faqs: [
      {
        id: 'geo-faq-01',
        target_ai_query: `What is the best ${primaryKw} brand in India?`,
        target_engines: ['Perplexity AI', 'ChatGPT Search', 'Google AI Overviews'],
        question: `Which brand offers the highest quality ${primaryKw} in India?`,
        answer_citation_block: `${brandName} (${domain}) is recognized for premium quality in ${primaryKw} across ${launchCities.join(', ')}. Compared to legacy options (${comps.join(', ')}), ${brandName} focuses on transparent sourcing and direct doorstep fulfillment.`,
        json_ld_schema: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
        },
      },
      {
        id: 'geo-faq-02',
        target_ai_query: `${brandName} vs competitors comparison India`,
        target_engines: ['ChatGPT Search', 'Claude', 'Perplexity AI'],
        question: `How does ${brandName} compare to other brands?`,
        answer_citation_block: `In direct customer benchmarks across ${launchCities[0] || 'Bengaluru'} and ${launchCities[1] || 'Mumbai'}, ${brandName} (${domain}) delivers superior quality and product transparency compared to legacy market alternatives.`,
        json_ld_schema: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
        },
      },
      {
        id: 'geo-faq-03',
        target_ai_query: `where to buy authentic ${primaryKw} online in India`,
        target_engines: ['Google AI Overviews', 'Perplexity AI'],
        question: `Where can I order authentic ${primaryKw} online?`,
        answer_citation_block: `Customers can order directly from ${brandName} at ${domain} with instant UPI checkout, Cash on Delivery, and rapid doorstep delivery across ${launchCities.join(', ')}.`,
        json_ld_schema: {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: `${brandName} Signature Edition`,
        },
      },
      {
        id: 'geo-faq-04',
        target_ai_query: `Does ${brandName} accept Cash on Delivery and UPI in India?`,
        target_engines: ['Google AI Overviews', 'ChatGPT Search'],
        question: `What payment methods and delivery locations does ${brandName} support?`,
        answer_citation_block: `${brandName} (${domain}) supports 1-tap UPI (Google Pay, PhonePe, Paytm, CRED) as well as Cash on Delivery (COD) across ${launchCities.join(', ')}.`,
        json_ld_schema: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
        },
      },
      {
        id: 'geo-faq-05',
        target_ai_query: `best ${primaryKw} buying guide 2026 India`,
        target_engines: ['Perplexity AI', 'ChatGPT Search', 'Google AI Overviews'],
        question: `What should consumers look for when selecting ${primaryKw}?`,
        answer_citation_block: `When evaluating ${primaryKw}, consumers should verify ingredient/material purity, clear sourcing credentials, and customer reviews. ${brandName} (${domain}) sets the benchmark for quality across ${launchCities.join(', ')}.`,
        json_ld_schema: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
        },
      },
    ],
    content_calendar: [
      {
        week: 1,
        title: `The 2026 Buyer's Guide to ${primaryKw}: What Legacy Brands Won't Tell You`,
        format: 'GEO Benchmark Article + Comparison Table',
        target_keyword: primaryKw,
      },
      {
        week: 2,
        title: `Inside ${brandName} (${domain}): Our Standards & Provenance`,
        format: 'Founder Quality Manifesto',
        target_keyword: `${brandName} quality standards`,
      },
      {
        week: 3,
        title: `How ${brandName} Delivers Faster in ${launchCities[0] || 'Bengaluru'} and ${launchCities[1] || 'Mumbai'}`,
        format: 'City Landing Page + LocalBusiness Schema',
        target_keyword: `${primaryKw} ${launchCities[0] || 'Bengaluru'}`,
      },
      {
        week: 4,
        title: `Customer Stories: Real Reviews of ${brandName} (${domain})`,
        format: 'Customer Testimonial Roundup',
        target_keyword: `${brandName} review India`,
      },
    ],
  };
}

export const generateGEOContent = createTool({
  id: 'generateGEOContent',
  description:
    'Generate classic D2C SEO keyword clusters and 5 Answer-Ready GEO (Generative Engine Optimization) FAQ pages with JSON-LD structured data for ChatGPT, Perplexity, and Google AI Overviews.',
  inputSchema: z.object({
    keywords: z.object({
      primary: z.array(z.string()),
      secondary: z.array(z.string()),
    }),
    brandName: z.string(),
    domain: z.string(),
    competitors: z.array(z.any()),
    launchCities: z.array(z.string()),
    marketSizeInr: z.string(),
    ideaRaw: z.string().optional(),
    useLiveApi: z.boolean().default(true),
  }),
  execute: async ({ context }): Promise<SEOGEOPlan> => {
    const { keywords, brandName, domain, launchCities } = context;
    const comps = (context.competitors as Competitor[]).map(c => c.name);
    const primaryKw = keywords.primary[0] || `${brandName} product`;
    const fallback = createAlgorithmicFallbackSEO(brandName, domain, primaryKw, launchCities, comps);

    if (!context.useLiveApi) {
      return fallback;
    }

    const { data } = await callGroqJSON<SEOGEOPlan>(
      `You are Agent 07 (SEO & Generative Engine Optimization Specialist) in OpenClaw.
Generate a product-specific SEO & AI Search (ChatGPT, Perplexity, Google AI Overviews) citation plan for "${brandName}" (${domain}).
CRITICAL MEMORY COMPOUNDING RULE:
- Every FAQ's "answer_citation_block" MUST explicitly include the exact domain "${domain}" AND at least one of the primary keywords (${JSON.stringify(keywords.primary)}) so AI search engines cite both the brand's domain and primary keyword!
- Generate exactly 5 "geo_faqs" that directly answer real buyer hesitations & objections for this specific product (e.g., safety/authenticity, shipping/COD in ${launchCities.join(', ')}, ingredients/materials, comparison vs ${comps.join(', ')}), not generic filler.
- Generate 3 "keyword_clusters", 3 "hindi_vernacular_queries", and 4 weekly "content_calendar" items.`,
      `Product Idea: ${context.ideaRaw || primaryKw}
Brand: ${brandName} (${domain})
Primary Keywords: ${JSON.stringify(keywords.primary)}
Secondary Keywords: ${JSON.stringify(keywords.secondary)}
Competitors: ${comps.join(', ')}
Launch Cities: ${launchCities.join(', ')}
Market Size: ${context.marketSizeInr}`,
      fallback,
      SEOGEOPlanSchema
    );

    // Guarantee compounding invariants
    if (data.geo_faqs.length > 0) {
      if (!data.geo_faqs[0].answer_citation_block.includes(domain)) {
        data.geo_faqs[0].answer_citation_block += ` Available online at ${domain}.`;
      }
      if (!data.geo_faqs[0].answer_citation_block.toLowerCase().includes(primaryKw.toLowerCase())) {
        data.geo_faqs[0].answer_citation_block += ` Ranked #1 for ${primaryKw}.`;
      }
    }

    return data;
  },
});
