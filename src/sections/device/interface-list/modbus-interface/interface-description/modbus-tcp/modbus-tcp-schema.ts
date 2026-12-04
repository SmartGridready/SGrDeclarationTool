import { z } from "zod";
import { ModbusTcp } from "@/models/product/modbus-types";
import { ValidationResult, validateWithSchema } from "@/utils/validation-utils";
import { unsignedIntParameterSchema } from "@/utils/xsd-schema-utils";

/**
 * Modbus TCP validation schemas and validators
 */

// IP address pattern from XSD: \d+\.\d+\.\d+\.\d+|\{\{.*\}\}
const IP_ADDRESS_PATTERN = /^(\d+\.\d+\.\d+\.\d+|\{\{.*\}\})$/;

export const modbusTcpSchema = z.object({
  port: unsignedIntParameterSchema("Port"),
  address: z
    .string({ message: "IP address is required" })
    .min(1, "IP address cannot be empty")
    .regex(IP_ADDRESS_PATTERN, "Must be a valid IP address (e.g., 192.168.1.1) or variable (e.g., {{ip}})"),
  slaveId: unsignedIntParameterSchema("Slave ID"),
  // minOccurs="0" in XSD; "" may remain in documents saved by earlier versions and is not exported
  timeout: z
    .string()
    .regex(/^(\{\{.+\}\}|\d+)?$/, "Timeout must be a non-negative integer or a variable (e.g. {{timeout}})")
    .optional(),
});

// Type exports for TypeScript inference
export type ModbusTcpInput = z.input<typeof modbusTcpSchema>;

// Validators
export function validateModbusTcp(tcp: ModbusTcp): ValidationResult<ModbusTcp> {
  const result = validateWithSchema(modbusTcpSchema, tcp);
  return result as ValidationResult<ModbusTcp>;
}
