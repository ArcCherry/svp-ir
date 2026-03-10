import { z } from 'zod';

// L3: Logic Block Schema

export const TypeDefinitionSchema = z.object({
  name: z.string(),
  definition: z.union([z.record(z.unknown()), z.string()]),
});

export const ContractSchema = z.object({
  preconditions: z.array(z.string()).optional(),
  postconditions: z.array(z.string()).optional(),
  invariants: z.array(z.string()).optional(),
});

export const InputParamSchema = z.object({
  name: z.string(),
  type: z.string(),
  description: z.string(),
  constraints: z.array(z.string()).optional(),
});

export const OutputParamSchema = z.object({
  name: z.string(),
  type: z.string(),
  description: z.string(),
});

export const ErrorSchema = z.object({
  type: z.string(),
  condition: z.string(),
  handling: z.string(),
});

export const ImplementationSchema = z.object({
  language: z.enum(['typescript', 'python', 'go', 'rust']),
  maxComplexity: z.number().optional(),
  forbiddenPatterns: z.array(z.string()).optional(),
  requiredPatterns: z.array(z.string()).optional(),
});

export const DependencySchema = z.object({
  blockId: z.string(),
  reason: z.string(),
});

export const BlockSchema = z.object({
  id: z.string(),
  name: z.string(),
  signature: z.string(),
  contracts: ContractSchema.optional(),
  input: z.array(InputParamSchema).optional(),
  output: OutputParamSchema.optional(),
  errors: z.array(ErrorSchema).optional(),
  pseudocode: z.string(),
  implementation: ImplementationSchema,
  dependencies: z.array(DependencySchema).optional(),
});

export const UtilSchema = z.object({
  id: z.string(),
  name: z.string(),
  signature: z.string(),
  description: z.string(),
});

export const L3LogicBlockSchema = z.object({
  svpVersion: z.string(),
  level: z.literal(3),
  compiledFrom: z.string(),
  types: z.array(TypeDefinitionSchema).optional(),
  blocks: z.array(BlockSchema),
  utils: z.array(UtilSchema).optional(),
});

// Types
export type TypeDefinition = z.infer<typeof TypeDefinitionSchema>;
export type Contract = z.infer<typeof ContractSchema>;
export type InputParam = z.infer<typeof InputParamSchema>;
export type OutputParam = z.infer<typeof OutputParamSchema>;
export type ErrorDef = z.infer<typeof ErrorSchema>;
export type Implementation = z.infer<typeof ImplementationSchema>;
export type Dependency = z.infer<typeof DependencySchema>;
export type Block = z.infer<typeof BlockSchema>;
export type Util = z.infer<typeof UtilSchema>;
export type L3LogicBlock = z.infer<typeof L3LogicBlockSchema>;

// Validator
export function validateL3(data: unknown): { valid: true; data: L3LogicBlock } | { valid: false; errors: z.ZodError } {
  const result = L3LogicBlockSchema.safeParse(data);
  if (result.success) {
    return { valid: true, data: result.data };
  }
  return { valid: false, errors: result.error };
}
