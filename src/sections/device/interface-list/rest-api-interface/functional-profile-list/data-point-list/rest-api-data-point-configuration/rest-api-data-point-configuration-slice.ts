import { RestApiDataPointConfiguration, RestApiDataType, RestApiServiceCall } from "@/models/product/rest-api-types";
import { ConfigType, getConfigurationType } from "./rest-api-data-point-configuration-utils";
import { RestApiDataPoint } from "@/models/product/rest-api-interface";
import { createSingleServiceCallSlice, SingleServiceCallSlice } from "./single-service-call/single-service-call-slice";
import {
  createWriteReadServiceCallSlice,
  WriteReadServiceCallSlice,
} from "./write-read-service-call/write-read-service-call-slice";
import {
  createReadWriteServiceCallSlice,
  ReadWriteServiceCallSlice,
} from "./read-write-service-call/read-write-service-call-slice";

export { CONFIG_TYPE_VALUES, getConfigurationType } from "./rest-api-data-point-configuration-utils";
export type { ConfigType } from "./rest-api-data-point-configuration-utils";

export interface RestApiDataPointConfigurationSlice
  extends SingleServiceCallSlice,
    WriteReadServiceCallSlice,
    ReadWriteServiceCallSlice {
  // Configuration management
  addConfiguration: () => void;
  removeConfiguration: () => void;
  updateDataType: (dataType: RestApiDataType) => void;
  setConfigurationType: (configType: ConfigType) => void;
}

/**
 * Creates a REST API data point configuration slice.
 *
 * @param set - The Zustand set function
 * @param getDataPoint - Function to get the RestApiDataPoint
 */
export function createRestApiDataPointConfigurationSlice<TState>(
  set: (fn: (state: TState) => void) => void,
  getDataPoint: (state: TState) => RestApiDataPoint | undefined
): RestApiDataPointConfigurationSlice {
  const getConfig = (state: TState): RestApiDataPointConfiguration | undefined =>
    getDataPoint(state)?.restApiDataPointConfiguration;

  // Create sub-slices
  const singleServiceCallSlice = createSingleServiceCallSlice(set, getConfig);
  const writeReadServiceCallSlice = createWriteReadServiceCallSlice(set, getConfig);
  const readWriteServiceCallSlice = createReadWriteServiceCallSlice(set, getConfig);

  return {
    // Spread all sub-slice actions
    ...singleServiceCallSlice,
    ...writeReadServiceCallSlice,
    ...readWriteServiceCallSlice,

    addConfiguration: () =>
      set((state) => {
        const dataPoint = getDataPoint(state);
        if (dataPoint && !dataPoint.restApiDataPointConfiguration) {
          // Default to single service call configuration
          dataPoint.restApiDataPointConfiguration = {
            dataType: "JSON_object",
            restApiServiceCall: {
              requestMethod: "GET",
            },
          };
        }
      }),

    removeConfiguration: () =>
      set((state) => {
        const dataPoint = getDataPoint(state);
        if (dataPoint) {
          dataPoint.restApiDataPointConfiguration = undefined;
        }
      }),

    updateDataType: (dataType) =>
      set((state) => {
        const config = getConfig(state);
        if (config) {
          config.dataType = dataType;
        }
      }),

    setConfigurationType: (configType) =>
      set((state) => {
        const dataPoint = getDataPoint(state);
        const config = getConfig(state);
        if (!dataPoint || !config) return;

        const currentType = getConfigurationType(config);
        if (currentType === configType) return;

        // Preserve dataType when switching
        const dataType = config.dataType;

        // Between write-read and read-write, keep the existing service calls: only the primary changes
        const { restApiWriteServiceCall: writeCall, restApiReadServiceCall: readCall } = config as {
          restApiWriteServiceCall?: RestApiServiceCall;
          restApiReadServiceCall?: RestApiServiceCall;
        };

        switch (configType) {
          case "single":
            dataPoint.restApiDataPointConfiguration = {
              dataType,
              restApiServiceCall: {
                requestMethod: "GET",
              },
            };
            break;
          case "writeRead":
            // Key order matters: the first service call is the primary one (see getConfigurationType)
            dataPoint.restApiDataPointConfiguration = {
              dataType,
              restApiWriteServiceCall: writeCall ?? { requestMethod: "POST" },
              ...(readCall && { restApiReadServiceCall: readCall }),
            };
            break;
          case "readWrite":
            dataPoint.restApiDataPointConfiguration = {
              dataType,
              restApiReadServiceCall: readCall ?? { requestMethod: "GET" },
              ...(writeCall && { restApiWriteServiceCall: writeCall }),
            };
            break;
        }
      }),
  };
}
