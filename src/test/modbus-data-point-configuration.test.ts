import { parseStringPromise } from "xml2js";
import { ModbusDataPointConfiguration } from "@/models/product/modbus-types";
import { DeviceFrame } from "@/models";
import { mapModbusDataPointConfiguration } from "@/sections/device/interface-list/modbus-interface/functional-profile-list/data-point-list/modbus-data-point-configuration/modbus-data-point-configuration-mapper";
import { buildModbusDataPointConfiguration } from "@/sections/device/interface-list/modbus-interface/functional-profile-list/data-point-list/modbus-data-point-configuration/modbus-data-point-configuration-builder";
import { validateModbusDataPointConfiguration } from "@/sections/device/interface-list/modbus-interface/functional-profile-list/data-point-list/modbus-data-point-configuration/modbus-data-point-configuration-schema";
import { createModbusDataPointConfigurationSlice } from "@/sections/device/interface-list/modbus-interface/functional-profile-list/data-point-list/modbus-data-point-configuration/modbus-data-point-configuration-slice";

// Unit tests for the XSD choices address | (readAddress, writeAddress) and
// registerType | (readRegisterType, writeRegisterType). They need no network access.

async function parseConfiguration(innerXml: string) {
  const parsed = await parseStringPromise(`<modbusDataPointConfiguration>${innerXml}</modbusDataPointConfiguration>`, {
    explicitArray: true,
    trim: true,
  });
  return mapModbusDataPointConfiguration(parsed.modbusDataPointConfiguration);
}

describe("ModbusDataPointConfiguration read/write addressing", () => {
  it("maps and builds a single address and register type", async () => {
    const configuration = await parseConfiguration(
      "<modbusDataType><int16/></modbusDataType><address>10</address><registerType>HoldRegister</registerType><numberOfRegisters>1</numberOfRegisters>"
    );

    expect(configuration).toMatchObject({ address: 10, registerType: "HoldRegister" });
    expect(configuration).not.toHaveProperty("readAddress");
    expect(Object.keys(buildModbusDataPointConfiguration(configuration))).toEqual([
      "modbusDataType",
      "address",
      "registerType",
      "numberOfRegisters",
    ]);
  });

  it("maps and builds separate read and write addresses and register types in XSD order", async () => {
    const configuration = await parseConfiguration(
      "<modbusDataType><int16/></modbusDataType><readAddress>10</readAddress><writeAddress>20</writeAddress>" +
        "<bitRank>3</bitRank><readRegisterType>InputRegister</readRegisterType>" +
        "<writeRegisterType>HoldRegister</writeRegisterType><numberOfRegisters>1</numberOfRegisters>"
    );

    expect(configuration).toMatchObject({
      readAddress: 10,
      writeAddress: 20,
      bitRank: 3,
      readRegisterType: "InputRegister",
      writeRegisterType: "HoldRegister",
    });
    expect(configuration).not.toHaveProperty("address");
    expect(configuration).not.toHaveProperty("registerType");

    const xml = buildModbusDataPointConfiguration(configuration);
    expect(Object.keys(xml)).toEqual([
      "modbusDataType",
      "readAddress",
      "writeAddress",
      "bitRank",
      "readRegisterType",
      "writeRegisterType",
      "numberOfRegisters",
    ]);
    expect(xml.readAddress).toEqual([10]);
    expect(xml.writeRegisterType).toEqual(["HoldRegister"]);
  });

  it("allows mixing a single address with separate register types", async () => {
    const configuration = await parseConfiguration(
      "<modbusDataType><int16/></modbusDataType><address>5</address><readRegisterType>InputRegister</readRegisterType>" +
        "<writeRegisterType>HoldRegister</writeRegisterType><numberOfRegisters>2</numberOfRegisters>"
    );

    expect(validateModbusDataPointConfiguration(configuration).success).toBe(true);
    expect(Object.keys(buildModbusDataPointConfiguration(configuration))).toEqual([
      "modbusDataType",
      "address",
      "readRegisterType",
      "writeRegisterType",
      "numberOfRegisters",
    ]);
  });

  it("reports a missing write address on its own field path", () => {
    const configuration = {
      modbusDataType: { int16: {} },
      readAddress: 1,
      registerType: "HoldRegister",
      numberOfRegisters: 1,
    } as unknown as ModbusDataPointConfiguration;

    const result = validateModbusDataPointConfiguration(configuration);
    expect(result.success).toBe(false);
    expect(result.errors?.issues.map((issue) => issue.path.join("."))).toEqual(["writeAddress"]);
  });

  it("rejects a single address combined with read/write addresses", () => {
    const configuration = {
      modbusDataType: { int16: {} },
      address: 1,
      readAddress: 1,
      writeAddress: 2,
      registerType: "HoldRegister",
      numberOfRegisters: 1,
    } as unknown as ModbusDataPointConfiguration;

    const result = validateModbusDataPointConfiguration(configuration);
    expect(result.success).toBe(false);
    expect(result.errors?.issues.map((issue) => issue.path.join("."))).toEqual(["readAddress", "writeAddress"]);
  });

  it("switches modes in the store and keeps the current values", () => {
    const state = {
      device: {
        interfaceList: {
          modbusInterface: {
            functionalProfileList: {
              functionalProfileListElement: [
                {
                  dataPointList: {
                    dataPointListElement: [
                      {
                        modbusDataPointConfiguration: {
                          modbusDataType: { int16: {} },
                          address: 7,
                          registerType: "InputRegister",
                          numberOfRegisters: 1,
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        },
      } as unknown as DeviceFrame,
    };
    const slice = createModbusDataPointConfigurationSlice<typeof state>((fn) => fn(state));
    const configuration = () =>
      state.device.interfaceList.modbusInterface!.functionalProfileList.functionalProfileListElement[0].dataPointList
        .dataPointListElement[0].modbusDataPointConfiguration as unknown as Record<string, unknown>;

    slice.setAddressMode(0, 0, "readWrite");
    slice.setRegisterTypeMode(0, 0, "readWrite");
    slice.updateWriteAddress(0, 0, 8);
    slice.updateWriteRegisterType(0, 0, "HoldRegister");
    expect(configuration()).toEqual({
      modbusDataType: { int16: {} },
      readAddress: 7,
      writeAddress: 8,
      readRegisterType: "InputRegister",
      writeRegisterType: "HoldRegister",
      numberOfRegisters: 1,
    });

    slice.setAddressMode(0, 0, "common");
    slice.setRegisterTypeMode(0, 0, "common");
    expect(configuration()).toEqual({
      modbusDataType: { int16: {} },
      address: 7,
      registerType: "InputRegister",
      numberOfRegisters: 1,
    });
  });
});
