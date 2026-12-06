import { Agent } from '../core.js';
import { readMem0, writeMem0 } from '../tools/mem0Tools.js';
import { fetchPage, webSearch } from '../tools/webSearch.js';

export const researchAgent = new Agent({
  id: '01_research',
  name: 'Research Agent',
  instructions: `Takes the brand idea from Mem0. Searches for competitors in India and globally. Estimates market size (TAM). Identifies whitespace. Outputs a structured BrandResearchReport to Mem0 and a human-readable summary.`,
  model: { provider: 'ANTHROPIC', name: 'claude-sonnet-4-5' },
  tools: { webSearch, fetchPage, readMem0, writeMem0 },
  clarificationQuestions: [
    'What cities in India should we prioritise first?',
    "What's the price point you're targeting?",
    'Direct-to-consumer only, or open to quick-commerce channels?',
  ],
});

export async function executeResearchAgent(namespace: string) {
  const start = Date.now();
  const idea = (await readMem0.execute({
    context: { namespace, key: 'idea', agent: '01_research' },
  })) as { raw: string; category: string } | undefined;

  const rawIdea = idea?.raw || 'I want to sell custom socks delivered in 10 minutes — like Zepto but for socks.';

  // Simulate realistic network search latency for parallel DAG demonstration
  await new Promise(resolve => setTimeout(resolve, 180));

  const report = await webSearch.execute({
    context: {
      query: `${rawIdea} India market size competitors D2C quick commerce`,
      ideaRaw: rawIdea,
    },
  });

  if (report.competitors[0]?.url) {
    await fetchPage.execute({ context: { url: report.competitors[0].url } });
  }

  const durationMs = Date.now() - start;
  await writeMem0.execute({
    context: {
      namespace,
      key: 'research',
      agent: '01_research',
      keysRead: ['idea'],
      durationMs,
      value: report,
    },
  });

  return { report, durationMs };
}

