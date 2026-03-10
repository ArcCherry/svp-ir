import { z } from 'zod';

// L5: Blueprint Schema

export const ProjectSchema = z.object({
  name: z.string(),
  description: z.string(),
  version: z.string(),
});

export const IntentSchema = z.object({
  problem: z.string(),
  solution: z.string(),
  successCriteria: z.array(z.string()),
});

export const ConstraintsSchema = z.object({
  functional: z.array(z.string()).optional(),
  nonFunctional: z.array(z.string()).optional(),
  business: z.array(z.string()).optional(),
});

export const DomainSchema = z.object({
  name: z.string(),
  responsibility: z.string(),
  boundaries: z.object({
    inScope: z.array(z.string()).optional(),
    outOfScope: z.array(z.string()).optional(),
  }).optional(),
  dependencies: z.array(z.string()).optional(),
});

export const IntegrationSchema = z.object({
  name: z.string(),
  type: z.enum(['database', 'api', 'message_queue', 'external_service']),
  description: z.string(),
});

export const DesignDocSchema = z.object({
  path: z.string(),
  description: z.string(),
});

export const EnvironmentVarSchema = z.object({
  name: z.string(),
  description: z.string(),
  required: z.boolean(),
});

export const ContextSchema = z.object({
  designDocs: z.array(DesignDocSchema).optional(),
  environment: z.array(EnvironmentVarSchema).optional(),
});

export const L5BlueprintSchema = z.object({
  svpVersion: z.string(),
  level: z.literal(5),
  project: ProjectSchema,
  intent: IntentSchema,
  constraints: ConstraintsSchema.optional(),
  domains: z.array(DomainSchema),
  integrations: z.array(IntegrationSchema).optional(),
  context: ContextSchema.optional(),
});

// Types
export type Project = z.infer<typeof ProjectSchema>;
export type Intent = z.infer<typeof IntentSchema>;
export type Constraints = z.infer<typeof ConstraintsSchema>;
export type Domain = z.infer<typeof DomainSchema>;
export type Integration = z.infer<typeof IntegrationSchema>;
export type DesignDoc = z.infer<typeof DesignDocSchema>;
export type EnvironmentVar = z.infer<typeof EnvironmentVarSchema>;
export type L5Context = z.infer<typeof ContextSchema>;
export type L5Blueprint = z.infer<typeof L5BlueprintSchema>;

// Validator
export function validateL5(data: unknown): { valid: true; data: L5Blueprint } | { valid: false; errors: z.ZodError } {
  const result = L5BlueprintSchema.safeParse(data);
  if (result.success) {
    return { valid: true, data: result.data };
  }
  return { valid: false, errors: result.error };
}
