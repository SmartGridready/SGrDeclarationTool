"use client";

import { FormSection } from "@/components/forms/form-section";
import { FormGroup } from "@/components/forms/form-group";
import { InputField } from "@/components/forms/input-field";
import { SelectField } from "@/components/forms/select-field";
import { useDeviceValidation } from "@/hooks/use-validation";
import {
  ModbusAccessMode,
  ModbusDataPointConfiguration,
  RegisterType,
  REGISTER_TYPE_VALUES,
} from "@/models/product/modbus-types";
import { createFormOptions } from "@/utils/form-options-utils";
import {
  getModbusDataTypeStringValue,
  createModbusDataTypeFromString,
  isModbusBooleanDataType,
  isModbusEnumDataType,
  isModbusBitmapDataType,
  MODBUS_DATA_TYPE_OPTIONS,
} from "./modbus-data-type-utils";
import { ModbusDataPointConfigurationSlice } from "./modbus-data-point-configuration-slice";
import { ModbusDataPointEnumForm } from "./data-types/enum/enum-form";
import { ModbusDataPointBitmapForm } from "./data-types/bitmap/bitmap-form";
import { ModbusDataPointBooleanForm } from "./data-types/boolean/boolean-form";

interface ModbusDataPointConfigurationFormProps {
  functionalProfileIndex: number;
  dataPointIndex: number;
  configuration: ModbusDataPointConfiguration | undefined;
  actions: ModbusDataPointConfigurationSlice;
  fieldPathPrefix: string;
}

const REGISTER_TYPE_OPTIONS = createFormOptions(REGISTER_TYPE_VALUES);

const ACCESS_MODE_OPTIONS: { value: ModbusAccessMode; label: string }[] = [
  { value: "common", label: "Same for read and write" },
  { value: "readWrite", label: "Separate read and write" },
];

export function ModbusDataPointConfigurationForm({
  functionalProfileIndex,
  dataPointIndex,
  configuration,
  actions,
  fieldPathPrefix,
}: ModbusDataPointConfigurationFormProps) {
  const { getError } = useDeviceValidation();

  const isAdded = !!configuration;
  const modbusDataType = configuration?.modbusDataType;

  // Fields of the XSD choices `address | (readAddress, writeAddress)` and
  // `registerType | (readRegisterType, writeRegisterType)`
  const renderAddressField = (label: string, name: string, value: number, onChange: (value: number) => void) => (
    <InputField
      label={label}
      name={`${fieldPathPrefix}-${name}`}
      type="number"
      value={value?.toString() ?? ""}
      onChange={(input) => onChange(input ? parseInt(input, 10) : 0)}
      placeholder="Enter register address"
      required={true}
      error={getError(`${fieldPathPrefix}.${name}`)}
    />
  );

  const renderRegisterTypeField = (
    label: string,
    name: string,
    value: RegisterType,
    onChange: (value: RegisterType) => void
  ) => (
    <SelectField
      label={label}
      name={`${fieldPathPrefix}-${name}`}
      options={REGISTER_TYPE_OPTIONS}
      value={value ?? ""}
      onChange={(input) => onChange(input as RegisterType)}
      placeholder="Select register type"
      required={true}
      error={getError(`${fieldPathPrefix}.${name}`)}
    />
  );

  const handleAdd = () => {
    actions.addModbusDataPointConfiguration(functionalProfileIndex, dataPointIndex);
  };

  const handleRemove = () => {
    actions.removeModbusDataPointConfiguration(functionalProfileIndex, dataPointIndex);
  };

  if (!isAdded) {
    return (
      <FormSection
        title="Modbus Data Point Configuration"
        description="Configure the Modbus-specific settings for this data point"
        required={false}
        isAdded={isAdded}
        onAdd={handleAdd}
        nested={true}
      >
        <></>
      </FormSection>
    );
  }

  return (
    <FormSection
      title="Modbus Data Point Configuration"
      description="Configure the Modbus-specific settings for this data point"
      required={false}
      isAdded={isAdded}
      onAdd={handleAdd}
      onRemove={handleRemove}
      nested={true}
    >
      <FormGroup columns={2}>
        <SelectField
          label="Data Type"
          name={`${fieldPathPrefix}-modbusDataType`}
          options={MODBUS_DATA_TYPE_OPTIONS as unknown as { value: string; label: string }[]}
          value={modbusDataType ? getModbusDataTypeStringValue(modbusDataType) : ""}
          onChange={(value) => {
            if (value) {
              const newDataType = createModbusDataTypeFromString(value);
              if (value === "enum" && modbusDataType && !isModbusEnumDataType(modbusDataType)) {
                actions.setModbusDataPointEnumDataType(functionalProfileIndex, dataPointIndex, {
                  enumEntry: [],
                });
              } else if (value === "bitmap" && modbusDataType && !isModbusBitmapDataType(modbusDataType)) {
                actions.setModbusDataPointBitmapDataType(functionalProfileIndex, dataPointIndex, {
                  bitmapEntry: [],
                });
              } else if (value === "boolean" && modbusDataType && !isModbusBooleanDataType(modbusDataType)) {
                actions.setModbusDataPointBooleanDataType(functionalProfileIndex, dataPointIndex, {});
              } else {
                actions.updateModbusDataType(functionalProfileIndex, dataPointIndex, newDataType);
              }
            }
          }}
          required={true}
          error={getError(`${fieldPathPrefix}.modbusDataType`)}
        />
        <InputField
          label="Number of Registers"
          name={`${fieldPathPrefix}-numberOfRegisters`}
          type="number"
          value={configuration.numberOfRegisters?.toString() || ""}
          onChange={(value) =>
            actions.updateNumberOfRegisters(functionalProfileIndex, dataPointIndex, value ? parseInt(value, 10) : 1)
          }
          placeholder="Enter number of registers"
          required={true}
          error={getError(`${fieldPathPrefix}.numberOfRegisters`)}
        />
      </FormGroup>

      <FormGroup columns={3}>
        <SelectField
          label="Address Mode"
          name={`${fieldPathPrefix}-addressMode`}
          options={ACCESS_MODE_OPTIONS}
          value={"address" in configuration ? "common" : "readWrite"}
          onChange={(value) =>
            actions.setAddressMode(functionalProfileIndex, dataPointIndex, value as ModbusAccessMode)
          }
          required={true}
        />
        {"address" in configuration ? (
          renderAddressField("Address", "address", configuration.address, (value) =>
            actions.updateAddress(functionalProfileIndex, dataPointIndex, value)
          )
        ) : (
          <>
            {renderAddressField("Read Address", "readAddress", configuration.readAddress, (value) =>
              actions.updateReadAddress(functionalProfileIndex, dataPointIndex, value)
            )}
            {renderAddressField("Write Address", "writeAddress", configuration.writeAddress, (value) =>
              actions.updateWriteAddress(functionalProfileIndex, dataPointIndex, value)
            )}
          </>
        )}
      </FormGroup>

      <FormGroup columns={3}>
        <SelectField
          label="Register Type Mode"
          name={`${fieldPathPrefix}-registerTypeMode`}
          options={ACCESS_MODE_OPTIONS}
          value={"registerType" in configuration ? "common" : "readWrite"}
          onChange={(value) =>
            actions.setRegisterTypeMode(functionalProfileIndex, dataPointIndex, value as ModbusAccessMode)
          }
          required={true}
        />
        {"registerType" in configuration ? (
          renderRegisterTypeField("Register Type", "registerType", configuration.registerType, (value) =>
            actions.updateRegisterType(functionalProfileIndex, dataPointIndex, value)
          )
        ) : (
          <>
            {renderRegisterTypeField(
              "Read Register Type",
              "readRegisterType",
              configuration.readRegisterType,
              (value) => actions.updateReadRegisterType(functionalProfileIndex, dataPointIndex, value)
            )}
            {renderRegisterTypeField(
              "Write Register Type",
              "writeRegisterType",
              configuration.writeRegisterType,
              (value) => actions.updateWriteRegisterType(functionalProfileIndex, dataPointIndex, value)
            )}
          </>
        )}
      </FormGroup>

      <InputField
        label="Bit Rank"
        name={`${fieldPathPrefix}-bitRank`}
        type="number"
        value={configuration.bitRank?.toString() || ""}
        onChange={(value) =>
          actions.updateBitRank(functionalProfileIndex, dataPointIndex, value ? parseInt(value, 10) : undefined)
        }
        placeholder="Enter bit rank (0-15)"
        required={false}
        error={getError(`${fieldPathPrefix}.bitRank`)}
      />

      {/* Conditionally render data type-specific forms */}
      {modbusDataType && isModbusBooleanDataType(modbusDataType) && (
        <ModbusDataPointBooleanForm
          functionalProfileIndex={functionalProfileIndex}
          dataPointIndex={dataPointIndex}
          boolean={modbusDataType.boolean}
          actions={actions}
          fieldPathPrefix={`${fieldPathPrefix}.modbusDataType.boolean`}
          getError={getError}
        />
      )}

      {modbusDataType && isModbusEnumDataType(modbusDataType) && (
        <ModbusDataPointEnumForm
          functionalProfileIndex={functionalProfileIndex}
          dataPointIndex={dataPointIndex}
          enumMap={modbusDataType.enum}
          actions={actions}
          fieldPathPrefix={`${fieldPathPrefix}.modbusDataType.enum`}
          getError={getError}
        />
      )}

      {modbusDataType && isModbusBitmapDataType(modbusDataType) && (
        <ModbusDataPointBitmapForm
          functionalProfileIndex={functionalProfileIndex}
          dataPointIndex={dataPointIndex}
          bitmap={modbusDataType.bitmap}
          actions={actions}
          fieldPathPrefix={`${fieldPathPrefix}.modbusDataType.bitmap`}
          getError={getError}
        />
      )}
    </FormSection>
  );
}
