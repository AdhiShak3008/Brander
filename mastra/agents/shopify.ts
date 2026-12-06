import { Agent } from '../core.js';
import {
  BrandResearchReport,
  Clarifications,
  DomainsMemory,
  IndiaGTMPlan,
  VisualMemory,
} from '../memory/schema.js';
import { readMem0, writeMem0 } from '../tools/mem0Tools.js';
import { generateShopifyAssets } from '../tools/shopifyAssets.js';

export const shopifyAgent = new Agent({
  id: '05_shopify',
  name: 'Shopify Agent',
  instructions: `Reads brand name, visual direction, logo URLs, and pricing from Mem0. Generates a complete theme-settings.json patch for Shopify Dawn theme, 3 product listings with descriptions using research keywords, homepage hero copy, and collections.json.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { generateShopifyAssets, readMem0, writeMem0 },
});

export async function executeShopifyAgent(namespace: string) {
  const start = Date.now();
  const idea = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '05_shopify' },
  })) as { raw: string } | undefined;

  const visual = (await readMem0.execute({
    context: { namespace, key: 'visual', agent: '05_shopify' },
  })) as VisualMemory;

  const research = (await readMem0.execute({
    context: { namespace, key: 'research', agent: '05_shopify' },
  })) as BrandResearchReport;

  const gtm = (await readMem0.execute({
    context: { namespace, key: 'gtm', agent: '05_shopify' },
  })) as IndiaGTMPlan;

  const domains = (await readMem0.execute({
    context: { namespace, key: 'domains', agent: '05_shopify' },
  })) as DomainsMemory | undefined;

  const clarifications = (await readMem0.execute({
    context: { namespace, key: 'clarifications', agent: '05_shopify' },
  })) as Clarifications | undefined;

  const pkg = await generateShopifyAssets.execute({
    context: {
      ideaRaw: idea?.raw,
      visual,
      research,
      gtm,
      domain: domains?.recommended || 'brand.in',
      codEnabled: clarifications?.cod_enabled ?? true,
    },
  });

  const durationMs = Date.now() - start;
  await writeMem0.execute({
    context: {
      namespace,
      key: 'shopify',
      agent: '05_shopify',
      keysRead: ['idea', 'visual', 'research', 'gtm', 'domains', 'clarifications'],
      durationMs,
      value: pkg,
    },
  });

  return { shopify: pkg, durationMs };
}
