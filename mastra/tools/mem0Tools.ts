import { z } from 'zod';
import { createTool } from '../core.js';
import { mem0, MemoryKey } from '../memory/mem0.js';

export const readMem0 = createTool({
  id: 'readMem0',
  description: 'Read a structured key from the shared Mem0 namespace store before acting.',
  inputSchema: z.object({
    namespace: z.string().default('prod/active-brand-01'),
    key: z.enum([
      'idea',
      'clarifications',
      'research',
      'visual',
      'domains',
      'gtm',
      'shopify',
      'ads',
      'seo',
      'bible',
    ]),
    agent: z.string().default('orchestrator'),
  }),
  execute: async ({ context }) => {
    return mem0.read(context.namespace, context.key as MemoryKey, context.agent);
  },
});

export const writeMem0 = createTool({
  id: 'writeMem0',
  description: 'Write a Zod-validated output object back to the shared Mem0 namespace store.',
  inputSchema: z.object({
    namespace: z.string().default('prod/active-brand-01'),
    key: z.enum([
      'idea',
      'clarifications',
      'research',
      'visual',
      'domains',
      'gtm',
      'shopify',
      'ads',
      'seo',
      'bible',
    ]),
    value: z.any(),
    agent: z.string(),
    keysRead: z.array(z.string()).default([]),
    durationMs: z.number().optional(),
  }),
  execute: async ({ context }) => {
    mem0.write(
      context.namespace,
      context.key as MemoryKey,
      context.value,
      context.agent,
      context.keysRead,
      context.durationMs
    );
    return { success: true, key: context.key, agent: context.agent };
  },
});

export const delegateToAgent = createTool({
  id: 'delegateToAgent',
  description: 'Delegate execution to a specialist agent in the OpenClaw DAG.',
  inputSchema: z.object({
    agentId: z.string(),
    namespace: z.string().default('prod/active-brand-01'),
    instruction: z.string(),
  }),
  execute: async ({ context }) => {
    return {
      delegatedTo: context.agentId,
      status: 'DISPATCHED',
      namespace: context.namespace,
      timestamp: new Date().toISOString(),
    };
  },
});

export const askUser = createTool({
  id: 'askUser',
  description: 'Prompt founder for missing decision (HITL) before expensive operations.',
  inputSchema: z.object({
    question: z.string(),
    options: z.array(z.string()).optional(),
  }),
  execute: async ({ context }) => {
    return {
      status: 'AWAITING_INPUT',
      question: context.question,
      options: context.options || [],
    };
  },
});
