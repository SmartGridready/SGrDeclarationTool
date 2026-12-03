import {
  ModbusDataPointConfiguration,
  ModbusDataPointAddress,
  ModbusDataPointRegisterType,
  RegisterType,
  BitRank,
} from "@/models/product/modbus-types";
import {
  getNumberValue,
  getOptionalNumberValue,
  getTypedValue,
  getFirstElement,
  hasValue,
  setOptionalField,
  Xml2JsObject,
} from "@/utils/mapper-utils";
import { mapModbusDataType } from "./modbus-data-type-mapper";

/**
 * Maps the XSD choice `address | (readAddress, writeAddress)`.
 */
function mapAddress(configurationXml: Xml2JsObject): ModbusDataPointAddress {
  if (
    !hasValue(configurationXml, "address") &&
    (hasValue(configurationXml, "readAddress") || hasValue(configurationXml, "writeAddress"))
  ) {
    return {
      readAddress: getNumberValue(configurationXml, "readAddress", 0),
      writeAddress: getNumberValue(configurationXml, "writeAddress", 0),
    };
  }
  return { address: getNumberValue(configurationXml, "address", 0) };
}

/**
 * Maps the XSD choice `registerType | (readRegisterType, writeRegisterType)`.
 */
function mapRegisterType(configurationXml: Xml2JsObject): ModbusDataPointRegisterType {
  if (
    !hasValue(configurationXml, "registerType") &&
    (hasValue(configurationXml, "readRegisterType") || hasValue(configurationXml, "writeRegisterType"))
  ) {
    return {
      readRegisterType: getTypedValue<RegisterType>(configurationXml, "readRegisterType", "HoldRegister"),
      writeRegisterType: getTypedValue<RegisterType>(configurationXml, "writeRegisterType", "HoldRegister"),
    };
  }
  return { registerType: getTypedValue<RegisterType>(configurationXml, "registerType", "HoldRegister") };
}

/**
 * Maps XML modbusDataPointConfiguration to ModbusDataPointConfiguration model
 */
export function mapModbusDataPointConfiguration(
  configurationXml: Xml2JsObject | undefined
): ModbusDataPointConfiguration {
  if (!configurationXml) {
    throw new Error("modbusDataPointConfiguration is required");
  }

  const modbusDataTypeXml = getFirstElement(configurationXml, "modbusDataType");
  if (!modbusDataTypeXml) {
    throw new Error("modbusDataType is required in modbusDataPointConfiguration");
  }

  const configuration: ModbusDataPointConfiguration = {
    modbusDataType: mapModbusDataType(modbusDataTypeXml),
    ...mapAddress(configurationXml),
    ...mapRegisterType(configurationXml),
    numberOfRegisters: getNumberValue(configurationXml, "numberOfRegisters", 1),
  };

  // Map optional bitRank
  setOptionalField(
    configuration,
    "bitRank",
    getOptionalNumberValue(configurationXml, "bitRank") as BitRank | undefined
  );

  return configuration;
}
