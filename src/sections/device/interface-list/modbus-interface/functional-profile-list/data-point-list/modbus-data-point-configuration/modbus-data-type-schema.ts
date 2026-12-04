import { z } from "zod";
import { ModbusDataType } from "@/models";
import { ValidationResult, choiceSchema, validateWithSchema } from "@/utils/validation-utils";
import { hexBinarySchema } from "@/utils/xsd-schema-utils";

/**
 * Modbus Data Type validation schemas
 * Note: Full validation of enum/bitmap structures would require more complex schemas
 * This provides basic structure validation
 */

// ModbusBoolean: empty, or the XSD choice trueValue | falseValue (type="unsignedShort", 0-65535)
const unsignedShortSchema = (label: string) =>
  z
    .number()
    .int(`${label} must be an integer`)
    .min(0, `${label} must be at least 0`)
    .max(65535, `${label} cannot exceed 65535`);

const modbusBooleanSchema = z
  .object({
    trueValue: unsignedShortSchema("True value").optional(),
    falseValue: unsignedShortSchema("False value").optional(),
  })
  .superRefine((value, ctx) => {
    if (value.trueValue !== undefined && value.falseValue !== undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["falseValue"],
        message: "Only one of true value and false value can be set",
      });
    }
  });

// Enum schema (used in Modbus)
// enumEntry has maxOccurs="unbounded" with no minOccurs (defaults to 1), so at least one entry is required
const enumSchema = z.object({
  enumEntry: z
    .array(
      z.object({
        literal: z.string().min(1, "Literal is required"),
        ordinal: z.number({ message: "Ordinal is required" }).int("Ordinal must be an integer"), // Required in EnumEntry (not optional like EnumEntryProductRecord)
        description: z.string().optional(),
      })
    )
    .min(1, "At least one enum entry is required"),
  hexMask: hexBinarySchema.optional(),
});

// Bitmap schema (used in Modbus - same as BitmapProduct)
// bitmapEntry has maxOccurs="unbounded" with no minOccurs (defaults to 1), so at least one entry is required
const bitmapSchema = z.object({
  bitmapEntry: z
    .array(
      z.object({
        literal: z.string().min(1, "Literal is required"),
        hexMask: hexBinarySchema.min(1, "Hex mask is required"),
        description: z.string().optional(),
      })
    )
    .min(1, "At least one bitmap entry is required"),
});

export const modbusDataTypeSchema = choiceSchema(
  {
    boolean: modbusBooleanSchema,
    int8: z.object({}),
    int16: z.object({}),
    int32: z.object({}),
    int64: z.object({}),
    int8U: z.object({}),
    int16U: z.object({}),
    int32U: z.object({}),
    int64U: z.object({}),
    float32: z.object({}),
    float64: z.object({}),
    dateTime: z.object({}),
    string: z.object({}),
    enum: enumSchema,
    bitmap: bitmapSchema,
  },
  "Modbus data type"
);

// Type exports for TypeScript inference
export type ModbusDataTypeInput = z.input<typeof modbusDataTypeSchema>;

// Validators
export function validateModbusDataType(dataType: ModbusDataType): ValidationResult<ModbusDataType> {
  const result = validateWithSchema(modbusDataTypeSchema, dataType);
  return result as ValidationResult<ModbusDataType>;
}
