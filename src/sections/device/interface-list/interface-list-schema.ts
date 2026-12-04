import { z } from "zod";
import { InterfaceList } from "@/models/product/product";
import { ValidationResult, choiceSchema, validateWithSchema } from "@/utils/validation-utils";
import { modbusInterfaceSchema } from "./modbus-interface/modbus-interface-schema";
import { restApiInterfaceSchema } from "./rest-api-interface/rest-api-interface-schema";
import { messagingInterfaceSchema } from "./messaging-interface/messaging-interface-schema";
import { contactInterfaceSchema } from "./contact-interface/contact-interface-schema";
import { genericInterfaceSchema } from "./generic-interface/generic-interface-schema";

/**
 * Interface List validation schemas and validators
 * Supports modbusInterface OR restApiInterface OR messagingInterface OR contactInterface OR genericInterface (union type)
 */

// XSD choice: exactly one interface
export const interfaceListSchema = choiceSchema(
  {
    modbusInterface: modbusInterfaceSchema,
    restApiInterface: restApiInterfaceSchema,
    messagingInterface: messagingInterfaceSchema,
    contactInterface: contactInterfaceSchema,
    genericInterface: genericInterfaceSchema,
  },
  "Interface"
);

// Type exports for TypeScript inference
export type InterfaceListInput = z.input<typeof interfaceListSchema>;

// Validators
export function validateInterfaceList(interfaceList: InterfaceList): ValidationResult<InterfaceList> {
  const result = validateWithSchema(interfaceListSchema, interfaceList);
  return result as ValidationResult<InterfaceList>;
}
