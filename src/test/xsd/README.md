# Vendored SGr XSDs

`SGr/` is a copy of `SchemaDatabase/SGr` from [SmartGridready/SGrSpecifications](https://github.com/SmartGridready/SGrSpecifications), used only by the tests:

- `fixture-round-trip.test.ts` validates the fixtures in `../fixtures/` against it.
- `fixture-coverage.test.ts` checks that the fixtures contain every element it declares below `DeviceFrame` and `FunctionalProfileFrame`.

The files are unchanged. They are distributed under the BSD 3-Clause license in `LICENSE`.

| Source        | Value                                      |
| ------------- | ------------------------------------------ |
| Repository    | https://github.com/SmartGridready/SGrSpecifications |
| Branch        | `master`                                   |
| Commit        | `4ecfe432463b132dd2e977c8a0e626fc3c4fd2cd` |
| Commit date   | 2026-12-02                                 |

## Updating

1. Replace `SGr/` with `SchemaDatabase/SGr` of the new commit, and update the table above.
2. Run `npx jest src/test/fixture-coverage.test.ts src/test/fixture-round-trip.test.ts`.
   - A coverage failure names each new element as `type/element`: add it to a fixture.
   - An XSD validation failure of a fixture shows a changed element name, order or type: update the fixture, then the mapper, builder and schema of the section.
