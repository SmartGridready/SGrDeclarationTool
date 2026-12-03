import { RestApiDataPointConfiguration } from "@/models/product/rest-api-types";

/**
 * The three alternatives of the XSD choice in RestApiDataPointConfiguration:
 * - single:    restApiServiceCall
 * - writeRead: restApiWriteServiceCall, restApiReadServiceCall?
 * - readWrite: restApiReadServiceCall, restApiWriteServiceCall?
 */
export const CONFIG_TYPE_VALUES = ["single", "writeRead", "readWrite"] as const;
export type ConfigType = (typeof CONFIG_TYPE_VALUES)[number];

/**
 * Determines which alternative a configuration uses.
 *
 * With both a write and a read call, the two alternatives differ only in which call comes first. The model keeps
 * that order as the order of its keys: the mapper inserts them in XML order, adding the optional call appends it,
 * and immer and the JSON in localStorage preserve key order.
 *
 * This is the only place that decides the type: the mapper, builder, slices and forms all rely on it.
 */
export function getConfigurationType(config: RestApiDataPointConfiguration | undefined): ConfigType | undefined {
  if (!config) return undefined;
  const fields = config as unknown as Record<string, unknown>;
  if (fields.restApiServiceCall !== undefined) return "single";

  const presentKeys = Object.keys(fields).filter((key) => fields[key] !== undefined);
  const writeIndex = presentKeys.indexOf("restApiWriteServiceCall");
  const readIndex = presentKeys.indexOf("restApiReadServiceCall");
  if (writeIndex === -1 && readIndex === -1) return undefined;
  if (readIndex === -1) return "writeRead";
  if (writeIndex === -1) return "readWrite";
  return writeIndex < readIndex ? "writeRead" : "readWrite";
}
