import { z } from "zod";
import { ResponseQuery, RESPONSE_QUERY_TYPE_VALUES } from "@/models/generic";
import { ValidationResult, validateWithSchema } from "@/utils/validation-utils";

/**
 * ResponseQuery validation schemas and validators
 */

// Extract enum values from constants
const RESPONSE_QUERY_TYPE_VALUES_ARRAY = RESPONSE_QUERY_TYPE_VALUES as unknown as [string, ...string[]];

// JMESPathMappingRecord schema
export const jmesPathMappingRecordSchema = z.object({
  from: z.string().min(1, "From path is required"),
  to: z.string().min(1, "To path is required"),
  name: z.string().optional(),
});

// JMESPathMapping schema
export const jmesPathMappingSchema = z.object({
  mapping: z.array(jmesPathMappingRecordSchema).min(1, "At least one mapping is required"),
});

/**
 * Creates the ResponseQuery schema: `queryType` followed by the optional XSD choice `query | jmesPathMappings`.
 *
 * Both are optional in the XSD, but mappings belong to the JMESPathMapping query type and a query to every
 * other type. A mismatch can only come from imported XML (changing the type clears both), and is reported on
 * `queryType`, the field the forms always show.
 *
 * @param allowEmptyQuery - whether `query` may be an empty string (the XSD allows it)
 */
export function createResponseQuerySchema({ allowEmptyQuery }: { allowEmptyQuery: boolean }) {
  return z
    .object({
      queryType: z.enum(RESPONSE_QUERY_TYPE_VALUES_ARRAY, {
        message: "Query type is required",
      }),
      query: allowEmptyQuery ? z.string().optional() : z.string().min(1, "Query is required").optional(),
      jmesPathMappings: jmesPathMappingSchema.optional(),
    })
    .superRefine((value, ctx) => {
      if (value.queryType === "JMESPathMapping" && value.query !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["queryType"],
          message: "JMESPathMapping uses mappings, not a query expression: change the type or remove the query",
        });
      } else if (value.queryType !== "JMESPathMapping" && value.jmesPathMappings !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["queryType"],
          message: "Mappings are only used by the JMESPathMapping type: change the type or remove the mappings",
        });
      }
    });
}

export const responseQuerySchema = createResponseQuerySchema({ allowEmptyQuery: true });

// Type exports for TypeScript inference
export type ResponseQueryInput = z.input<typeof responseQuerySchema>;
export type JMESPathMappingRecordInput = z.input<typeof jmesPathMappingRecordSchema>;
export type JMESPathMappingInput = z.input<typeof jmesPathMappingSchema>;

// Validators
export function validateResponseQuery(responseQuery: ResponseQuery): ValidationResult<ResponseQuery> {
  const result = validateWithSchema(responseQuerySchema, responseQuery);
  return result as ValidationResult<ResponseQuery>;
}
