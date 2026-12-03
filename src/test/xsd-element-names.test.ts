import * as fs from "fs";
import * as path from "path";
import { parseDevice } from "@/sections/device/device-mapper";
import { buildDeviceToXml } from "@/sections/device/device-builder";
import { parseFunctionalProfile } from "@/sections/functional-profile/functional-profile-mapper";
import { buildFunctionalProfileToXml } from "@/sections/functional-profile/functional-profile-builder";

// Element names and order that the XSD requires but the library declarations do not use, so the
// library round-trip tests cannot catch them. Each case injects the construct into a sample from public/,
// round-trips it, and checks the exported XML. These tests need no network access.
//
// Set XSD_EXPORT_DIR to also write the exported documents to disk, e.g. to validate them against the XSD.

function readSample(relativePath: string): string {
  return fs.readFileSync(path.join(process.cwd(), "public", relativePath), "utf-8");
}

function replaceOnce(xml: string, search: string | RegExp, replacement: string): string {
  const result = xml.replace(search, replacement);
  expect(result).not.toBe(xml);
  return result;
}

function exportForValidation(name: string, xml: string) {
  const dir = process.env.XSD_EXPORT_DIR;
  if (dir) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${name}.xml`), xml);
  }
}

/** Removes whitespace between tags so that element sequences can be matched with simple patterns. */
function compact(xml: string): string {
  return xml.replace(/>\s+</g, "><");
}

describe("XSD element names and order", () => {
  it("imports and exports the messaging filter as xpapathFilter (the XSD's spelling)", async () => {
    const filterXml =
      "<filter><xpapathFilter><query>/a/b</query><matchesRegex>^1$</matchesRegex></xpapathFilter></filter>";
    const input = replaceOnce(
      readSample("ExtInterfaces/SGr_00_mmmm_dddd_Shelly_HT_MQTT_V0.1.xml"),
      /(<inMessage>\s*<topic>[^<]*<\/topic>)/,
      `$1${filterXml}`
    );

    const exported = await buildDeviceToXml(await parseDevice(input));
    exportForValidation("messaging-xpapath-filter", exported);

    expect(compact(exported)).toContain(filterXml);
    expect(exported).not.toContain("<xpathFilter>");
  });

  it("still imports xpathFilter written by earlier versions of this tool", async () => {
    const input = replaceOnce(
      readSample("ExtInterfaces/SGr_00_mmmm_dddd_Shelly_HT_MQTT_V0.1.xml"),
      /(<inMessage>\s*<topic>[^<]*<\/topic>)/,
      "$1<filter><xpathFilter><query>/a</query><matchesRegex>x</matchesRegex></xpathFilter></filter>"
    );

    const exported = compact(await buildDeviceToXml(await parseDevice(input)));

    expect(exported).toContain("<xpapathFilter><query>/a</query><matchesRegex>x</matchesRegex></xpapathFilter>");
  });

  it("exports modbusAttributes of a Modbus functional profile before its dataPointList", async () => {
    const input = replaceOnce(
      readSample("ExtInterfaces/SGr_00_0016_dddd_ABB_B23_ModbusTCP_V0.4.xml"),
      /(<\/functionalProfile>\s*)(<dataPointList>)/,
      "$1<modbusAttributes><pollingLatencyMs>500</pollingLatencyMs></modbusAttributes>$2"
    );

    const exported = await buildDeviceToXml(await parseDevice(input));
    exportForValidation("modbus-functional-profile-attributes", exported);

    expect(compact(exported)).toMatch(
      /<\/functionalProfile>(<genericAttributeList>.*?<\/genericAttributeList>)?<modbusAttributes><pollingLatencyMs>500<\/pollingLatencyMs><\/modbusAttributes><dataPointList>/
    );
  });

  it("exports the hexMask of a functional profile enum after its entries", async () => {
    const input = replaceOnce(
      readSample("FuncProfiles/FP_SGr_EVSE_EVSEState_m_1.0.xml"),
      "</enum>",
      "<hexMask>0F</hexMask></enum>"
    );

    const exported = await buildFunctionalProfileToXml(await parseFunctionalProfile(input));
    exportForValidation("functional-profile-enum-hexmask", exported);

    expect(compact(exported)).toMatch(/<\/enumEntry><hexMask>0F<\/hexMask><\/enum>/);
  });

  it("imports and exports functional profile JSON as array and elem children", async () => {
    const jsonXml =
      "<json>" +
      "<elem><key>id</key><string/></elem>" +
      "<array><name>values</name><elem><key>value</key><number/></elem><array/></array>" +
      "<elem><key>timestamp</key><date/></elem>" +
      "</json>";
    const input = replaceOnce(
      readSample("FuncProfiles/FP_SGr_HeatPumpControl_EnergyMonitor_m_1.0.xml"),
      /<dataType>\s*<float64\/>\s*<\/dataType>/,
      `<dataType>${jsonXml}</dataType>`
    );

    const profile = await parseFunctionalProfile(input);
    const dataType = profile.dataPointList!.dataPointListElement[0].dataPoint.dataType;
    // xml2js groups children by name, so elements come before arrays
    expect(dataType).toEqual({
      json: {
        items: [
          { key: "id", string: "" },
          { key: "timestamp", date: "" },
          { name: "values", items: [{ key: "value", number: "" }, {}] },
        ],
      },
    });

    const exported = await buildFunctionalProfileToXml(profile);
    exportForValidation("functional-profile-json", exported);

    expect(compact(exported)).toContain(
      "<json>" +
        "<elem><key>id</key><string/></elem>" +
        "<elem><key>timestamp</key><date/></elem>" +
        "<array><name>values</name><elem><key>value</key><number/></elem><array/></array>" +
        "</json>"
    );
    expect(exported).not.toContain("<items>");
  });

  it("still imports JSON items written by earlier versions of this tool", async () => {
    const input = replaceOnce(
      readSample("FuncProfiles/FP_SGr_HeatPumpControl_EnergyMonitor_m_1.0.xml"),
      /<dataType>\s*<float64\/>\s*<\/dataType>/,
      "<dataType><json><items><key>id</key><string/></items><items><name>list</name></items></json></dataType>"
    );

    const profile = await parseFunctionalProfile(input);

    expect(profile.dataPointList!.dataPointListElement[0].dataPoint.dataType).toEqual({
      json: { items: [{ key: "id", string: "" }, { name: "list" }] },
    });
  });

  it("does not export an empty Modbus TCP timeout", async () => {
    const input = readSample("ExtInterfaces/SGr_00_0016_dddd_ABB_B23_ModbusTCP_V0.4.xml");
    expect(input).not.toContain("<timeout>");

    const device = await parseDevice(input);
    expect(device.interfaceList.modbusInterface?.modbusInterfaceDescription.modbusTcp?.timeout).toBeUndefined();
    expect(await buildDeviceToXml(device)).not.toMatch(/<timeout\s*\/>|<timeout><\/timeout>/);
  });
});
