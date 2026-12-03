import { ScalingFactor } from "@/models/generic";
import { Xml2JsObject, getRequiredNumberValue } from "@/utils/mapper-utils";

/**
 * Maps XML scalingFactor to ScalingFactor model
 */
export function mapScalingFactor(scalingFactorXml: Xml2JsObject | undefined): ScalingFactor {
  if (!scalingFactorXml) {
    throw new Error("scalingFactor is required");
  }

  return {
    multiplicator: getRequiredNumberValue(scalingFactorXml, "multiplicator"),
    powerof10: getRequiredNumberValue(scalingFactorXml, "powerof10"),
  };
}
