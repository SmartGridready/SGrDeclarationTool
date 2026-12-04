/** @jest-environment node */
import { parseDevice } from "@/sections/device/device-mapper";
import { buildDeviceToXml } from "@/sections/device/device-builder";
import { parseFunctionalProfile } from "@/sections/functional-profile/functional-profile-mapper";
import { buildFunctionalProfileToXml } from "@/sections/functional-profile/functional-profile-builder";
import { getElement, normalizeXml, readFixture, replaceElement, validateAgainstXsd } from "./support/xml-test-utils";

// Element names and forms beyond the fixtures, which fixture-round-trip.test.ts already checks: documents written
// by earlier versions of this tool (non-XSD names), and edge cases the fixtures cannot contain.

const MESSAGING = "device/messaging.xml";
const FUNCTIONAL_PROFILE = "functional-profile/full.xml";

/** The JSON data type of the "Json" data point in the functional profile fixture */
const JSON_DATA_POINT = "<dataPointName>Json</dataPointName>";

describe("XSD element names", () => {
  it("imports xpathFilter written by earlier versions of this tool and exports it as xpapathFilter", async () => {
    const legacy = readFixture(MESSAGING).replace(/xpapathFilter>/g, "xpathFilter>");

    const exported = await buildDeviceToXml(await parseDevice(legacy));

    expect(normalizeXml(exported)).toEqual(normalizeXml(readFixture(MESSAGING)));
  });

  it("imports JSON items written by earlier versions of this tool and exports them as elem and array", async () => {
    const legacyJson = "<json><items><key>id</key><string/></items><items><name>list</name></items></json>";
    const input = replaceElement(readFixture(FUNCTIONAL_PROFILE), "json", legacyJson, JSON_DATA_POINT);

    const profile = await parseFunctionalProfile(input);
    const dataPoint = profile.dataPointList!.dataPointListElement.find((p) => p.dataPoint.dataPointName === "Json")!;
    expect(dataPoint.dataPoint.dataType).toEqual({ json: { items: [{ key: "id", string: "" }, { name: "list" }] } });

    const exported = await buildFunctionalProfileToXml(profile);
    expect(normalizeXml(getElement(exported, "json", JSON_DATA_POINT))).toEqual(
      normalizeXml("<json><elem><key>id</key><string/></elem><array><name>list</name></array></json>")
    );
    expect(await validateAgainstXsd(exported)).toEqual([]);
  });

  it("keeps an empty JSON array", async () => {
    const json = "<json><elem><key>id</key><string/></elem><array/></json>";
    const input = replaceElement(readFixture(FUNCTIONAL_PROFILE), "json", json, JSON_DATA_POINT);

    const exported = await buildFunctionalProfileToXml(await parseFunctionalProfile(input));

    expect(normalizeXml(exported)).toEqual(normalizeXml(input));
  });

  it("does not export an empty Modbus TCP timeout, which earlier versions of this tool stored", async () => {
    const device = await parseDevice(readFixture("device/modbus-tcp.xml"));
    device.interfaceList.modbusInterface!.modbusInterfaceDescription.modbusTcp!.timeout = "";

    const exported = await buildDeviceToXml(device);

    expect(exported).not.toContain("<timeout");
    expect(await validateAgainstXsd(exported)).toEqual([]);
  });
});
