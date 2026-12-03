import {
  FunctionalProfileDataPointList,
  FunctionalProfileDataPoint,
  DataDirectionFunctionalProfile,
  PresenceLevel,
  DataTypeFunctionalProfile,
  Units,
} from "@/models";
import {
  mapArray,
  mapOptionalArray,
  getStringValue,
  getTypedValue,
  getOptionalNumberValue,
  getFirstElement,
  getOptionalStringValue,
  mapSimpleDataType,
  setOptionalField,
  Xml2JsObject,
} from "@/utils/mapper-utils";
import { mapLegibleDescription } from "@/sections/shared/legible-description/legible-description-mapper";
import { mapAlternativeNames } from "@/sections/shared/alternative-names/alternative-names-mapper";
import { mapDynamicParameterList } from "@/sections/shared/dynamic-parameter-list/dynamic-parameter-list-mapper";
import { mapGenericAttributeList } from "@/sections/functional-profile/generic-attribute-list/generic-attribute-list-mapper";
import {
  EnumMapFunctionalProfile,
  EnumEntryRecordFunctionalProfile,
  BitmapFunctionalProfile,
  BitmapEntryFunctionalProfile,
  JSonOutputFunctionalProfile,
  JSonArrayOutputFunctionalProfile,
  JSonElemFunctionalProfile,
} from "@/models";

/**
 * Maps XML dataPointList to FunctionalProfileDataPointList model
 */
export function mapDataPointList(dataPointListXml: Xml2JsObject): FunctionalProfileDataPointList {
  return {
    dataPointListElement: mapArray(dataPointListXml, "dataPointListElement", mapDataPointElement),
  };
}

/**
 * Maps a single XML dataPointListElement to FunctionalProfileDataPoint model
 */
function mapDataPointElement(elementXml: Xml2JsObject): FunctionalProfileDataPoint {
  const dpXml = getFirstElement(elementXml, "dataPoint");

  if (!dpXml) {
    return {
      dataPoint: {
        dataPointName: "",
        dataDirection: "R",
        presenceLevel: "M",
        dataType: { float64: {} },
        unit: "NO_UNITS",
      },
    };
  }

  const dataPoint: FunctionalProfileDataPoint = {
    dataPoint: {
      dataPointName: getStringValue(dpXml, "dataPointName"),
      dataDirection: getTypedValue<DataDirectionFunctionalProfile>(dpXml, "dataDirection", "R"),
      presenceLevel: getTypedValue<PresenceLevel>(dpXml, "presenceLevel", "M"),
      dataType: mapDataType(getFirstElement(dpXml, "dataType")),
      unit: getTypedValue<Units>(dpXml, "unit", "NO_UNITS"),
    },
  };

  // Map optional arrayLength
  setOptionalField(dataPoint.dataPoint, "arrayLength", getOptionalNumberValue(dpXml, "arrayLength"));

  // Map optional alternativeNames
  const alternativeNamesXml = getFirstElement(dpXml, "alternativeNames");
  setOptionalField(
    dataPoint.dataPoint,
    "alternativeNames",
    alternativeNamesXml && mapAlternativeNames(alternativeNamesXml)
  );

  // Map optional legibleDescription
  if (dpXml.legibleDescription && Array.isArray(dpXml.legibleDescription) && dpXml.legibleDescription.length > 0) {
    const mappedLegibleDescription = mapLegibleDescription(dpXml.legibleDescription);
    setOptionalField(
      dataPoint.dataPoint,
      "legibleDescription",
      mappedLegibleDescription.length > 0 ? mappedLegibleDescription : undefined
    );
  }

  // Map optional parameterList
  const parameterListXml = getFirstElement(dpXml, "parameterList");
  setOptionalField(dataPoint.dataPoint, "parameterList", parameterListXml && mapDynamicParameterList(parameterListXml));

  // Map optional genericAttributeList at element level
  const genericAttributeListXml = getFirstElement(elementXml, "genericAttributeList");
  setOptionalField(
    dataPoint,
    "genericAttributeList",
    genericAttributeListXml && mapGenericAttributeList(genericAttributeListXml)
  );

  return dataPoint;
}

/**
 * Maps XML dataType to DataTypeFunctionalProfile
 * The XML structure uses nested elements like <float64 /> instead of a string value
 */
function mapDataType(dataTypeXml: Xml2JsObject | undefined): DataTypeFunctionalProfile {
  if (!dataTypeXml) {
    return { float64: {} };
  }

  // Check for enum, bitmap, or json first
  const enumXml = getFirstElement(dataTypeXml, "enum");
  if (enumXml) {
    return { enum: mapEnumDataType(enumXml) };
  }

  const bitmapXml = getFirstElement(dataTypeXml, "bitmap");
  if (bitmapXml) {
    return { bitmap: mapBitmapDataType(bitmapXml) };
  }

  // Check for json - it can be an empty element <json />
  // Empty elements are represented as arrays by xml2js (explicitArray: true)
  // getFirstElement returns undefined for empty arrays, so we check if the field exists
  if (dataTypeXml.json !== undefined) {
    const jsonXml = getFirstElement(dataTypeXml, "json");
    // For empty <json />, jsonXml will be undefined, but we still want to map it
    return { json: jsonXml ? mapJsonDataType(jsonXml) : {} };
  }

  // Map simple data types
  const typeMap: Record<string, DataTypeFunctionalProfile> = {
    boolean: { boolean: {} },
    int8: { int8: {} },
    int16: { int16: {} },
    int32: { int32: {} },
    int64: { int64: {} },
    int8U: { int8U: {} },
    int16U: { int16U: {} },
    int32U: { int32U: {} },
    int64U: { int64U: {} },
    float32: { float32: {} },
    float64: { float64: {} },
    dateTime: { dateTime: {} },
    string: { string: {} },
  };

  return mapSimpleDataType(dataTypeXml, typeMap, { float64: {} });
}

/**
 * Maps XML enum dataType to EnumMapFunctionalProfile model
 */
function mapEnumDataType(enumXml: Xml2JsObject): EnumMapFunctionalProfile {
  const enumMap: EnumMapFunctionalProfile = {};

  // Map optional fields
  setOptionalField(enumMap, "hexMask", getOptionalStringValue(enumXml, "hexMask"));
  setOptionalField(enumMap, "enumEntry", mapOptionalArray(enumXml, "enumEntry", mapEnumEntry));

  return enumMap;
}

/**
 * Maps XML enumEntry to EnumEntryRecordFunctionalProfile model
 */
function mapEnumEntry(entryXml: Xml2JsObject): EnumEntryRecordFunctionalProfile {
  const entry: EnumEntryRecordFunctionalProfile = {
    literal: getStringValue(entryXml, "literal"),
  };

  // Map optional description
  setOptionalField(entry, "description", getOptionalStringValue(entryXml, "description"));

  return entry;
}

/**
 * Maps XML bitmap dataType to BitmapFunctionalProfile model
 */
function mapBitmapDataType(bitmapXml: Xml2JsObject): BitmapFunctionalProfile {
  const bitmap: BitmapFunctionalProfile = {};

  // Map optional bitmapEntry array
  setOptionalField(bitmap, "bitmapEntry", mapOptionalArray(bitmapXml, "bitmapEntry", mapBitmapEntry));

  return bitmap;
}

/**
 * Maps XML bitmapEntry to BitmapEntryFunctionalProfile model
 */
function mapBitmapEntry(entryXml: Xml2JsObject): BitmapEntryFunctionalProfile {
  const entry: BitmapEntryFunctionalProfile = {
    literal: getStringValue(entryXml, "literal"),
  };

  // Map optional description
  setOptionalField(entry, "description", getOptionalStringValue(entryXml, "description"));

  return entry;
}

/**
 * Maps XML json dataType to JSonOutputFunctionalProfile model
 */
function mapJsonDataType(jsonXml: Xml2JsObject): JSonOutputFunctionalProfile {
  const jsonOutput: JSonOutputFunctionalProfile = {};

  setOptionalField(jsonOutput, "items", mapJsonItems(jsonXml));

  return jsonOutput;
}

/**
 * Maps the XSD choice `(array | elem)*` to the model's `items` list.
 *
 * xml2js groups children by element name, so the document order between `array` and `elem`
 * siblings is not available: elements are listed first, then arrays.
 * `items` children are still read because earlier versions of this tool exported that (non-XSD) element.
 */
function mapJsonItems(xml: Xml2JsObject): (JSonArrayOutputFunctionalProfile | JSonElemFunctionalProfile)[] | undefined {
  const items = [
    ...(mapOptionalArray(xml, "elem", mapJsonElement) ?? []),
    // An empty <array/> (no name, no children) is parsed as "" rather than an object
    ...((Array.isArray(xml.array) ? xml.array : []) as unknown[]).map((arrayXml) =>
      typeof arrayXml === "object" && arrayXml !== null ? mapJsonArray(arrayXml as Xml2JsObject) : {}
    ),
    ...(mapOptionalArray(xml, "items", mapLegacyJsonItem) ?? []),
  ];
  return items.length > 0 ? items : undefined;
}

/**
 * Maps an `items` element exported by earlier versions of this tool: an element has a key.
 */
function mapLegacyJsonItem(itemXml: Xml2JsObject): JSonArrayOutputFunctionalProfile | JSonElemFunctionalProfile {
  return itemXml.key !== undefined ? mapJsonElement(itemXml) : mapJsonArray(itemXml);
}

/**
 * Maps XML json array to JSonArrayOutputFunctionalProfile model
 */
function mapJsonArray(arrayXml: Xml2JsObject): JSonArrayOutputFunctionalProfile {
  const array: JSonArrayOutputFunctionalProfile = {};

  // Map optional fields
  setOptionalField(array, "name", getOptionalStringValue(arrayXml, "name"));
  setOptionalField(array, "items", mapJsonItems(arrayXml));

  return array;
}

/**
 * Maps XML json element to JSonElemFunctionalProfile model
 */
function mapJsonElement(elementXml: Xml2JsObject): JSonElemFunctionalProfile {
  const key = getStringValue(elementXml, "key");

  // Check which type it is (date, string, or number)
  if (elementXml.date !== undefined) {
    return { key, date: "" };
  }
  if (elementXml.number !== undefined) {
    return { key, number: "" };
  }
  // Default to string
  return { key, string: "" };
}
