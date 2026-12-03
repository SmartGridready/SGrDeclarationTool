import * as fs from "fs";
import * as path from "path";
import { produce } from "immer";
import { DeviceFrame, FunctionalProfileFrame } from "@/models";
import { RestApiDataPoint } from "@/models/product/rest-api-interface";
import { parseDevice } from "@/sections/device/device-mapper";
import { validateDeviceFrame } from "@/sections/device/device-schema";
import { buildDeviceToXml } from "@/sections/device/device-builder";
import { parseFunctionalProfile } from "@/sections/functional-profile/functional-profile-mapper";
import { validateFunctionalProfileFrame } from "@/sections/functional-profile/functional-profile-schema";
import {
  createRestApiDataPointConfigurationSlice,
  getConfigurationType,
} from "@/sections/device/interface-list/rest-api-interface/functional-profile-list/data-point-list/rest-api-data-point-configuration/rest-api-data-point-configuration-slice";

// Imports must keep what the XML says: missing required values stay empty (validation then reports them) instead of
// being replaced by defaults, and REST service calls keep their alternative. These tests need no network access.

const readSample = (folder: string, name: string) =>
  fs.readFileSync(path.join(process.cwd(), "public", folder, name), "utf-8");

/** Removes the first occurrence of `<tag>…</tag>` after `after` (or from the start). */
function removeElement(xml: string, tag: string, after = ""): string {
  const start = xml.indexOf(`<${tag}>`, after ? xml.indexOf(after) : 0);
  if (start === -1) throw new Error(`<${tag}> not found`);
  const end = xml.indexOf(`</${tag}>`, start) + `</${tag}>`.length;
  return xml.slice(0, start) + xml.slice(end);
}

const errorPaths = (device: DeviceFrame) => Object.keys(validateDeviceFrame(device).fieldErrors ?? {});
const profileErrorPaths = (profile: FunctionalProfileFrame) =>
  Object.keys(validateFunctionalProfileFrame(profile).fieldErrors ?? {});

const REST_SAMPLE = "SGr_01_mmmm_dddd_Shelly_1_RestAPILocal_V0.1.xml"; // one Read-Write data point
const REST_DATA_POINT =
  "interfaceList.restApiInterface.functionalProfileList.functionalProfileListElement[0]" +
  ".dataPointList.dataPointListElement[0]";

const restDataPoint = (device: DeviceFrame) =>
  device.interfaceList.restApiInterface!.functionalProfileList.functionalProfileListElement[0].dataPointList!
    .dataPointListElement[0];

describe("REST data point configuration type", () => {
  it("imports read before write as Read-Write and exports it in that order", async () => {
    const device = await parseDevice(readSample("ExtInterfaces", REST_SAMPLE));
    const config = restDataPoint(device).restApiDataPointConfiguration;

    expect(getConfigurationType(config)).toBe("readWrite");
    const xml = await buildDeviceToXml(device);
    expect(xml.indexOf("<restApiReadServiceCall>")).toBeLessThan(xml.indexOf("<restApiWriteServiceCall>"));
  });

  it("imports write before read as Write-Read", async () => {
    const xml = readSample("ExtInterfaces", REST_SAMPLE);
    const read = xml.slice(xml.indexOf("<restApiReadServiceCall>"), xml.indexOf("<restApiWriteServiceCall>"));
    const swapped = xml.replace(read, "").replace("</restApiWriteServiceCall>", `</restApiWriteServiceCall>${read}`);

    const device = await parseDevice(swapped);
    expect(getConfigurationType(restDataPoint(device).restApiDataPointConfiguration)).toBe("writeRead");
  });

  it("keeps both calls when switching between Read-Write and Write-Read", async () => {
    const device = await parseDevice(readSample("ExtInterfaces", REST_SAMPLE));
    let state = { dataPoint: restDataPoint(device) as RestApiDataPoint };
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
    const xml = removeElement(readSample("ExtInterfaces", REST_SAMPLE), "requestMethod", "<restApiReadServiceCall>");
    const device = await parseDevice(xml);

    expect(getConfigurationType(restDataPoint(device).restApiDataPointConfiguration)).toBe("readWrite");
    expect(errorPaths(device)).toEqual([
      `${REST_DATA_POINT}.restApiDataPointConfiguration.restApiReadServiceCall.requestMethod`,
    ]);
  });
});

describe("Missing required values stay empty", () => {
  it("device category, data direction and unit", async () => {
    let xml = readSample("ExtInterfaces", REST_SAMPLE);
    xml = removeElement(xml, "deviceCategory");
    xml = removeElement(xml, "dataDirection", "<dataPointListElement>");
    xml = removeElement(xml, "unit", "<dataPointListElement>");
    const device = await parseDevice(xml);

    expect(device.deviceInformation.deviceCategory).toBeUndefined();
    expect(errorPaths(device)).toEqual(
      expect.arrayContaining([
        "deviceInformation.deviceCategory",
        `${REST_DATA_POINT}.dataPoint.dataDirection`,
        `${REST_DATA_POINT}.dataPoint.unit`,
      ])
    );
    expect(errorPaths(device)).toHaveLength(3);
  });

  it("REST data type", async () => {
    const xml = removeElement(readSample("ExtInterfaces", REST_SAMPLE), "dataType", "<restApiDataPointConfiguration>");
    const device = await parseDevice(xml);
    expect(errorPaths(device)).toEqual([`${REST_DATA_POINT}.restApiDataPointConfiguration.dataType`]);
  });

  it("functional profile data point data type, presence level and release state", async () => {
    let xml = readSample("FuncProfiles", "FP_0_0001_40_4_0.2_EnergyMonitor.xml");
    xml = removeElement(xml, "state");
    xml = removeElement(xml, "presenceLevel", "<dataPointListElement>");
    xml = removeElement(xml, "dataType", "<dataPointListElement>");
    const profile = await parseFunctionalProfile(xml);

    const dataPoint = "dataPointList.dataPointListElement[0].dataPoint";
    expect(profileErrorPaths(profile).sort()).toEqual(
      ["releaseNotes.state", `${dataPoint}.dataType`, `${dataPoint}.presenceLevel`].sort()
    );
  });
});

describe("Empty data type elements", () => {
  it("keeps an empty <enum/> and <bitmap/> instead of turning them into float64", async () => {
    let xml = readSample("FuncProfiles", "FP_0_0001_40_4_0.2_EnergyMonitor.xml");
    const first = xml.indexOf("<dataType>", xml.indexOf("<dataPointListElement>"));
    const firstEnd = xml.indexOf("</dataType>", first);
    xml = xml.slice(0, first) + "<dataType><enum/></dataType>" + xml.slice(firstEnd + "</dataType>".length);
    const second = xml.indexOf("<dataType>", xml.indexOf("<dataPointListElement>", first + 1));
    const secondEnd = xml.indexOf("</dataType>", second);
    xml = xml.slice(0, second) + "<dataType><bitmap/></dataType>" + xml.slice(secondEnd + "</dataType>".length);

    const profile = await parseFunctionalProfile(xml);
    const [dp1, dp2] = profile.dataPointList!.dataPointListElement;
    expect(dp1.dataPoint.dataType).toHaveProperty("enum");
    expect(dp2.dataPoint.dataType).toHaveProperty("bitmap");
    expect(profileErrorPaths(profile)).toEqual([]);
  });
});
