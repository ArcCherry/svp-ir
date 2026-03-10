import { z } from 'zod';

// L4: Logic Chain Schema

export const TriggerSchema = z.object({
  type: z.enum(['http', 'event', 'schedule', 'manual']),
  config: z.record(z.unknown()),
});

export const StepConfigSchema = z.discriminatedUnion('action', [
  // process: 执行逻辑块
  z.object({
    action: z.literal('process'),
    logicRef: z.string(),
  }),
  // decision: 条件分支
  z.object({
    action: z.literal('decision'),
    condition: z.string(),
    branches: z.array(z.object({
      when: z.string(),
      then: z.string(),
    })),
  }),
  // call: 调用其他服务
  z.object({
    action: z.literal('call'),
    service: z.string(),
    endpoint: z.string(),
  }),
  // wait: 等待事件
  z.object({
    action: z.literal('wait'),
    event: z.string(),
    timeout: z.number(),
  }),
]);

export const StepSchema = z.object({
  id: z.string(),
  name: z.string(),
  action: z.enum(['process', 'decision', 'call', 'wait']),
  config: z.record(z.unknown()),
  next: z.string().nullable(),
  errorHandler: z.string().optional(),
});

export const ErrorHandlingSchema = z.object({
  error: z.string(),
  handler: z.enum(['retry', 'fallback', 'alert', 'fail']),
  config: z.record(z.unknown()).optional(),
});

export const FlowSchema = z.object({
  id: z.string(),
  name: z.string(),
  domain: z.string(),
  trigger: TriggerSchema,
  steps: z.array(StepSchema),
  errorHandling: z.array(ErrorHandlingSchema).optional(),
});

export const ContractSchema = z.object({
  domain: z.string(),
  provides: z.array(z.object({
    name: z.string(),
    input: z.record(z.unknown()),
    output: z.record(z.unknown()),
    errors: z.array(z.string()).optional(),
  })).optional(),
  consumes: z.array(z.object({
    domain: z.string(),
    contract: z.string(),
  })).optional(),
});

export const DataFlowSchema = z.object({
  from: z.string(),
  to: z.string(),
  dataType: z.string(),
  persistence: z.object({
    type: z.enum(['none', 'temporary', 'persistent']),
    ttl: z.number().optional(),
  }).optional(),
});

export const L4LogicChainSchema = z.object({
  svpVersion: z.string(),
  level: z.literal(4),
  compiledFrom: z.string(),
  flows: z.array(FlowSchema),
  contracts: z.array(ContractSchema).optional(),
  dataFlows: z.array(DataFlowSchema).optional(),
});

// Types
export type Trigger = z.infer<typeof TriggerSchema>;
export type StepConfig = z.infer<typeof StepConfigSchema>;
export type Step = z.infer<typeof StepSchema>;
export type ErrorHandling = z.infer<typeof ErrorHandlingSchema>;
export type Flow = z.infer<typeof FlowSchema>;
export type Contract = z.infer<typeof ContractSchema>;
export type DataFlow = z.infer<typeof DataFlowSchema>;
export type L4LogicChain = z.infer<typeof L4LogicChainSchema>;

// Validator
export function validateL4(data: unknown): { valid: true; data: L4LogicChain } | { valid: false; errors: z.ZodError } {
  const result = L4LogicChainSchema.safeParse(data);
  if (result.success) {
    return { valid: true, data: result.data };
  }
  return { valid: false, errors: result.error };
}
