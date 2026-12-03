import * as fs from "fs";
import * as path from "path";
import { z } from "zod";
import { DeviceFrame } from "@/models";
import { parseDevice } from "@/sections/device/device-mapper";
import { validateDeviceFrame } from "@/sections/device/device-schema";
import { formatFieldErrors } from "@/utils/validation-utils";
import {
  hexBinarySchema,
  parityParameterSchema,
  stopBitLengthParameterSchema,
  unsignedIntParameterSchema,
  xsdDateSchema,
} from "@/utils/xsd-schema-utils";
import { modbusDataTypeSchema } from "@/sections/device/interface-list/modbus-interface/functional-profile-list/data-point-list/modbus-data-point-configuration/modbus-data-type-schema";
import { modbusTcpSchema } from "@/sections/device/interface-list/modbus-interface/interface-description/modbus-tcp/modbus-tcp-schema";
import { modbusRtuSchema } from "@/sections/device/interface-list/modbus-interface/interface-description/modbus-rtu/modbus-rtu-schema";
import { responseQuerySchema } from "@/sections/shared/response-query/response-query-schema";
import { restApiServiceCallSchema } from "@/sections/shared/rest-api-service-call/rest-api-service-call-schema";
import { dataPointDescriptionSchema } from "@/sections/functional-profile/data-point-list/data-point-list-schema";
import { changeLogSchema } from "@/sections/shared/release-notes/release-notes-schema";

// Unit tests for the zod schemas: what they reject, and the field path of each error. The forms look errors up
// by these exact paths, so a wrong path means the error is never shown. These tests need no network access.

/** Returns the field paths with errors, in the dot/bracket notation the forms use; [] when valid. */
function errorPaths(schema: z.ZodType, value: unknown): string[] {
  const result = schema.safeParse(value);
  return result.success ? [] : Object.keys(formatFieldErrors(result.error));
}

describe("XSD simple types", () => {
  it.each([
    ["", true],
    ["00FF", true],
    ["0a1B", true],
    ["0xFF", false],
    ["F", false],
    ["0G", false],
  ])("hexBinary %p valid: %p", (value, valid) => {
    expect(hexBinarySchema.safeParse(value).success).toBe(valid);
  });

  it.each([
    ["502", true],
    ["{{tcp_port}}", true],
    ["", false],
    ["-1", false],
    ["1.5", false],
    ["{{}}", false],
  ])("unsignedIntParameter %p valid: %p", (value, valid) => {
    expect(unsignedIntParameterSchema("Port").safeParse(value).success).toBe(valid);
  });

  it.each([
    ["EVEN", true],
    ["{{serial_parity}}", true],
    ["2", true],
    ["even", false],
    ["MARK", false],
  ])("ParityParameter %p valid: %p", (value, valid) => {
    expect(parityParameterSchema.safeParse(value).success).toBe(valid);
  });

  it.each([
    ["1.5", true],
    ["0", true],
    ["1x5", false],
    ["3", false],
  ])("StopBitLengthParameter %p valid: %p", (value, valid) => {
    expect(stopBitLengthParameterSchema.safeParse(value).success).toBe(valid);
  });

  it.each([
    ["2024-01-31", true],
    ["2024-02-29", true],
    ["2000-02-29", true],
    ["2024-01-01Z", true],
    ["2024-01-01+01:00", true],
    ["2023-02-29", false],
    ["1900-02-29", false],
    ["2024-04-31", false],
    ["2024-13-01", false],
    ["2024-1-1", false],
    ["01.01.2024", false],
  ])("xs:date %p valid: %p", (value, valid) => {
    expect(xsdDateSchema.safeParse(value).success).toBe(valid);
  });
});

describe("Modbus schemas", () => {
  it("accepts an empty boolean or one of trueValue and falseValue", () => {
    expect(errorPaths(modbusDataTypeSchema, { boolean: {} })).toEqual([]);
    expect(errorPaths(modbusDataTypeSchema, { boolean: { trueValue: 1 } })).toEqual([]);
    expect(errorPaths(modbusDataTypeSchema, { boolean: { falseValue: 0 } })).toEqual([]);
  });

  it("rejects a boolean value outside unsignedShort and both values together", () => {
    expect(errorPaths(modbusDataTypeSchema, { boolean: { trueValue: 70000 } })).toEqual(["boolean.trueValue"]);
    expect(errorPaths(modbusDataTypeSchema, { boolean: { trueValue: 1, falseValue: 0 } })).toEqual([
      "boolean.falseValue",
    ]);
  });

  it("rejects a hexMask that is not hexBinary", () => {
    expect(
      errorPaths(modbusDataTypeSchema, { enum: { enumEntry: [{ literal: "A", ordinal: 0 }], hexMask: "0xFF" } })
    ).toEqual(["enum.hexMask"]);
    expect(errorPaths(modbusDataTypeSchema, { bitmap: { bitmapEntry: [{ literal: "A", hexMask: "0x01" }] } })).toEqual([
      "bitmap.bitmapEntry[0].hexMask",
    ]);
  });

  it("checks the TCP parameters against unsignedIntParameter", () => {
    const tcp = { address: "192.168.1.1", port: "502", slaveId: "{{slave_id}}" };
    expect(errorPaths(modbusTcpSchema, tcp)).toEqual([]);
    expect(errorPaths(modbusTcpSchema, { ...tcp, timeout: "" })).toEqual([]);
    expect(errorPaths(modbusTcpSchema, { ...tcp, timeout: "1000" })).toEqual([]);
    expect(errorPaths(modbusTcpSchema, { ...tcp, timeout: "{{timeout}}" })).toEqual([]);
    expect(errorPaths(modbusTcpSchema, { ...tcp, timeout: "ddd" })).toEqual(["timeout"]);
    expect(errorPaths(modbusTcpSchema, { ...tcp, port: "abc", timeout: "1s" })).toEqual(["port", "timeout"]);
  });

  it("checks the RTU parameters against their patterns", () => {
    const rtu = {
      slaveAddr: "{{slave_id}}",
      portName: "/dev/ttyUSB0",
      baudRateSelected: "19200",
      byteLenSelected: "8",
      paritySelected: "EVEN",
      stopBitLenSelected: "1",
      serialInterfaceCapability: {
        baudRatesSupported: ["19200"],
        byteLenSupported: ["8"],
        paritySupported: ["EVEN"],
        stopBitLenSupported: ["1"],
      },
    };
    expect(errorPaths(modbusRtuSchema, rtu)).toEqual([]);
    expect(
      errorPaths(modbusRtuSchema, {
        ...rtu,
        slaveAddr: "x",
        baudRateSelected: "19201",
        byteLenSelected: "9",
        paritySelected: "MARK",
        stopBitLenSelected: "3",
      })
    ).toEqual(["slaveAddr", "baudRateSelected", "byteLenSelected", "paritySelected", "stopBitLenSelected"]);
  });
});

describe("ResponseQuery schemas", () => {
  it("checks JMESPath mappings, which the previous union never did", () => {
    expect(
      errorPaths(responseQuerySchema, { queryType: "JMESPathMapping", jmesPathMappings: { mapping: [] } })
    ).toEqual(["jmesPathMappings.mapping"]);
    expect(
      errorPaths(responseQuerySchema, {
        queryType: "JMESPathMapping",
        jmesPathMappings: { mapping: [{ from: "", to: "b" }] },
      })
    ).toEqual(["jmesPathMappings.mapping[0].from"]);
  });

  it("reports a query type that does not match the query or the mappings on queryType", () => {
    expect(errorPaths(responseQuerySchema, { queryType: "JMESPathMapping", query: "a" })).toEqual(["queryType"]);
    expect(
      errorPaths(responseQuerySchema, {
        queryType: "JMESPathExpression",
        jmesPathMappings: { mapping: [{ from: "a", to: "b" }] },
      })
    ).toEqual(["queryType"]);
  });

  it("allows an empty query in messaging and requires a non-empty one in REST service calls", () => {
    const query = { queryType: "JMESPathExpression", query: "" };
    expect(errorPaths(responseQuerySchema, query)).toEqual([]);
    expect(errorPaths(restApiServiceCallSchema, { requestMethod: "GET", responseQuery: query })).toEqual([
      "responseQuery.query",
    ]);
  });

  it("accepts a REST request header list without headers (minOccurs=0)", () => {
    expect(errorPaths(restApiServiceCallSchema, { requestMethod: "GET", requestHeader: {} })).toEqual([]);
  });
});

describe("Functional profile data type", () => {
  const dataPoint = (dataType: unknown) => ({
    dataPointName: "dp",
    dataDirection: "R",
    presenceLevel: "M",
    dataType,
    unit: "NONE",
  });

  it("accepts every alternative of the choice", () => {
    expect(errorPaths(dataPointDescriptionSchema, dataPoint({ float64: {} }))).toEqual([]);
    expect(
      errorPaths(dataPointDescriptionSchema, dataPoint({ enum: { enumEntry: [{ literal: "A" }], hexMask: "0F" } }))
    ).toEqual([]);
    expect(errorPaths(dataPointDescriptionSchema, dataPoint({ bitmap: {} }))).toEqual([]);
    expect(
      errorPaths(
        dataPointDescriptionSchema,
        dataPoint({ json: { items: [{ key: "a", number: "" }, { items: [{ key: "b", date: "" }] }] } })
      )
    ).toEqual([]);
  });

  it("requires exactly one data type", () => {
    expect(errorPaths(dataPointDescriptionSchema, dataPoint({}))).toEqual(["dataType"]);
    expect(errorPaths(dataPointDescriptionSchema, dataPoint({ float64: {}, string: {} }))).toEqual(["dataType"]);
    expect(errorPaths(dataPointDescriptionSchema, dataPoint("float64"))).toEqual(["dataType"]);
  });

  it("validates enum, bitmap and JSON contents, which were not checked before", () => {
    expect(
      errorPaths(dataPointDescriptionSchema, dataPoint({ enum: { enumEntry: [{ literal: "" }], hexMask: "0xF" } }))
    ).toEqual(["dataType.enum.enumEntry[0].literal", "dataType.enum.hexMask"]);
    expect(errorPaths(dataPointDescriptionSchema, dataPoint({ bitmap: { bitmapEntry: [{ literal: "" }] } }))).toEqual([
      "dataType.bitmap.bitmapEntry[0].literal",
    ]);
    expect(
      errorPaths(
        dataPointDescriptionSchema,
        dataPoint({ json: { items: [{ key: "a" }, { name: "list", items: [{ key: "", string: "" }] }] } })
      )
    ).toEqual(["dataType.json.items[0].type", "dataType.json.items[1].items[0].key"]);
  });
});

describe("Change log date", () => {
  it("accepts xs:date values with a time zone and rejects impossible dates", () => {
    const entry = { version: "1.0", author: "a", comment: "c" };
    expect(errorPaths(changeLogSchema, { ...entry, date: "2024-01-01Z" })).toEqual([]);
    expect(errorPaths(changeLogSchema, { ...entry, date: "2024-02-30" })).toEqual(["date"]);
    expect(errorPaths(changeLogSchema, { ...entry, date: "" })).toEqual(["date"]);
  });
});

// The paths below are the ones the forms build; each test breaks a sample from public/ and checks that whole-document
// validation reports the error at exactly that path, so the form can show it.
describe("Form error paths", () => {
  const readSample = (name: string) =>
    fs.readFileSync(path.join(process.cwd(), "public", "ExtInterfaces", name), "utf-8");

  async function deviceErrorPaths(sample: string, breakIt: (device: DeviceFrame) => void): Promise<string[]> {
    const device = await parseDevice(readSample(sample));
    breakIt(device);
    return Object.keys(validateDeviceFrame(device).fieldErrors ?? {});
  }

  it("messaging response query, JMESPath mappings and value mapping", async () => {
    const paths = await deviceErrorPaths("SGr_00_mmmm_dddd_Shelly_HT_MQTT_V0.1.xml", (device) => {
      const configuration =
        device.interfaceList.messagingInterface!.functionalProfileList.functionalProfileListElement[0].dataPointList
          .dataPointListElement[0].messagingDataPointConfiguration;
      configuration.inMessage = {
        topic: "t",
        responseQuery: { queryType: "JMESPathMapping", jmesPathMappings: { mapping: [{ from: "", to: "b" }] } },
        valueMapping: { mapping: [{ genericValue: "", deviceValue: "1" }] },
      };
    });

    // ResponseQueryForm and JmesPathMappingForm get the prefix `${configuration}.inMessage.responseQuery`,
    // MessagingValueMappingForm gets `${configuration}.inMessage.valueMapping`
    const prefix =
      "interfaceList.messagingInterface.functionalProfileList.functionalProfileListElement[0]" +
      ".dataPointList.dataPointListElement[0].messagingDataPointConfiguration.inMessage";
    expect(paths).toEqual([
      `${prefix}.responseQuery.jmesPathMappings.mapping[0].from`,
      `${prefix}.valueMapping.mapping[0].genericValue`,
    ]);
  });

  it("REST service call lists", async () => {
    const paths = await deviceErrorPaths("SGr_00_0018_CLEMAP_EnergyMonitor_RestAPICloud_V1.1.xml", (device) => {
      const serviceCall =
        device.interfaceList.restApiInterface!.restApiInterfaceDescription.restApiBearer!.restApiServiceCall;
      serviceCall.requestHeader = {};
      serviceCall.requestQuery = { parameter: [] };
      serviceCall.responseQuery = { queryType: "JMESPathMapping", jmesPathMappings: { mapping: [] } };
    });

    // RestApiServiceCallForm's prefix is the service call; the REST response query form passes
    // `${prefix}.responseQuery` to JmesPathMappingForm
    const prefix = "interfaceList.restApiInterface.restApiInterfaceDescription.restApiBearer.restApiServiceCall";
    expect(paths).toEqual([`${prefix}.requestQuery.parameter`, `${prefix}.responseQuery.jmesPathMappings.mapping`]);
  });

  it("Modbus serial interface capability and master functions", async () => {
    const rtuPaths = await deviceErrorPaths("SGr_00_0014_0000_WAGO_SmartMeter_V0.3.xml", (device) => {
      const capability =
        device.interfaceList.modbusInterface!.modbusInterfaceDescription.modbusRtu!.serialInterfaceCapability;
      capability.baudRatesSupported = [];
      capability.stopBitLenSupported = ["7" as never];
    });
    const rtuPrefix = "interfaceList.modbusInterface.modbusInterfaceDescription.modbusRtu.serialInterfaceCapability";
    expect(rtuPaths).toEqual([`${rtuPrefix}.baudRatesSupported`, `${rtuPrefix}.stopBitLenSupported[0]`]);

    const masterPaths = await deviceErrorPaths("SGr_02_0033_0000_CTA_HeatPump_V1.0.0.xml", (device) => {
      device.interfaceList.modbusInterface!.modbusInterfaceDescription.masterFunctionsSupportedList!.masterFunctionsSupported =
        [];
    });
    expect(masterPaths).toEqual([
      "interfaceList.modbusInterface.modbusInterfaceDescription.masterFunctionsSupportedList.masterFunctionsSupported",
    ]);
  });

  it("product enum in a data point", async () => {
    const paths = await deviceErrorPaths("SGr_00_0016_dddd_ABB_B23_ModbusTCP_V0.4.xml", (device) => {
      device.interfaceList.modbusInterface!.functionalProfileList.functionalProfileListElement[0].dataPointList.dataPointListElement[0].dataPoint.dataType =
        { enum: { enumEntry: [{ literal: "" }], hexMask: "0xFF" } };
    });

    // DataPointBaseForm passes `${dataPoint}.dataPoint.dataType` to DataTypeProductEnumForm, which appends `.enum...`
    const prefix =
      "interfaceList.modbusInterface.functionalProfileList.functionalProfileListElement[0]" +
      ".dataPointList.dataPointListElement[0].dataPoint.dataType.enum";
    expect(paths).toEqual([`${prefix}.enumEntry[0].literal`, `${prefix}.hexMask`]);
  });
});
