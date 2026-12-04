/** @jest-environment node */
import { parseDevice } from "@/sections/device/device-mapper";
import { validateDeviceFrame } from "@/sections/device/device-schema";
import { buildDeviceToXml } from "@/sections/device/device-builder";
import { parseFunctionalProfile } from "@/sections/functional-profile/functional-profile-mapper";
import { validateFunctionalProfileFrame } from "@/sections/functional-profile/functional-profile-schema";
import { buildFunctionalProfileToXml } from "@/sections/functional-profile/functional-profile-builder";
import { ValidationResult } from "@/utils/validation-utils";
import { listFixtures, normalizeXml, readFixture, validateAgainstXsd } from "./support/xml-test-utils";

// Every fixture is a valid SGr document, and importing and exporting it must give back the same document:
// same elements, same order, same values. Formatting, comments and the stylesheet line are ignored.

/** What the tests need of a root type, on XML strings */
interface RootType {
  /** The validation errors of the imported document, by field path */
  importErrors: (xml: string) => Promise<Record<string, string[]>>;
  /** The document exported after importing it */
  roundTrip: (xml: string) => Promise<string>;
}

function rootType<T>(
  parse: (xml: string) => Promise<T>,
  validate: (data: T) => ValidationResult<T>,
  build: (data: T) => Promise<string>
): RootType {
  return {
    importErrors: async (xml) => validate(await parse(xml)).fieldErrors ?? {},
    roundTrip: async (xml) => build(await parse(xml)),
  };
}

const ROOTS: Record<string, RootType> = {
  device: rootType(parseDevice, validateDeviceFrame, buildDeviceToXml),
  "functional-profile": rootType(parseFunctionalProfile, validateFunctionalProfileFrame, buildFunctionalProfileToXml),
};

describe.each(Object.keys(ROOTS))("%s fixtures", (folder) => {
  const root = ROOTS[folder];

  describe.each(listFixtures(folder))("%s", (fixture) => {
    const xml = readFixture(fixture);

    it("is valid against the XSD", async () => {
      expect(await validateAgainstXsd(xml)).toEqual([]);
    });

    it("imports without validation errors", async () => {
      expect(await root.importErrors(xml)).toEqual({});
    });

    it("exports the same document", async () => {
      expect(normalizeXml(await root.roundTrip(xml))).toEqual(normalizeXml(xml));
    });
  });
});
