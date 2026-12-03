import { DeviceFrame, ModbusDataPoint } from "@/models";
import {
  ModbusAccessMode,
  ModbusDataPointConfiguration,
  ModbusDataType,
  RegisterType,
  BitRank,
} from "@/models/product/modbus-types";
import { createModbusDataPointEnumSlice, ModbusDataPointEnumSlice } from "./data-types/enum/enum-slice";
import { createModbusDataPointBitmapSlice, ModbusDataPointBitmapSlice } from "./data-types/bitmap/bitmap-slice";
import { createModbusDataPointBooleanSlice, ModbusDataPointBooleanSlice } from "./data-types/boolean/boolean-slice";

export interface ModbusDataPointConfigurationSlice
  extends ModbusDataPointEnumSlice,
    ModbusDataPointBitmapSlice,
    ModbusDataPointBooleanSlice {
  // Configuration management
  addModbusDataPointConfiguration: (functionalProfileIndex: number, dataPointIndex: number) => void;
  removeModbusDataPointConfiguration: (functionalProfileIndex: number, dataPointIndex: number) => void;

  // Configuration field updates
  updateModbusDataType: (
    functionalProfileIndex: number,
    dataPointIndex: number,
    modbusDataType: ModbusDataType
  ) => void;
  /** Switches between a single `address` and separate `readAddress`/`writeAddress`. */
  setAddressMode: (functionalProfileIndex: number, dataPointIndex: number, mode: ModbusAccessMode) => void;
  updateAddress: (functionalProfileIndex: number, dataPointIndex: number, address: number) => void;
  updateReadAddress: (functionalProfileIndex: number, dataPointIndex: number, address: number) => void;
  updateWriteAddress: (functionalProfileIndex: number, dataPointIndex: number, address: number) => void;
  updateBitRank: (functionalProfileIndex: number, dataPointIndex: number, bitRank: BitRank | undefined) => void;
  /** Switches between a single `registerType` and separate `readRegisterType`/`writeRegisterType`. */
  setRegisterTypeMode: (functionalProfileIndex: number, dataPointIndex: number, mode: ModbusAccessMode) => void;
  updateRegisterType: (functionalProfileIndex: number, dataPointIndex: number, registerType: RegisterType) => void;
  updateReadRegisterType: (functionalProfileIndex: number, dataPointIndex: number, registerType: RegisterType) => void;
  updateWriteRegisterType: (functionalProfileIndex: number, dataPointIndex: number, registerType: RegisterType) => void;
  updateNumberOfRegisters: (functionalProfileIndex: number, dataPointIndex: number, numberOfRegisters: number) => void;
}

/** Loose view of the configuration, used to switch between the XSD choice alternatives in place. */
type ChoiceFields = {
  address?: number;
  readAddress?: number;
  writeAddress?: number;
  registerType?: RegisterType;
  readRegisterType?: RegisterType;
  writeRegisterType?: RegisterType;
};

const choiceFields = (configuration: ModbusDataPointConfiguration) => configuration as unknown as ChoiceFields;

/**
 * Moves one XSD choice to the requested alternative and keeps the current value:
 * the single value seeds both read and write, and the read value becomes the single value.
 */
function switchChoice<K extends keyof ChoiceFields>(
  configuration: ModbusDataPointConfiguration,
  mode: ModbusAccessMode,
  single: K,
  read: K,
  write: K,
  fallback: ChoiceFields[K]
) {
  const fields = choiceFields(configuration);
  if (mode === "readWrite") {
    if (fields[single] === undefined && fields[read] !== undefined) return;
    const value = fields[single] ?? fallback;
    fields[read] = value;
    fields[write] = value;
    delete fields[single];
  } else {
    if (fields[single] !== undefined) return;
    fields[single] = fields[read] ?? fields[write] ?? fallback;
    delete fields[read];
    delete fields[write];
  }
}

/**
 * Creates a modbus data point configuration slice for Device stores.
 */
export function createModbusDataPointConfigurationSlice<TState extends { device?: DeviceFrame }>(
  set: (fn: (state: TState) => void) => void
): ModbusDataPointConfigurationSlice {
  const getDataPoint = (
    state: TState,
    functionalProfileIndex: number,
    dataPointIndex: number
  ): ModbusDataPoint | undefined => {
    return state.device?.interfaceList?.modbusInterface?.functionalProfileList?.functionalProfileListElement?.[
      functionalProfileIndex
    ]?.dataPointList?.dataPointListElement?.[dataPointIndex];
  };

  const updateChoiceFields = (
    functionalProfileIndex: number,
    dataPointIndex: number,
    update: (fields: ChoiceFields, configuration: ModbusDataPointConfiguration) => void
  ) => {
    set((state) => {
      const configuration = getDataPoint(state, functionalProfileIndex, dataPointIndex)?.modbusDataPointConfiguration;
      if (configuration) {
        update(choiceFields(configuration), configuration);
      }
    });
  };

  // Create data type slices
  const enumSlice = createModbusDataPointEnumSlice(set);
  const bitmapSlice = createModbusDataPointBitmapSlice(set);
  const booleanSlice = createModbusDataPointBooleanSlice(set);

  return {
    // Spread data type slices
    ...enumSlice,
    ...bitmapSlice,
    ...booleanSlice,

    addModbusDataPointConfiguration: (functionalProfileIndex, dataPointIndex) => {
      set((state) => {
        const dataPoint = getDataPoint(state, functionalProfileIndex, dataPointIndex);
        if (dataPoint && !dataPoint.modbusDataPointConfiguration) {
          dataPoint.modbusDataPointConfiguration = {
            modbusDataType: { float64: {} },
            address: 0,
            registerType: "HoldRegister",
            numberOfRegisters: 1,
          };
        }
      });
    },

    removeModbusDataPointConfiguration: (functionalProfileIndex, dataPointIndex) => {
      set((state) => {
        const dataPoint = getDataPoint(state, functionalProfileIndex, dataPointIndex);
        if (dataPoint) {
          delete dataPoint.modbusDataPointConfiguration;
        }
      });
    },

    updateModbusDataType: (functionalProfileIndex, dataPointIndex, modbusDataType) => {
      set((state) => {
        const dataPoint = getDataPoint(state, functionalProfileIndex, dataPointIndex);
        if (dataPoint?.modbusDataPointConfiguration) {
          dataPoint.modbusDataPointConfiguration.modbusDataType = modbusDataType;
        }
      });
    },

    setAddressMode: (functionalProfileIndex, dataPointIndex, mode) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (_, configuration) =>
        switchChoice(configuration, mode, "address", "readAddress", "writeAddress", 0)
      );
    },

    updateAddress: (functionalProfileIndex, dataPointIndex, address) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (fields) => (fields.address = address));
    },

    updateReadAddress: (functionalProfileIndex, dataPointIndex, address) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (fields) => (fields.readAddress = address));
    },

    updateWriteAddress: (functionalProfileIndex, dataPointIndex, address) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (fields) => (fields.writeAddress = address));
    },

    updateBitRank: (functionalProfileIndex, dataPointIndex, bitRank) => {
      set((state) => {
        const dataPoint = getDataPoint(state, functionalProfileIndex, dataPointIndex);
        if (dataPoint?.modbusDataPointConfiguration) {
          if (bitRank !== undefined) {
            dataPoint.modbusDataPointConfiguration.bitRank = bitRank;
          } else {
            delete dataPoint.modbusDataPointConfiguration.bitRank;
          }
        }
      });
    },

    setRegisterTypeMode: (functionalProfileIndex, dataPointIndex, mode) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (_, configuration) =>
        switchChoice(configuration, mode, "registerType", "readRegisterType", "writeRegisterType", "HoldRegister")
      );
    },

    updateRegisterType: (functionalProfileIndex, dataPointIndex, registerType) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (fields) => (fields.registerType = registerType));
    },

    updateReadRegisterType: (functionalProfileIndex, dataPointIndex, registerType) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (fields) => (fields.readRegisterType = registerType));
    },

    updateWriteRegisterType: (functionalProfileIndex, dataPointIndex, registerType) => {
      updateChoiceFields(functionalProfileIndex, dataPointIndex, (fields) => (fields.writeRegisterType = registerType));
    },

    updateNumberOfRegisters: (functionalProfileIndex, dataPointIndex, numberOfRegisters) => {
      set((state) => {
        const dataPoint = getDataPoint(state, functionalProfileIndex, dataPointIndex);
        if (dataPoint?.modbusDataPointConfiguration) {
          dataPoint.modbusDataPointConfiguration.numberOfRegisters = numberOfRegisters;
        }
      });
    },
  };
}
