# AGENTS.md

This file provides guidance to AI agents when working with code in this repository.

## What this is

A client-only Next.js (App Router) editor for SmartGridready XML declarations: **Devices** (`DeviceFrame`, route `/devices`) and **Functional Profiles** (`FunctionalProfileFrame`, route `/functional-profiles`). Users import XML (file or the SmartGridready library at `library.smartgridready.ch`), edit it through forms, validate, preview (XSLT), and export XML. `next.config.ts` uses `output: "export"` into `out/`: a static site with no server code, served by nginx in Docker.

## Commands

```bash
npm ci                 # install
npm run dev            # dev server (Turbopack) on http://localhost:3000
npm run build          # static export to out/
npm run lint           # eslint + prettier --check (also run by the Husky pre-commit hook)
npm run format         # prettier --write
npm run test           # jest (jsdom)
npx jest src/test/device-library.test.ts   # single test file
npx jest -t "device"                       # tests matching a name
```

The Jest tests in `src/test/` are the regression check for mapper, schema and builder changes. There are two kinds:

- **Fixture tests (offline).** `src/test/fixtures/{device,functional-profile}/` holds synthetic XML documents that together contain every element of the SGr XSD. `fixture-round-trip.test.ts` validates each one against the XSDs vendored in `src/test/xsd/` (see its README for the source commit), imports it without validation errors and checks that the export is the same document. `fixture-coverage.test.ts` fails when an element of the XSD is missing from the fixtures. Other tests derive edge cases from the fixtures with the helpers in `src/test/support/xml-test-utils.ts`. XSD validation uses `xmllint-wasm` and needs `/** @jest-environment node */` in the test file.
- **Library tests (online).** `device-library.test.ts` and `functional-profile-library.test.ts` fetch every device/profile from `library.smartgridready.ch`, then parse → validate → build each one. They need network access, can take up to 60 s, and fail when any library declaration does not import or build.

`/devices/test` and `/functional-profiles/test` are dev pages (`XmlTestPage`) for checking that pasted XML parses and builds back correctly.

## Architecture

### Data pipeline (per root type)

```
XML ──mapper (xml2js parseString)──▶ TS model ──zustand store/slices──▶ forms
TS model ──zod schema──▶ ValidationResult (field-path errors)
TS model ──builder (xml2js Builder)──▶ XML (+ <?xml-stylesheet href="/xsl/SGr.xsl"?>)
```

- `src/models/`: TypeScript types mirroring the SGr XSD (`product/` for devices and their interfaces, `functional-profile/`, `generic/` for shared base types). These types are the single source of truth that the mappers, builders, schemas and slices all work on.
- Each root has an entry module set in `src/sections/<root>/`: `*-mapper.ts` (`parseDevice`, `parseFunctionalProfile`), `*-builder.ts` (`buildDeviceToXml`, …, which validates before building and throws on failure), `*-schema.ts` (`validateDeviceFrame`, …), `*-store.ts`, and `*-form.tsx`.
- `src/app/<route>/page.tsx` only wires these into `GenericEditor` (`src/components/editor/generic-editor.tsx`) through an `EditorConfig`. The import, export, library, preview and clear UI is shared between both roots.

### Section pattern

`src/sections/` mirrors the XML element tree. Each XML element that has its own editing UI gets a folder with up to five sibling files named after it:

- `x-mapper.ts`: xml2js object → model (helpers in `utils/mapper-utils.ts`: `getFirstElement`, `setOptionalField`, …; xml2js runs with `explicitArray: true`, so every child is an array)
- `x-builder.ts`: model → xml2js object (`utils/builder-utils.ts`, e.g. `wrapInArray`)
- `x-schema.ts`: zod schema, composed upward into the root schema
- `x-slice.ts`: zustand slice factory `createXSlice(set)` returning immer-style update actions, spread into the root store
- `x-form.tsx`: React form for the section

A parent's mapper, builder, schema and slice delegate to its children's. Adding or changing an XML element therefore means touching all relevant layers top-down, with the root `*-store.ts` and `*-schema.ts` included. `src/sections/shared/` holds sections used by both roots or by several device interface types (release notes, generic attributes, REST API service calls, Modbus attributes, …). Device interfaces are split by transport under `sections/device/interface-list/{modbus,rest-api,messaging,contact,generic}-interface/`, each with its own functional-profile and data-point subtree.

### State

- `useDeviceStore` and `useProfileStore` are zustand stores with `immer` and `persist`. Only `device`/`profile` is persisted to localStorage (`sgr-device-storage`, …) through the debounced adapter in `utils/debounced-storage.ts`. Actions are not persisted.
- Forms read state with `useDeviceField`/`useProfileField` (shallow selectors) and actions with `useDeviceAction`/`useProfileAction` from `hooks/use-store-field.ts`. `hooks/use-form-section.ts` provides store adapters that let section forms be reused across stores.
- Empty documents come from factories in `utils/factory-utils.ts`.
- Validation is deferred: `sections/shared/validation-store.ts` holds `validationAttempted`, which export and preview set. Until then `useDeviceValidation`/`useProfileValidation` report no errors. Field errors are keyed by zod path strings (`utils/validation-utils.ts`).

### Other

- XSL preview (`hooks/use-xsl-preview.ts`) builds XML, loads `public/xsl/SGr.xsl`, inlines its `xsl:include`s and transforms in the browser. `public/xsl/` holds upstream SGr assets and is excluded from linting.
- User-facing strings live in `src/constants/{error,info,success}-messages.ts`; toasts use `sonner`.
- `src/components/shadcn/` holds generated shadcn/ui primitives (`components.json`). Shared form inputs are in `src/components/forms/`.
- `src/debug-config.ts` has a `DEBUG` flag that shows debug actions in the editor.
- Path alias: `@/*` → `src/*`.

## Conventions

- Prettier: double quotes, semicolons, 120-char lines, `trailingComma: es5`.
- Commits follow Conventional Commits, enforced by `.husky/commit-msg`: `<type>(<scope>): <subject>`. Add an issue reference ` (GL-<n>)` when one exists. Allowed types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert, merge.
- `main` is protected: changes go in through PRs. Releases run `npm run release:{patch,minor,major}` (standard-version, tag skipped) on a release branch, and the `vX.Y.Z` tag is created after merging.
