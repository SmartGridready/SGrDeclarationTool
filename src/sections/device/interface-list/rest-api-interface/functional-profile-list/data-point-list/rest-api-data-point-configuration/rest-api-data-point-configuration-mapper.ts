import { RestApiDataPointConfiguration, RestApiDataType } from "@/models/product/rest-api-types";
import { getRequiredTypedValue, getFirstElement, Xml2JsObject } from "@/utils/mapper-utils";
import { mapRestApiServiceCall } from "@/sections/shared/rest-api-service-call/rest-api-service-call-mapper";

const SERVICE_CALL_KEYS = ["restApiServiceCall", "restApiWriteServiceCall", "restApiReadServiceCall"] as const;

/**
 * Maps XML restApiDataPointConfiguration to RestApiDataPointConfiguration model.
 *
 * The service calls are added in XML order: with both a write and a read call, the order of the keys is what tells
 * Write-Read from Read-Write (see getConfigurationType). A configuration without any service call is kept, so that
 * validation reports the missing call instead of the import silently dropping the configuration.
 */
export function mapRestApiDataPointConfiguration(
  configurationXml: Xml2JsObject | undefined
): RestApiDataPointConfiguration | undefined {
  if (!configurationXml) {
    return undefined;
  }

  const config: Record<string, unknown> = {
    dataType: getRequiredTypedValue<RestApiDataType>(configurationXml, "dataType"),
  };

  // xml2js keeps the XML order of the element names as the order of the object's keys
  for (const key of Object.keys(configurationXml)) {
    if ((SERVICE_CALL_KEYS as readonly string[]).includes(key)) {
      config[key] = mapRestApiServiceCall(getFirstElement(configurationXml, key));
    }
  }

  return config as unknown as RestApiDataPointConfiguration;
}
