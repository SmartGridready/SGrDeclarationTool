import { z } from "zod";
import { GenericAttributeListProduct, GenericAttributeProduct, UNITS_VALUES } from "@/models";
import { dataTypeProductSchema } from "@/sections/shared/data-type-product/data-type-product-schema";
import { ValidationResult, validateWithSchema } from "@/utils/validation-utils";

/**
 * Generic Attribute List Product validation schemas and validators
 */

// Extract unit values from constants
const UNIT_VALUES = UNITS_VALUES as unknown as [string, ...string[]];

// Generic Attribute Product End Schema (for nested attributes)
export const genericAttributeProductEndSchema = z.object({
  name: z.string({ message: "Name is required" }).min(1, "Name cannot be empty"),
  dataType: dataTypeProductSchema,
  value: z.string({ message: "Value is required" }).min(1, "Value cannot be empty"),
  unit: z.enum(UNIT_VALUES, {
    message: "Unit is required",
  }),
});

// Generic Attribute List Product End Schema (nested list)
// genericAttributeListElement has minOccurs="1" maxOccurs="unbounded" in XSD
export const genericAttributeListProductEndSchema = z.object({
  genericAttributeListElement: z
    .array(genericAttributeProductEndSchema)
    .min(1, "At least one generic attribute list element is required"),
});

/**
 * Generic Attribute Product: name followed by the XSD choice (dataType, value, unit) | genericAttributeList.
 * One object schema with a refinement is used instead of a union, so issues keep the path of the field concerned.
 */
export const genericAttributeProductSchema = genericAttributeProductEndSchema
  .partial({ dataType: true, value: true, unit: true })
  .extend({ genericAttributeList: genericAttributeListProductEndSchema.optional() })
  .superRefine((value, ctx) => {
    const simpleFields = ["dataType", "value", "unit"] as const;
    if (value.genericAttributeList !== undefined) {
      for (const field of simpleFields) {
        if (value[field] !== undefined) {
          ctx.addIssue({ code: "custom", path: [field], message: "A nested attribute list cannot have " + field });
        }
      }
    } else {
      const messages = { dataType: "Data type is required", value: "Value is required", unit: "Unit is required" };
      for (const field of simpleFields) {
        if (value[field] === undefined) {
          ctx.addIssue({ code: "custom", path: [field], message: messages[field] });
        }
      }
    }
  });

// Generic Attribute List Product Schema
// genericAttributeListElement has minOccurs="1" maxOccurs="unbounded" in XSD
export const genericAttributeListProductSchema = z.object({
  genericAttributeListElement: z
    .array(genericAttributeProductSchema)
    .min(1, "At least one generic attribute list element is required"),
});

// Type exports for TypeScript inference
export type GenericAttributeProductEndInput = z.input<typeof genericAttributeProductEndSchema>;
export type GenericAttributeListProductEndInput = z.input<typeof genericAttributeListProductEndSchema>;
export type GenericAttributeProductInput = z.input<typeof genericAttributeProductSchema>;
export type GenericAttributeListProductInput = z.input<typeof genericAttributeListProductSchema>;

// Validators
export function validateGenericAttributeProduct(
  attribute: GenericAttributeProduct
): ValidationResult<GenericAttributeProduct> {
  const result = validateWithSchema(genericAttributeProductSchema, attribute);
  return result as ValidationResult<GenericAttributeProduct>;
}

export function validateGenericAttributeListProduct(
  attributeList: GenericAttributeListProduct
): ValidationResult<GenericAttributeListProduct> {
  const result = validateWithSchema(genericAttributeListProductSchema, attributeList);
  return result as ValidationResult<GenericAttributeListProduct>;
}
