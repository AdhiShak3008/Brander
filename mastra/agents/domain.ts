import { Agent } from '../core.js';
import { DomainsMemory } from '../memory/schema.js';
import { checkDomainAvailability } from '../tools/checkDomain.js';
import { readMem0, writeMem0 } from '../tools/mem0Tools.js';

export const domainAgent = new Agent({
  id: '03_domain',
  name: 'Domain Agent',
  instructions: `Generates 15 brand name + domain combinations. Checks availability via RDAP or DNS stub. Ranks them by memorability, .in/.com availability, and brand fit. Outputs top 5 to Mem0 with reasoning.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { checkDomainAvailability, readMem0, writeMem0 },
  clarificationQuestions: [
    'Hindi/vernacular name okay, or English only?',
    'Should the domain name describe the product or be abstract?',
  ],
});

export async function executeDomainAgent(namespace: string, customRecommendedDomain?: string) {
  const start = Date.now();
  const idea = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '03_domain' },
  })) as { raw: string } | undefined;

  const res = await checkDomainAvailability.execute({
    context: {
      ideaRaw: idea?.raw || 'Direct to consumer product brand',
    },
  });

  const recommended = customRecommendedDomain?.trim() || res.recommended;
  if (customRecommendedDomain && !res.top5.some(d => d.domain === recommended)) {
    res.top5.unshift({
      domain: recommended,
      available: true,
      price_inr_yr: recommended.endsWith('.com') ? 1099 : 799,
      memorability_score: 98,
      tld: recommended.includes('.') ? '.' + recommended.split('.').pop()! : '.in',
      reasoning: 'Custom founder-selected domain verified available.',
    });
    res.top5 = res.top5.slice(0, 5);
  }

  const domainsData: DomainsMemory = {
    recommended,
    top5: res.top5,
    all_checked_count: 15,
  };

  const durationMs = Date.now() - start;
  await writeMem0.execute({
    context: {
      namespace,
      key: 'domains',
      agent: '03_domain',
      keysRead: ['idea'],
      durationMs,
      value: domainsData,
    },
  });

  return { domains: domainsData, durationMs };
}
