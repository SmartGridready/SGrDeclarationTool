import { RestApiDataPointConfiguration, RestApiServiceCall } from "@/models/product/rest-api-types";
import { wrapInArray } from "@/utils/builder-utils";
import { buildRestApiServiceCall } from "@/sections/shared/rest-api-service-call/rest-api-service-call-builder";
import { validateRestApiDataPointConfiguration } from "./rest-api-data-point-configuration-schema";
import { getConfigurationType } from "./rest-api-data-point-configuration-utils";

/**
 * Builds XML object for restApiDataPointConfiguration from RestApiDataPointConfiguration model
 * @throws Error if required fields are missing
 */
export function buildRestApiDataPointConfiguration(
  configuration: RestApiDataPointConfiguration | undefined
): Record<string, unknown> | undefined {
  if (!configuration) {
    return undefined;
  }

  // Validate using validation layer
  const validation = validateRestApiDataPointConfiguration(configuration);
  if (!validation.success) {
    const firstError = validation.errors?.issues[0];
    const errorMessage = firstError?.message || "Validation failed for REST API data point configuration";
    throw new Error(errorMessage);
  }

  const configurationXml: Record<string, unknown> = {
    dataType: wrapInArray(configuration.dataType),
  };
  const configurationType = getConfigurationType(configuration);
  // The service calls, read loosely: which of them form the configuration is decided by configurationType
  const serviceCalls = configuration as {
    restApiServiceCall?: RestApiServiceCall;
    restApiWriteServiceCall?: RestApiServiceCall;
    restApiReadServiceCall?: RestApiServiceCall;
  };

  // Build single service call configuration
  if (configurationType === "single" && serviceCalls.restApiServiceCall) {
    const serviceCallXml = buildRestApiServiceCall(serviceCalls.restApiServiceCall);
    if (serviceCallXml) {
      configurationXml.restApiServiceCall = wrapInArray(serviceCallXml);
    }
    return configurationXml;
  }

  // Build write-read service call configuration
  if (configurationType === "writeRead" && serviceCalls.restApiWriteServiceCall) {
    const writeServiceCallXml = buildRestApiServiceCall(serviceCalls.restApiWriteServiceCall);
    if (writeServiceCallXml) {
      configurationXml.restApiWriteServiceCall = wrapInArray(writeServiceCallXml);
    }

    // Include optional read service call
    if (serviceCalls.restApiReadServiceCall) {
      const readServiceCallXml = buildRestApiServiceCall(serviceCalls.restApiReadServiceCall);
      if (readServiceCallXml) {
        configurationXml.restApiReadServiceCall = wrapInArray(readServiceCallXml);
      }
    }
    return configurationXml;
  }

  // Build read-write service call configuration
  if (configurationType === "readWrite" && serviceCalls.restApiReadServiceCall) {
    const readServiceCallXml = buildRestApiServiceCall(serviceCalls.restApiReadServiceCall);
    if (readServiceCallXml) {
      configurationXml.restApiReadServiceCall = wrapInArray(readServiceCallXml);
    }

    // Include optional write service call
    if (serviceCalls.restApiWriteServiceCall) {
      const writeServiceCallXml = buildRestApiServiceCall(serviceCalls.restApiWriteServiceCall);
      if (writeServiceCallXml) {
        configurationXml.restApiWriteServiceCall = wrapInArray(writeServiceCallXml);
      }
    }
    return configurationXml;
  }

  return configurationXml;
}
