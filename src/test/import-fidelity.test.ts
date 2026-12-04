import { produce } from "immer";
import { DeviceFrame, FunctionalProfileFrame } from "@/models";
import { RestApiDataPoint } from "@/models/product/rest-api-interface";
import { parseDevice } from "@/sections/device/device-mapper";
import { validateDeviceFrame } from "@/sections/device/device-schema";
import { parseFunctionalProfile } from "@/sections/functional-profile/functional-profile-mapper";
import { validateFunctionalProfileFrame } from "@/sections/functional-profile/functional-profile-schema";
import {
  createRestApiDataPointConfigurationSlice,
  getConfigurationType,
} from "@/sections/device/interface-list/rest-api-interface/functional-profile-list/data-point-list/rest-api-data-point-configuration/rest-api-data-point-configuration-slice";
import { readFixture, removeElement } from "./support/xml-test-utils";

// Imports must keep what the XML says: missing required values stay empty (validation then reports them) instead of
// being replaced by defaults, and REST service calls keep their alternative. The round trip of the complete
// documents is tested in fixture-round-trip.test.ts.

const REST_FIXTURE = "device/rest-api.xml";
const REST_DATA_POINTS = "interfaceList.restApiInterface.functionalProfileList.functionalProfileListElement[0]";

const errorPaths = (device: DeviceFrame) => Object.keys(validateDeviceFrame(device).fieldErrors ?? {});
const profileErrorPaths = (profile: FunctionalProfileFrame) =>
  Object.keys(validateFunctionalProfileFrame(profile).fieldErrors ?? {});

/** The data point with the given name in the REST fixture, and its field path */
function restDataPoint(device: DeviceFrame, name: string): { dataPoint: RestApiDataPoint; path: string } {
  const dataPoints =
    device.interfaceList.restApiInterface!.functionalProfileList.functionalProfileListElement[0].dataPointList!
      .dataPointListElement;
  const index = dataPoints.findIndex((dataPoint) => dataPoint.dataPoint.dataPointName === name);
  if (index === -1) throw new Error(`Data point ${name} not found`);
  return { dataPoint: dataPoints[index], path: `${REST_DATA_POINTS}.dataPointList.dataPointListElement[${index}]` };
}

const dataPointAnchor = (name: string) => `<dataPointName>${name}</dataPointName>`;

describe("REST data point configuration type", () => {
  it.each([
    ["Single", "single"],
    ["WriteRead", "writeRead"],
    ["WriteOnly", "writeRead"],
    ["ReadWrite", "readWrite"],
    ["ReadOnly", "readWrite"],
  ])("imports %s as %s", async (name, type) => {
    const device = await parseDevice(readFixture(REST_FIXTURE));
    expect(getConfigurationType(restDataPoint(device, name).dataPoint.restApiDataPointConfiguration)).toBe(type);
  });

  it("keeps both calls when switching between Read-Write and Write-Read", async () => {
    const device = await parseDevice(readFixture(REST_FIXTURE));
    let state = { dataPoint: restDataPoint(device, "ReadWrite").dataPoint };
    const slice = createRestApiDataPointConfigurationSlice<typeof state>(
      (fn) => (state = produce(state, fn)),
      (s) => s.dataPoint
    );
    const { restApiReadServiceCall, restApiWriteServiceCall } = state.dataPoint.restApiDataPointConfiguration as {
      restApiReadServiceCall: unknown;
      restApiWriteServiceCall: unknown;
    };

    slice.setConfigurationType("writeRead");
    const config = state.dataPoint.restApiDataPointConfiguration!;
    expect(getConfigurationType(config)).toBe("writeRead");
    expect(config).toMatchObject({ restApiReadServiceCall, restApiWriteServiceCall });

    slice.setConfigurationType("readWrite");
    expect(getConfigurationType(state.dataPoint.restApiDataPointConfiguration)).toBe("readWrite");
    expect(state.dataPoint.restApiDataPointConfiguration).toMatchObject({
      restApiReadServiceCall,
      restApiWriteServiceCall,
    });
  });

  it("keeps a service call without request method and reports it", async () => {
    // The first request method after the data point name is the one of its read call
    const xml = removeElement(readFixture(REST_FIXTURE), "requestMethod", dataPointAnchor("ReadWrite"));
    const device = await parseDevice(xml);
    const { dataPoint, path } = restDataPoint(device, "ReadWrite");

    expect(getConfigurationType(dataPoint.restApiDataPointConfiguration)).toBe("readWrite");
    expect(errorPaths(device)).toEqual([`${path}.restApiDataPointConfiguration.restApiReadServiceCall.requestMethod`]);
  });
});

describe("Missing required values stay empty", () => {
  it("device category, data direction and unit", async () => {
    let xml = readFixture(REST_FIXTURE);
    xml = removeElement(xml, "deviceCategory");
    xml = removeElement(xml, "dataDirection", dataPointAnchor("Single"));
    xml = removeElement(xml, "unit", dataPointAnchor("Single"));
    const device = await parseDevice(xml);
    const { path } = restDataPoint(device, "Single");

    expect(device.deviceInformation.deviceCategory).toBeUndefined();
    expect(errorPaths(device).sort()).toEqual(
      ["deviceInformation.deviceCategory", `${path}.dataPoint.dataDirection`, `${path}.dataPoint.unit`].sort()
    );
  });

  it("REST data type", async () => {
    const xml = removeElement(readFixture(REST_FIXTURE), "dataType", "<restApiDataPointConfiguration>");
    const device = await parseDevice(xml);
    const { path } = restDataPoint(device, "Single");

    expect(errorPaths(device)).toEqual([`${path}.restApiDataPointConfiguration.dataType`]);
  });

  it("functional profile data point data type, presence level and release state", async () => {
    let xml = readFixture("functional-profile/full.xml");
    xml = removeElement(xml, "state");
    xml = removeElement(xml, "presenceLevel", dataPointAnchor("AllFields"));
    xml = removeElement(xml, "dataType", dataPointAnchor("AllFields"));
    const profile = await parseFunctionalProfile(xml);

    const dataPoint = "dataPointList.dataPointListElement[0].dataPoint";
    expect(profileErrorPaths(profile).sort()).toEqual(
      ["releaseNotes.state", `${dataPoint}.dataType`, `${dataPoint}.presenceLevel`].sort()
    );
  });
});
