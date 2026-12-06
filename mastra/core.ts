import { z } from 'zod';

export interface MastraModelConfig {
  provider: 'ANTHROPIC' | 'OPENAI' | 'GOOGLE';
  name: string;
}

export interface ToolDefinition<TInput extends z.ZodTypeAny = z.ZodTypeAny, TOutput = any> {
  id: string;
  description?: string;
  inputSchema: TInput;
  outputSchema?: z.ZodTypeAny;
  execute: (params: { context: z.input<TInput>; namespace?: string }) => Promise<TOutput>;
}

export function createTool<TInput extends z.ZodTypeAny, TOutput>(
  config: {
    id: string;
    description?: string;
    inputSchema: TInput;
    outputSchema?: z.ZodTypeAny;
    execute: (params: { context: z.infer<TInput>; namespace?: string }) => Promise<TOutput>;
  }
): ToolDefinition<TInput, TOutput> {
  return {
    ...config,
    execute: async ({ context, namespace }) => {
      const parsed = config.inputSchema.parse(context);
      return config.execute({ context: parsed, namespace });
    },
  };
}

export interface AgentConfig {
  id?: string;
  name: string;
  instructions: string;
  model: MastraModelConfig;
  tools?: Record<string, ToolDefinition<any, any>>;
  clarificationQuestions?: string[];
}

export class Agent {
  public readonly id: string;
  public readonly name: string;
  public readonly instructions: string;
  public readonly model: MastraModelConfig;
  public readonly tools: Record<string, ToolDefinition<any, any>>;
  public readonly clarificationQuestions: string[];

  constructor(config: AgentConfig) {
    this.id = config.id || config.name.toLowerCase().replace(/\s+/g, '_');
    this.name = config.name;
    this.instructions = config.instructions;
    this.model = config.model;
    this.tools = config.tools || {};
    this.clarificationQuestions = config.clarificationQuestions || [];
  }
}

