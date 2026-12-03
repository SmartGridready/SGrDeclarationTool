import { z } from "zod";
import { ModbusDataPointConfiguration, REGISTER_TYPE_VALUES } from "@/models/product/modbus-types";
import { ValidationResult, validateWithSchema } from "@/utils/validation-utils";
import { modbusDataTypeSchema } from "./modbus-data-type-schema";

/**
 * Modbus Data Point Configuration validation schemas and validators
 */

// Extract enum values from constants
const REGISTER_TYPE_VALUES_ARRAY = REGISTER_TYPE_VALUES as unknown as [string, ...string[]];

const addressSchema = (label: string) =>
  z
    .number()
    .int()
    .nonnegative({ message: `${label} must be non-negative` });
const registerTypeSchema = (label: string) => z.enum(REGISTER_TYPE_VALUES_ARRAY, { message: `${label} is required` });

/**
 * Checks one XSD choice between a single element and a pair of read/write elements.
 * The fields are optional in the object schema; this adds an issue on the field that is missing or not allowed.
 */
function refineChoice(
  value: Record<string, unknown>,
  ctx: z.RefinementCtx,
  single: string,
  read: string,
  write: string,
  label: string
) {
  const hasSingle = value[single] !== undefined;
  const hasRead = value[read] !== undefined;
  const hasWrite = value[write] !== undefined;

  if (hasSingle) {
    for (const field of [read, write]) {
      if (value[field] !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `${field} cannot be combined with ${single}`,
        });
      }
    }
    return;
  }
  if (!hasRead && !hasWrite) {
    ctx.addIssue({ code: "custom", path: [single], message: `${label} is required` });
    return;
  }
  if (!hasRead) {
    ctx.addIssue({ code: "custom", path: [read], message: `Read ${label.toLowerCase()} is required` });
  }
  if (!hasWrite) {
    ctx.addIssue({ code: "custom", path: [write], message: `Write ${label.toLowerCase()} is required` });
  }
}

export const modbusDataPointConfigurationSchema = z
  .object({
    modbusDataType: modbusDataTypeSchema,
    // XSD choice: address | (readAddress, writeAddress)
    address: addressSchema("Address").optional(),
    readAddress: addressSchema("Read address").optional(),
    writeAddress: addressSchema("Write address").optional(),
    bitRank: z.number().int().min(0).max(15).optional(),
    // XSD choice: registerType | (readRegisterType, writeRegisterType)
    registerType: registerTypeSchema("Register type").optional(),
    readRegisterType: registerTypeSchema("Read register type").optional(),
    writeRegisterType: registerTypeSchema("Write register type").optional(),
    numberOfRegisters: z
      .number({ message: "Number of registers is required" })
      .int()
      .positive({ message: "Number of registers must be positive" }),
  })
  .superRefine((value, ctx) => {
    refineChoice(value, ctx, "address", "readAddress", "writeAddress", "Address");
    refineChoice(value, ctx, "registerType", "readRegisterType", "writeRegisterType", "Register type");
  });

// Type exports for TypeScript inference
export type ModbusDataPointConfigurationInput = z.input<typeof modbusDataPointConfigurationSchema>;

// Validators
export function validateModbusDataPointConfiguration(
  configuration: ModbusDataPointConfiguration
): ValidationResult<ModbusDataPointConfiguration> {
  const result = validateWithSchema(modbusDataPointConfigurationSchema, configuration);
  return result as ValidationResult<ModbusDataPointConfiguration>;
}
