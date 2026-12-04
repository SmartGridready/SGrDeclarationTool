import { z } from "zod";
import { RestApiServiceCall, HTTP_METHOD_VALUES } from "@/models/product/rest-api-types";
import { ValidationResult, validateWithSchema } from "@/utils/validation-utils";
import { createResponseQuerySchema } from "@/sections/shared/response-query/response-query-schema";

/**
 * RestApiServiceCall validation schemas and validators
 */

// Extract enum values from constants
const HTTP_METHOD_VALUES_ARRAY = HTTP_METHOD_VALUES as unknown as [string, ...string[]];

// HeaderEntry schema
const headerEntrySchema = z.object({
  headerName: z.string().min(1, "Header name is required"),
  value: z.string().min(1, "Header value is required"),
});

// HeaderList schema
// header has minOccurs="0" maxOccurs="unbounded" in XSD, so it's an array that can be empty
const headerListSchema = z.object({
  header: z.array(headerEntrySchema).optional(),
});

// ParameterEntry schema
const parameterEntrySchema = z.object({
  name: z.string().min(1, "Parameter name is required"),
  value: z.string().min(1, "Parameter value is required"),
});

// ParameterList schema
const parameterListSchema = z.object({
  parameter: z.array(parameterEntrySchema).min(1, "At least one parameter is required"),
});

// ValueMapping schema
const valueMappingSchema = z.object({
  genericValue: z.string().min(1, "Generic value is required"),
  deviceValue: z.string().min(1, "Device value is required"),
});

// RestApiValueMapping schema
const restApiValueMappingSchema = z.object({
  mapping: z.array(valueMappingSchema).min(1, "At least one value mapping is required"),
});

// ResponseQuery schema: REST service calls require a non-empty query
const responseQuerySchema = createResponseQuerySchema({ allowEmptyQuery: false });

// RestApiServiceCall schema
export const restApiServiceCallSchema = z.object({
  requestHeader: headerListSchema.optional(),
  requestMethod: z.enum(HTTP_METHOD_VALUES_ARRAY, { message: "Request method is required" }),
  requestPath: z.string().optional(),
  requestQuery: parameterListSchema.optional(),
  requestForm: parameterListSchema.optional(),
  requestBody: z.string().optional(),
  responseQuery: responseQuerySchema.optional(),
  valueMapping: restApiValueMappingSchema.optional(),
});

// Type exports for TypeScript inference
export type RestApiServiceCallInput = z.input<typeof restApiServiceCallSchema>;

// Validators
export function validateRestApiServiceCall(serviceCall: RestApiServiceCall): ValidationResult<RestApiServiceCall> {
  const result = validateWithSchema(restApiServiceCallSchema, serviceCall);
  return result as ValidationResult<RestApiServiceCall>;
}
