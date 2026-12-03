import { z } from "zod";
import { DATA_TYPE_CHOICE_VALUES } from "@/models";
import { choiceSchema } from "@/utils/validation-utils";
import { enumMapProductSchema } from "./enum/enum-schema";
import { bitmapProductSchema } from "./bitmap/bitmap-schema";

/**
 * Data Type Product validation schemas
 * Based on BaseTypes.xsd: DataTypeProduct is a choice of enum, bitmap, json, or primitive types
 */
/** Schemas for the simple data types of the XSD group sgr:DataType, which are all empty elements. */
export const SIMPLE_DATA_TYPE_SCHEMAS = Object.fromEntries(
  DATA_TYPE_CHOICE_VALUES.map((typeName) => [typeName, z.object({})])
) as Record<(typeof DATA_TYPE_CHOICE_VALUES)[number], z.ZodObject>;

export const dataTypeProductSchema = choiceSchema(
  {
    ...SIMPLE_DATA_TYPE_SCHEMAS,
    enum: enumMapProductSchema, // EnumMapProduct: requires at least one enumEntry
    bitmap: bitmapProductSchema, // BitmapProduct: requires at least one bitmapEntry
    json: z.literal(""), // EmptyValue: must be empty string per XSD
  },
  "Data type"
);
