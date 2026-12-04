/** @jest-environment node */
import { listFixtures, readFixture } from "./support/xml-test-utils";
import { loadXsdStructure, usedDeclarations } from "./support/xsd-structure";

// The fixtures together must contain every element that the XSD declares below DeviceFrame and
// FunctionalProfileFrame, so that the round-trip test covers every element the editor reads and writes.
// Elements are told apart by the type that declares them: int8 in a Modbus data type is not int8 in a device data
// type. A new element in the XSD fails this test until a fixture contains it.

describe("Fixture coverage of the XSD", () => {
  it("every element below DeviceFrame and FunctionalProfileFrame occurs in a fixture", async () => {
    const structure = await loadXsdStructure();
    const declared = structure.reachableDeclarations(["DeviceFrame", "FunctionalProfileFrame"]);

    const used = new Set<string>();
    for (const fixture of [...listFixtures("device"), ...listFixtures("functional-profile")]) {
      (await usedDeclarations(structure, readFixture(fixture))).forEach((declaration) => used.add(declaration));
    }

    const missing = [...declared].filter((declaration) => !used.has(declaration)).sort();
    expect(missing).toEqual([]);
  });
});
