import { ContactInterfaceDescription } from "@/models/product/contact-interface";
import { Xml2JsObject, getRequiredNumberValue } from "@/utils/mapper-utils";

/**
 * Maps XML contactInterfaceDescription to ContactInterfaceDescription model
 */
export function mapContactInterfaceDescription(descriptionXml: Xml2JsObject | undefined): ContactInterfaceDescription {
  if (!descriptionXml) {
    throw new Error("contactInterfaceDescription is required");
  }

  const description: ContactInterfaceDescription = {
    numberOfContacts: getRequiredNumberValue(descriptionXml, "numberOfContacts"),
    contactStabilisationTimeMs: getRequiredNumberValue(descriptionXml, "contactStabilisationTimeMs"),
  };

  return description;
}
