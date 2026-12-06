import { Agent } from '../core.js';
import {
  BrandResearchReport,
  DomainsMemory,
  IndiaGTMPlan,
  VisualMemory,
} from '../memory/schema.js';
import { generateGEOContent } from '../tools/geoContent.js';
import { readMem0, writeMem0 } from '../tools/mem0Tools.js';

export const seoAgent = new Agent({
  id: '07_seo_geo',
  name: 'SEO / GEO Agent',
  instructions: `Does both classic D2C SEO (keyword clusters, PDP schema, blog topics) AND GEO — optimising for ChatGPT, Perplexity, and Google AI Overviews. Generates 5 answer-ready FAQ pages the brand should publish to get cited by AI search. Writes all metadata to Mem0.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { generateGEOContent, readMem0, writeMem0 },
  clarificationQuestions: [
    'Is the brand targeting Hindi-language queries too?',
    'Do you want a blog strategy or just on-page SEO?',
  ],
});

export async function executeSEOAgent(namespace: string) {
  const start = Date.now();
  const idea = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '07_seo_geo' },
  })) as { raw: string } | undefined;

  const research = (await readMem0.execute({
    context: { namespace, key: 'research', agent: '07_seo_geo' },
  })) as BrandResearchReport;

  const visual = (await readMem0.execute({
    context: { namespace, key: 'visual', agent: '07_seo_geo' },
  })) as VisualMemory;

  const domains = (await readMem0.execute({
    context: { namespace, key: 'domains', agent: '07_seo_geo' },
  })) as DomainsMemory;

  const gtm = (await readMem0.execute({
    context: { namespace, key: 'gtm', agent: '07_seo_geo' },
  })) as IndiaGTMPlan;

  const seoGeoPlan = await generateGEOContent.execute({
    context: {
      keywords: research.keywords,
      brandName: visual.brand_name,
      domain: domains.recommended,
      competitors: research.competitors,
      launchCities: gtm.launch_cities,
      marketSizeInr: research.market_size_inr,
      ideaRaw: idea?.raw,
    },
  });

  const durationMs = Date.now() - start;
  await writeMem0.execute({
    context: {
      namespace,
      key: 'seo',
      agent: '07_seo_geo',
      keysRead: ['research', 'visual', 'domains', 'gtm'],
      durationMs,
      value: seoGeoPlan,
    },
  });

  return { seo: seoGeoPlan, durationMs };
}

