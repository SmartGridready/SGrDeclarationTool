import { ModbusTcp, ModbusIpAddress } from "@/models/product/modbus-types";
import { UnsignedIntParameter } from "@/models/generic";
import { getOptionalStringValue, getStringValue, Xml2JsObject } from "@/utils/mapper-utils";

/**
 * Maps XML modbusTcp to ModbusTcp model
 */
export function mapModbusTcp(modbusTcpXml: Xml2JsObject | undefined): ModbusTcp {
  if (!modbusTcpXml) {
    throw new Error("modbusTcp is required");
  }

  return {
    port: getStringValue(modbusTcpXml, "port") as UnsignedIntParameter,
    address: getStringValue(modbusTcpXml, "address") as ModbusIpAddress,
    slaveId: getStringValue(modbusTcpXml, "slaveId") as UnsignedIntParameter,
    // Optional: an absent or empty element maps to undefined, so no empty <timeout/> is exported
    timeout: getOptionalStringValue(modbusTcpXml, "timeout") as UnsignedIntParameter | undefined,
  };
}
