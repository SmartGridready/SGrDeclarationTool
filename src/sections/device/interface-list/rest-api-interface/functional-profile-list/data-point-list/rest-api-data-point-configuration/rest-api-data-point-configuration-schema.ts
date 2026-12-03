import { z } from "zod";
import { RestApiDataPointConfiguration, REST_API_DATA_TYPE_VALUES } from "@/models/product/rest-api-types";
import { ValidationResult, validateWithSchema } from "@/utils/validation-utils";
import { restApiServiceCallSchema } from "@/sections/shared/rest-api-service-call/rest-api-service-call-schema";

/**
 * RestApiDataPointConfiguration validation schemas and validators
 */

// Extract enum values from constants
const REST_API_DATA_TYPE_VALUES_ARRAY = REST_API_DATA_TYPE_VALUES as unknown as [string, ...string[]];

/**
 * dataType followed by the XSD choice
 *   restApiServiceCall | (restApiWriteServiceCall, restApiReadServiceCall?) | (restApiReadServiceCall, restApiWriteServiceCall?)
 * that is: either a single service call, or a read and/or a write call.
 *
 * One object schema with a refinement is used instead of a union, so issues keep the path of the field concerned.
 */
export const restApiDataPointConfigurationSchema = z
  .object({
    dataType: z.enum(REST_API_DATA_TYPE_VALUES_ARRAY, { message: "Data type is required" }),
    restApiServiceCall: restApiServiceCallSchema.optional(),
    restApiWriteServiceCall: restApiServiceCallSchema.optional(),
    restApiReadServiceCall: restApiServiceCallSchema.optional(),
  })
  .superRefine((value, ctx) => {
    const hasReadOrWrite = value.restApiReadServiceCall !== undefined || value.restApiWriteServiceCall !== undefined;
    if (value.restApiServiceCall !== undefined && hasReadOrWrite) {
      ctx.addIssue({
        code: "custom",
        path: [],
        message: "Use either a single service call or read/write service calls, not both",
      });
    } else if (value.restApiServiceCall === undefined && !hasReadOrWrite) {
      ctx.addIssue({ code: "custom", path: [], message: "A service call is required" });
    }
  });

// Type exports for TypeScript inference
export type RestApiDataPointConfigurationInput = z.input<typeof restApiDataPointConfigurationSchema>;

// Validators
export function validateRestApiDataPointConfiguration(
  configuration: RestApiDataPointConfiguration
): ValidationResult<RestApiDataPointConfiguration> {
  const result = validateWithSchema(restApiDataPointConfigurationSchema, configuration);
  return result as ValidationResult<RestApiDataPointConfiguration>;
}
