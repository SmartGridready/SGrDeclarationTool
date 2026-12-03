import { z } from "zod";
import {
  FunctionalProfileDataPoint,
  FunctionalProfileDataPointList,
  DATA_DIRECTION_FUNCTIONAL_PROFILE_VALUES,
  PRESENCE_LEVEL_VALUES,
  UNITS_VALUES,
} from "@/models";
import { legibleDescriptionSchema } from "@/sections/shared/legible-description/legible-description-schema";
import { alternativeNamesSchema } from "@/sections/shared/alternative-names/alternative-names-schema";
import { dynamicParameterListSchema } from "@/sections/shared/dynamic-parameter-list/dynamic-parameter-list-schema";
import { ValidationResult, choiceSchema, validateWithSchema } from "@/utils/validation-utils";
import { SIMPLE_DATA_TYPE_SCHEMAS } from "@/sections/shared/data-type-product/data-type-product-schema";
import { hexBinarySchema } from "@/utils/xsd-schema-utils";

/**
 * Generic Attribute List validation schemas (for data points)
 */
const genericAttributeFunctionalProfileSchema = z.object({
  name: z.string({ message: "Name is required" }).min(1, "Name cannot be empty"),
});

// Note: genericAttributeListElement has minOccurs="1" maxOccurs="unbounded" in XSD
const genericAttributeListFunctionalProfileSchema = z.object({
  genericAttributeListElement: z
    .array(genericAttributeFunctionalProfileSchema)
    .min(1, "At least one generic attribute is required"),
});

/**
 * Data Point List validation schemas
 */

const DATA_DIRECTION_VALUES = DATA_DIRECTION_FUNCTIONAL_PROFILE_VALUES as unknown as [string, ...string[]];
const PRESENCE_LEVEL_VALUES_ARRAY = PRESENCE_LEVEL_VALUES as unknown as [string, ...string[]];
const UNIT_VALUES = UNITS_VALUES as unknown as [string, ...string[]];

/**
 * Checks an XSD choice whose alternatives are the keys of an object: exactly one of `keys` must be present.
 * The issue is reported at `path`, relative to the object.
 */
function requireExactlyOne(
  value: Record<string, unknown>,
  ctx: z.RefinementCtx,
  keys: readonly string[],
  label: string,
  path: string[] = []
) {
  const present = keys.filter((key) => value[key] !== undefined);
  if (present.length !== 1) {
    ctx.addIssue({
      code: "custom",
      path,
      message: present.length === 0 ? `${label} is required` : `Only one ${label.toLowerCase()} can be set`,
    });
  }
}

// EnumMapFunctionalProfile: enumEntry (0..n), hexMask?
const enumMapFunctionalProfileSchema = z.object({
  enumEntry: z
    .array(
      z.object({
        literal: z.string({ message: "Literal is required" }).min(1, "Literal cannot be empty"),
        description: z.string().optional(),
      })
    )
    .optional(),
  hexMask: hexBinarySchema.optional(),
});

// BitmapFunctionalProfile: bitmapEntry (0..n)
const bitmapFunctionalProfileSchema = z.object({
  bitmapEntry: z
    .array(
      z.object({
        literal: z.string({ message: "Literal is required" }).min(1, "Literal cannot be empty"),
        description: z.string().optional(),
      })
    )
    .optional(),
});

/**
 * JSON items: the XSD choice `(array | elem)*`, held in the model as one `items` list.
 * An element has a key and one of date, string or number; an array has an optional name and nested items.
 * One object schema with a refinement is used instead of a union, so issues keep the path of the field concerned.
 */
const JSON_ELEMENT_TYPES = ["date", "string", "number"] as const;

type JsonItemInput = {
  key?: string;
  date?: "";
  string?: "";
  number?: "";
  name?: string;
  items?: JsonItemInput[];
};

const jsonItemSchema: z.ZodType<JsonItemInput> = z.lazy(() =>
  z
    .object({
      key: z.string().min(1, "Key cannot be empty").optional(),
      date: z.literal("").optional(),
      string: z.literal("").optional(),
      number: z.literal("").optional(),
      name: z.string().optional(),
      items: z.array(jsonItemSchema).optional(),
    })
    .superRefine((item, ctx) => {
      if (item.key !== undefined) {
        // The JSON form shows the element type as a "type" field
        requireExactlyOne(item, ctx, JSON_ELEMENT_TYPES, "Element type", ["type"]);
        for (const field of ["name", "items"] as const) {
          if (item[field] !== undefined) {
            ctx.addIssue({ code: "custom", path: [field], message: `A JSON element cannot have ${field}` });
          }
        }
      } else {
        for (const field of JSON_ELEMENT_TYPES) {
          if (item[field] !== undefined) {
            ctx.addIssue({ code: "custom", path: ["key"], message: "Key is required" });
            break;
          }
        }
      }
    })
);

const jsonOutputFunctionalProfileSchema = z.object({
  items: z.array(jsonItemSchema).optional(),
});

// DataTypeFunctionalProfile: the XSD choice enum | bitmap | json | one of the simple data types
const dataTypeFunctionalProfileSchema = choiceSchema(
  {
    ...SIMPLE_DATA_TYPE_SCHEMAS,
    enum: enumMapFunctionalProfileSchema,
    bitmap: bitmapFunctionalProfileSchema,
    json: jsonOutputFunctionalProfileSchema,
  },
  "Data type"
);

// Data Point Description Schema
export const dataPointDescriptionSchema = z.object({
  dataPointName: z.string({ message: "Data point name is required" }).min(1, "Data point name cannot be empty"),
  dataDirection: z.enum(DATA_DIRECTION_VALUES, {
    message: "Data direction is required",
  }),
  presenceLevel: z.enum(PRESENCE_LEVEL_VALUES_ARRAY, {
    message: "Presence level is required",
  }),
  dataType: dataTypeFunctionalProfileSchema,
  unit: z.enum(UNIT_VALUES, {
    message: "Unit is required",
  }),
  arrayLength: z.number().int().positive().optional(),
  legibleDescription: z.array(legibleDescriptionSchema).max(4).optional(),
  alternativeNames: alternativeNamesSchema.optional(),
  parameterList: dynamicParameterListSchema.optional(),
});

// Functional Profile Data Point Schema
export const functionalProfileDataPointSchema = z.object({
  dataPoint: dataPointDescriptionSchema,
  genericAttributeList: genericAttributeListFunctionalProfileSchema.optional(),
});

// Data Point List Schema
// Note: maxOccurs="unbounded" with no minOccurs (defaults to 1) in XSD
export const dataPointListSchema = z.object({
  dataPointListElement: z.array(functionalProfileDataPointSchema).min(1, "At least one data point is required"),
});

// Type exports
export type DataPointDescriptionInput = z.input<typeof dataPointDescriptionSchema>;
export type FunctionalProfileDataPointInput = z.input<typeof functionalProfileDataPointSchema>;
export type DataPointListInput = z.input<typeof dataPointListSchema>;

// Validators
export function validateDataPoint(dataPoint: FunctionalProfileDataPoint): ValidationResult<FunctionalProfileDataPoint> {
  const result = validateWithSchema(functionalProfileDataPointSchema, dataPoint);
  return result as ValidationResult<FunctionalProfileDataPoint>;
}

export function validateDataPointList(
  dataPointList: FunctionalProfileDataPointList
): ValidationResult<FunctionalProfileDataPointList> {
  const result = validateWithSchema(dataPointListSchema, dataPointList);
  return result as ValidationResult<FunctionalProfileDataPointList>;
}
