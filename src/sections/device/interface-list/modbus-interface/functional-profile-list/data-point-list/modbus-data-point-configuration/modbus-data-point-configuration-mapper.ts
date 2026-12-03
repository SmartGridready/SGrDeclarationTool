import {
  ModbusDataPointConfiguration,
  ModbusDataPointAddress,
  ModbusDataPointRegisterType,
  RegisterType,
  BitRank,
} from "@/models/product/modbus-types";
import {
  getOptionalNumberValue,
  getFirstElement,
  hasValue,
  setOptionalField,
  Xml2JsObject,
  getRequiredNumberValue,
  getRequiredTypedValue,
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
      readAddress: getRequiredNumberValue(configurationXml, "readAddress"),
      writeAddress: getRequiredNumberValue(configurationXml, "writeAddress"),
    };
  }
  return { address: getRequiredNumberValue(configurationXml, "address") };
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
      readRegisterType: getRequiredTypedValue<RegisterType>(configurationXml, "readRegisterType"),
      writeRegisterType: getRequiredTypedValue<RegisterType>(configurationXml, "writeRegisterType"),
    };
  }
  return { registerType: getRequiredTypedValue<RegisterType>(configurationXml, "registerType") };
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
    numberOfRegisters: getRequiredNumberValue(configurationXml, "numberOfRegisters"),
  };

  // Map optional bitRank
  setOptionalField(
    configuration,
    "bitRank",
    getOptionalNumberValue(configurationXml, "bitRank") as BitRank | undefined
  );

  return configuration;
}
