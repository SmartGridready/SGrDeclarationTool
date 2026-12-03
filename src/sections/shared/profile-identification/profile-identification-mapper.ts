import { FunctionalProfileIdentification, FunctionalProfileCategory, LevelOfOperation, VersionNumber } from "@/models";
import {
  getStringValue,
  getFirstElement,
  Xml2JsObject,
  getRequiredTypedValue,
  getRequiredNumberValue,
} from "@/utils/mapper-utils";

/**
 * Maps XML functionalProfileIdentification to FunctionalProfileIdentification model
 */
export function mapProfileIdentification(identificationXml: Xml2JsObject | undefined): FunctionalProfileIdentification {
  const identification: FunctionalProfileIdentification = {
    specificationOwnerIdentification: getStringValue(identificationXml, "specificationOwnerIdentification"),
    functionalProfileCategory: getRequiredTypedValue<FunctionalProfileCategory>(
      identificationXml,
      "functionalProfileCategory"
    ),
    functionalProfileType: getStringValue(identificationXml, "functionalProfileType"),
    levelOfOperation: getRequiredTypedValue<LevelOfOperation>(identificationXml, "levelOfOperation"),
    versionNumber: mapVersionNumber(getFirstElement(identificationXml, "versionNumber")),
  };

  return identification;
}

/**
 * Maps XML versionNumber to VersionNumber model
 */
function mapVersionNumber(versionNumberXml: Xml2JsObject | undefined): VersionNumber {
  if (!versionNumberXml) {
    return {
      primaryVersionNumber: 0,
      secondaryVersionNumber: 0,
      subReleaseVersionNumber: 0,
    };
  }

  return {
    primaryVersionNumber: getRequiredNumberValue(versionNumberXml, "primaryVersionNumber"),
    secondaryVersionNumber: getRequiredNumberValue(versionNumberXml, "secondaryVersionNumber"),
    subReleaseVersionNumber: getRequiredNumberValue(versionNumberXml, "subReleaseVersionNumber"),
  };
}
