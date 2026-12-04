# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [0.25.0](https://github.com/SmartGridready/SGrDeclarationTool/compare/v0.24.3...v0.25.0) (2026-12-04)


### Features

* added AI agent docs. ([9e65d9a](https://github.com/SmartGridready/SGrDeclarationTool/commit/9e65d9a6cf437d514ec3488e00e4d56fc92091ab))
* closed validation gaps. ([aea3a9d](https://github.com/SmartGridready/SGrDeclarationTool/commit/aea3a9def6e53b036fb9c60f62cf761183036706))
* **modbus:** support separate read and write addresses and register types ([78b2e68](https://github.com/SmartGridready/SGrDeclarationTool/commit/78b2e68920e76b70fa703560b53f7b926f8eb07d))


### Bug Fixes

* aligned editor implementation with current XML schema. ([f8d3b3c](https://github.com/SmartGridready/SGrDeclarationTool/commit/f8d3b3c836ed5ce2cd6ac8233abbcf94a1c777bc))
* fixed XSL style sheets. ([3df3910](https://github.com/SmartGridready/SGrDeclarationTool/commit/3df39104e0ad1fedbe52e1251947388090fd7b68))
* keep imported values and REST call order, flag problems on import ([3c0116f](https://github.com/SmartGridready/SGrDeclarationTool/commit/3c0116f8a9839b7474aea65e1540ff3bb05c320a))
* write a data point's value before its unit, as the XSD requires ([bd1053b](https://github.com/SmartGridready/SGrDeclarationTool/commit/bd1053bf4f37491eb36aad8ad619f752ab2e274e))


### Tests

* replace public sample XMLs with synthetic fixtures validated against the XSD ([34bf836](https://github.com/SmartGridready/SGrDeclarationTool/commit/34bf836cb835df34f6b2887be1f84ecdf3f89de1))

### [0.24.3](https://github.com/SmartGridready/SGrDeclarationTool/compare/v0.24.2...v0.24.3) (2026-12-04)

### [0.24.2](https://github.com/SmartGridready/SGrDeclarationTool/compare/v0.24.1...v0.24.2) (2026-02-11)


### Features

* display version in navigation bar. ([3f840c1](https://github.com/SmartGridready/SGrDeclarationTool/commit/3f840c15daa8ee4c9635db68d9ee0b2e7a1fc871))


### Build System

* added Github CI and issue template, removed deployment from Gitlab CI. added Docker compose. ([9e25fba](https://github.com/SmartGridready/SGrDeclarationTool/commit/9e25fba39e74365880bffa4629edbbc287f78695))

### [0.24.1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.24.0...v0.24.1) (2026-02-06)


### Bug Fixes

* pass declaration type to info message (GL-17) ([8d70ce4](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8d70ce4e940dfaf35a7dadaaaf3eda47fd4bd7e2))
* prevent falsy values from being silently replaced in mapper utils (GL-7) ([3e52edf](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3e52edff9df7b34a6101bf0449e1c6dd934bb439))
* use dynamic item name in empty-loaded toast message (GL-17) ([7f51907](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7f519077a8a7e2a350e73c886dfe2989fee0c636))


### Chores

* remove unnecessary key props on static navbar elements ([bbcd415](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bbcd415d580898e7c6b90529909ac2fe835090f1))


### Code Refactoring

* remove redundant debouncedStorage wrapper function (GL-16) ([56e0b24](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/56e0b24611cf2a00b7515726b726fd114e437a3c))
* remove unused react import ([8973fde](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8973fdebfb556a19631faf0b3003315c5eee5b1c))


### Documentation

* add command overview to readme ([4c59bea](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4c59bea7121e04f38b7a569ac94677beeb0221e8))

## [0.24.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.23.4...v0.24.0) (2026-02-05)


### Features

* add error page handling (GL-14) ([6bbbb40](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6bbbb406bee41fe170edaaf16e1a27c6b30ec4d8))


### Bug Fixes

* linting warnings (GL-11) ([972ea0d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/972ea0de638a19a103fe57556c79cbcc68dcb3a9))
* textarea overflowing container by setting min width to 0 (GL-11) ([1371182](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1371182cee7cdce86632a3906dbc69ba2fda5c1d))


### Documentation

* add introduction and project overview to readme ([cfd4924](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/cfd4924a0ae663606d84b1bb3631f43173e68d7d))
* issue number is optional but preferred in readme ([acddf57](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/acddf57e14bd7431d4c781450cd3c8356fc7a078))


### Chores

* remove unused storage value type ([af36a27](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/af36a276ef40751ee9ac685e6289637805484f39))
* rework comments for hooks ([b6aed7f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b6aed7fed4d020dbc80f220be79ac4a5eea7e81a))
* rework comments for util functions ([aa44382](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/aa443821ce5e032a5d39a25edf366e7144c62452))
* upgrade to Next.js 16 and migrate ESLint to native flat config ([0c67c35](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0c67c35d8e4f73ac58c81e1d5d38ab2c35b77a0b))

### [0.23.4](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.23.3...v0.23.4) (2026-01-19)


### Bug Fixes

* add 0 for stop bit length values and timeout prop for modbus tcp ([e99ca84](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e99ca8428a03ba1b7863f19edfb9b01203078c05))
* correct minor zod schema inconsistencies (GL-18) ([ce3cbfb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ce3cbfb9d6e0ccb690fa0f9c47173cb4e44cb5fe))
* error messages for device and fp's (GL-17) ([8393cf7](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8393cf76de96bac431340cb42bf0de5c540ecfef))
* missing and wrong error field paths and props (GL-18) ([0c95877](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0c9587707886adbb419041460c3cd5625e3b269d))
* remove any ignores from eslint config and add remaining types for mappers (GL-7) ([3f61119](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3f611190cb2338b7414ea653332e03c47a9117fa))
* remove incorrect url validation (GL-18) ([315f534](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/315f534d79c12259ab72c130ec203203dc8199f9))
* reset validationAttemped after export (GL-18) ([ad08e3e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ad08e3e3808364d5593b2ec559cdc68b3c69f014))
* set validation attempted to true on preview ([9182bdb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9182bdb92d312f88baae5f9304a821e81c24767b))


### Performance Improvements

* implement debounce storage hook (GL-16) ([c89d39d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c89d39d0f642e2591ea6fb8846d11129682574eb))


### Code Refactoring

* add granular field selection hooks for stores (GL-16) ([6f7a866](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6f7a866cec1b50d5b88e721e99adb69bd1564f79))
* optimize data point sub-forms with granular selectors (GL-16) ([fe20038](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fe20038dd1f5d64545a08d048693b736901056a0))
* optimize device information forms with granular selectors (GL-16) ([6a5a10d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6a5a10df036d88f70673ed2dc709ea0fc6f73d01))
* optimize device lists and release notes with granular selectors (GL-16) ([bb23450](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bb23450124a33961117713e5a183b0d96bef743e))
* optimize functional profile forms with granular selectors (GL-16) ([63abfa1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/63abfa19d9b1f56f47d4c894e84ad1eae64a7faa))
* optimize functional profile lists with granular selectors (GL-16) ([36f8011](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/36f8011b44fa99e3ef7e42140aa1f4c04e0fd2e0))
* optimize interface data point lists with granular selectors (GL-16) ([7cdbd3f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7cdbd3f0b6bed2bc754add3c49422b7fa11c71f5))
* optimize interface descriptions and authentication with granular selectors (GL-16) ([464c161](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/464c16163f74558773c7799f58c2bf7c37a48375))
* optimize interface functional profile lists with granular selectors (GL-16) ([0a6945a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0a6945a708c7339214a56888290a26fcdf2e1c4f))
* optimize interface list and type forms with granular selectors (GL-16) ([1d29903](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1d2990336d1a9ce3126f2a6f635f718946bdb8fb))
* optimize simple device forms with granular selectors (GL-16) ([d841f78](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d841f78bce5af1d4bd13827698b60b2b5fb85356))
* optimize time sync block notification form with granular selectors (GL-16) ([705cb3d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/705cb3dbe012953200b2da26be3121eb0cbda86b))


### Chores

* remove redundant comments in forms ([4763422](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/476342232072036afff2ffdc94f46f49fa64c389))

### [0.23.3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.23.2...v0.23.3) (2026-01-14)


### Bug Fixes

* don’t clobber already-rendered HTML in XSL preview (GL-20) ([c419960](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c41996028d8bdf03d7224f1abc6cbeaa01c2fe15))
* move all xsl relevant svg's to one folder and fix preview asset paths (drop <base>, rewrite ressources/* to /xsl/ressources/*, and unescape renderhtml) (GL-20) ([4d7e14b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4d7e14b5974c862c57503a6ef49c3a3a02e2f6c3))


### Chores

* move form options helper to utils folder ([3474a22](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3474a22e896ae0e82f82950ea9f47ab51d7d2035))


### Continuous Integration

* add test task to pipeline (GL-3) ([8385448](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8385448cbfd8f7477efc754c9ab045f5917b7bb9))
* remove commit tag rules for test task (GL-3) ([e9ab553](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e9ab5534b671029c6b47de8cf1474293db57c1d1))


### Tests

* add library conversion and validation tests for devices and functional profiles (GL-5) ([e2bce10](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e2bce1079cb180c985f65aaa68cc4ab55e312c99))
* increase test timeout value (GL-5) ([b2ce79c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b2ce79c9acc5a975be93f1e7255b0e02a578cb6b))


### Styling

* support darkmode colors for toast (GL-17) ([fb64d89](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fb64d89d3e717d139829d3a7c7b9df3972e75277))

### [0.23.2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.23.1...v0.23.2) (2026-01-12)


### Bug Fixes

* simplify xsl preview hook and fix image path resolution ([05fec22](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/05fec22f7d7af81ca4566793b87f53d64340cb6f))


### Chores

* motch sgr folder structure with xml files and xsl ressources, delete old test ([1199779](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1199779cd66b3ecdf39a2a52a3256198454762f0))

### [0.23.1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.23.0...v0.23.1) (2026-01-12)


### Bug Fixes

* add missing xsl svg ressources and improve html handling (GL-20) ([cf5062d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/cf5062d8c276878eb0b3fa1d6593c5b84fb2e3a8))
* add optional chaining for interface type access in slices (GL-16) ([432f066](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/432f066a90a8a4a592b050d959e8044de5187f4c))
* added static images under "ressources", relative to "devices" and "functional-profiles". ([77da6af](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/77da6af8aaad252ba4b811fc85576e57f10cde27))
* determine rest api service call primary type by XML element order ([899bf26](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/899bf2677379f51df87c692809368844cb763789))
* minor inconsistencies in form validation schemas (GL-18) ([318ddf1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/318ddf1532996d8d8d70e317c3ee2a3dcff250f2))
* preserve empty boolean elements in modbus data type mapper ([fa17601](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fa1760190adb35b0417621870e28d8fd85cd8826))
* preserve empty defaultvalue elements in configuration list ([60b23d5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/60b23d57269dfbc6f1740dcb34891c451303d8e6))
* preserve empty defaultvalue elements in dynamic parameter list ([c668e69](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c668e6926446a97667f19a109b3a7facf37029ff))
* preserve empty query strings in rest api response query ([2c4b670](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2c4b670fc8d1ccddb51444322230ef1e4fbec02b))
* reorder access protection xml elements to match schema structure ([60b1f75](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/60b1f754b517cf293328cbf3c2333f1d0c82c8c9))
* resolve all build warnings by fixing use effect dependency and removing unused imports ([dd9bc2d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/dd9bc2d503be79de10484db51dd8278354c59972))
* rest api service call forms; use slice actions correctly, remove type guards from getters/setters, and move adapter logic to slice files (GL-16) ([2c98634](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2c986347394b70a3c06f69c59382b5a36a47a1a1))


### Build System

* added Dockerfile to build image. ([7d7bcd5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7d7bcd5f702f98231d10bd99c2d5bb5e3ca1866b))


### Chores

* updated XSL transformations from SGr repository. ([8ee150c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8ee150cb2a1d38a7de997b1976d35f50fb2156a6))


### Code Refactoring

* consolidate validation hooks into single file (GL-18) ([6495cf2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6495cf2e13b0d0cd1f473585b0349349f57c6c48))
* move editor directly into page (GL-14) ([192519c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/192519cc2e818085efa26032211ee5a714a2c51b))
* remove form context abstraction, use zustand stores directly ([c4df23a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c4df23a5ae774061bdf19f7198fcbcb1e7a6ae83))
* remove typeguards for interfaces and access fields directly (GL-16) ([e7cbfcf](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e7cbfcf7ec2c6614e4f08fdcef4c3e1c8552d498))
* use debounce for input field and text area (GL-11) ([247147a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/247147ad174b71bbb910ced61e23d986ff15c17a))
* use dom apis instead of regex for xslt preview html processing (GL-20) ([f3cecb3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f3cecb30a77c424561905b65ff96b8d9efbdf207))
* use getState() with useRef in form providers to prevent re-renders on keystroke (GL-16) ([7fad91c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7fad91c838313fa9903253bc6e8cacf2e2967235))

## [0.23.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.22.0...v0.23.0) (2025-12-31)


### Features

* add reusable LoadingSpinner component and standardize loading states across app including page switch (GL-14) ([bb70a09](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bb70a0942de9bec0ad1ff6d68d75d3a5a5b961fe))


### Code Refactoring

* extract shared XmlTestPage to eliminate test page duplication (GL-5) ([d730e50](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d730e50b0713e2532d66af3117913a5afdc91d68))
* implement base modal to use for all modals (GL-14) ([93185b8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/93185b82fb42bc2f4c957d121e6cbcac2467e3fc))
* implement path based validation error messages (GL-18) ([a9aac14](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a9aac141171700001d299b3764ea8529b432e508))


### Chores

* increase max line width and format codebase (GL-2) ([529956c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/529956cfc8d61c395ed4f691010d4348703a0dca))

## [0.22.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.21.0...v0.22.0) (2025-12-31)


### Features

* implemente declaration preview using sgr's xsl files (GL-20) ([29c3457](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/29c34571bb39bc3dc21022017ac5317cadcf6084))
* upload sgr xsl files (GL-20) ([6e64224](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6e6422465f31caa7ca1c1947a528ebfc9db33d29))


### Bug Fixes

* implement validation error within an interface list (GL-18) ([9255313](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/925531373b1a8d0250ca76ea52b6d2ef9eb9db92))


### Chores

* resolve all linting warnings by removing unused vars and imports ([bceb694](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bceb694802cecaf69dd9347abd191e54977d4914))


### Code Refactoring

* make generic editor to use for devices and functional profiles (GL-14) ([fcb1c67](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fcb1c67e3e0170696248cca43b19c31c3adfbfac))

## [0.21.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.20.0...v0.21.0) (2025-12-30)


### Features

* implement builders for generic interface (GL-8) ([13fa60d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/13fa60d6466bbc37eef66faa1ba348f51a74af20))
* implement forms for generic interface (GL-12) ([ba760c9](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ba760c9df9c74a9a8d4529e58df24fb375c0c8f8))
* implement mappers for generic interface (GL-7) ([e58eb79](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e58eb79ad93a10682f2b499f877973ce8fec1a56))
* implement model for generic interface (GL-9) ([2cb4912](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2cb4912058b5fa688ef2861bb0afc88686ec2a23))
* implement schemas for generic interface (GL-18) ([a4332a3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a4332a3602946d9a935c917e985a8a3096919e8f))
* implement slices for generic interface (GL-16) ([bc0863a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bc0863a04353a26d183396f4e05395954a3f1037))

## [0.20.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.19.0...v0.20.0) (2025-12-30)


### Features

* implement builders for contact interface (GL-8) ([1d07487](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1d07487dd0648f1b077580036aad474afad8a9c6))
* implement forms for contact interface (GL-12) ([55a639e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/55a639eca9dac7cd5636191f56d2ccb10f9c6393))
* implement mappers for contact interface (GL-7) ([3ec277c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3ec277c09d0dcf388968a31a66b914ab9678f811))
* implement model for contact interface (GL-9) ([34bc6f5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/34bc6f54dea92ccd713140c7d339ceb6e4eb3ea0))
* implement schemas for contact interface (GL-18) ([1b66063](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1b660637d8f77c0c5539720cfd14466afe99c793))
* implement slices for contact interface (GL-16) ([5deeb85](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5deeb85b483a30f046896d67a98751c9473134b0))

## [0.19.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.18.1...v0.19.0) (2025-12-30)


### Features

* add messaging interface to model (GL-9) ([5eb7451](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5eb7451ed2edfaf4c648c5615df4f46a184fac30))
* implement builders for messaging interface (GL-8) ([b54e8c8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b54e8c83e4c5bda75c41761d6eb809d8dd19195b))
* implement forms for data point configuration in messaging interface (GL-12) ([9158c63](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9158c63c6747a947216c7cd2def468182aa196b9))
* implement forms for functional profile base and data point base for messaging interface (GL-12) ([8a16a93](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8a16a93de2b687cfc59f206a3e7297f82cb4d1d1))
* implement forms for messaging interface description (GL-12) ([c9600e8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c9600e8719a1873e098dcaf3ef7db0d5adac46b8))
* implement mappers for messaging interface (GL-7) ([0332c83](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0332c8378a5b5b540251912ca81b81a9f2568733))
* implement schemas for messaging interface (GL-18) ([da9cc09](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/da9cc09355ce765b0c323874242c64e68ceebcc0))
* implement slices for data point configuration in messaging interface (GL-16) ([fae718e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fae718e91cc172017513717fb48acd9508ed62eb))
* implement slices for functional profile base and data point base for messaging interface (GL-16) ([9f795d3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9f795d3c39524c00195ed8e3c1eb21e18807a6e7))
* implement slices for messaging interface description (GL-16) ([8ac7fb5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8ac7fb5d1340fbb0986aa184af7035d207eb1209))


### Bug Fixes

* rename conflicting functional profile methods to be interface-specific (Modbus/REST API/Messaging) ([4551b5b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4551b5b03227727ebbedd1c7c9ab5fe66d196fbc))
* show all options in ComboboxField when reopening dropdown instead of filtering to selected value (GL-11) ([332076a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/332076a7a56ee16f70f508791a6e09f12024d6d0))

### [0.18.1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.18.0...v0.18.1) (2025-12-29)


### Bug Fixes

* change interface list from union to optional prop and updat enum return type ([b15e89d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b15e89d331caeafbf1157ec8842cfbd23b7bc824))

## [0.18.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.17.0...v0.18.0) (2025-12-29)


### Features

* add rest api interface to model (GL-9) ([b09cdeb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b09cdeb1bc431b7422a499c9ed8c84815ae8a384))
* implement builders for description and data point conf in rest api interfaces (GL-8) ([52b04ba](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/52b04ba69b94e1637540cdb885b2f6232288e357))
* implement forms for datapointbase and functionalprofilebase in rest api interfaces (GL-12) ([1a917f6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1a917f662085f2731b6d732e0dde0391c00cf73a))
* implement forms for description and data point conf in rest api interfaces (GL-12) ([01ed75d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/01ed75d0339405c28b4e9c0f12dad569f6ba98f4))
* implement mappers for description and data point conf in rest api interfaces (GL-7) ([dfc25a0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/dfc25a0472b9fc202fc9a67fdf6bc5bb65cf18fa))
* implement schemas for description and data point conf in rest api interfaces (GL-18) ([722a746](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/722a7462fedc47edd291a42e7b1bfa5e8050aff0))
* implement shared builder for service calls in rest api interfaces (GL-8) ([c52d0bd](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c52d0bdc8a1be0227a55e32e83272466e7153edb))
* implement shared forms for service calls in rest api interfaces (GL-12) ([43e53cf](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/43e53cf944d0845efa9314aa6938094746fbe6e1))
* implement shared mapper for service calls in rest api interfaces (GL-7) ([3389631](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3389631c7f843a2f1a494cf0590409ee118a80c7))
* implement shared schema for service calls in rest api interfaces (GL-18) ([33322a9](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/33322a949f92fc16296e1bb46d5bd769ecf062d6))
* implement shared slices for service calls in rest api interfaces (GL-16) ([4f0368a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4f0368a341e076f7d4f6b563d4483935ed7a6731))
* implement slices for datapointbase and functionalprofilebase in rest api interfaces (GL-16) ([33e57c9](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/33e57c944a07b0b205bf09bebd0d8898f9f46726))
* implement slices for description and data point conf in rest api interfaces (GL-16) ([82cced4](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/82cced42bc62a743d1c74f7434191361fbbd5ade))


### Code Refactoring

* make smaller paddings for sections and supprot no wrapper (GL-11) ([faaa190](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/faaa1904580f68dbeab8b2b4659eb89114e71cd4))
* move all createEmpty functions to factory utils (GL-16) ([36954c2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/36954c27000e3374877c1d4fde19d1775c2a95f9))
* reduce layering of profiles and datapoints inside interface list for better overview (GL-12) ([57738e8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/57738e8a75d8031a7381746692d2dd02d40c3611))
* spread actions for fp and timesync and make slice creation of modbus attributes consistant (GL-16) ([40873b5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/40873b509599e3402e41275a81e264090a07bfad))

## [0.17.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.16.0...v0.17.0) (2025-12-27)


### Features

* add datapoint base and functional profile base to model (GL-9) ([20caddc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/20caddcb4e4505c8288ff3cd567485eb1873f88a))
* add main form for modbus interface (GL-12) ([96e0191](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/96e0191657958e45c5c7fbbafa054ae8c27151a0))
* add main slice for modbus interface (GL-16) ([be0fec0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/be0fec018a3f4e6c1cac12f583551c98654674c7))
* add modbus interface to model (GL-9) ([2c14bf0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2c14bf031f4c63120a9cae7ec94fc0d6ffa86e20))
* implement builders for modbus interface list (GL-8) ([6a06bf5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6a06bf53193df77ebd8315e75b88b69195eaa0fd))
* implement combobox for parameter vars (GL-12) ([b26e0e0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b26e0e066bd422e0fc143666583629e496eafed8))
* implement forms for modbus attributes (GL-12) ([ce84a70](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ce84a70858a693fdab62b9e8773b1c852ed34bcb))
* implement forms for modbus data point configuration (GL-12) ([fb9b811](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fb9b811b655054461ef14ae1e5ffd480cf4fcbe0))
* implement forms for modbus functional profile list (GL-12) ([f29993d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f29993d929ace2d9c5776ac37759eb37b5fd9c8e))
* implement forms for modbus interface description (GL-12) ([31b4cc7](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/31b4cc7ae189ee12ce68bacd91c750dbc890300e))
* implement forms for modbus time sync block (GL-12) ([bece000](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bece0006403f7c20d5cf5215027646d66ac98bfb))
* implement main form for interface list (GL-16) ([07e7064](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/07e706474d96afa99ed1adcfe5c950a18c6e4d49))
* implement main slice for interface list (GL-16) ([9886bc9](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9886bc9c7ba6b81b1c51fb0a21a5e948a64c4931))
* implement mappers for modbus interface list (GL-7) ([99ac7b8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/99ac7b8486a68d34257871be96c9cd39a2d37a8f))
* implement modbus attribute forms for data point level attributes (GL-12) ([9430c14](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9430c14544e496a3c8f05310fd3061fa3a225e1f))
* implement modbus attribute forms for profile level attributes (GL-12) ([3b722e8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3b722e812f3245d76531da31b9b6aabd091ffd41))
* implement modbus attribute slices for data point level attributes (GL-16) ([43d13f1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/43d13f1c35deb47b9827e135eaf3cf5e403b0eb5))
* implement modbus attribute slices for profile level attributes (GL-16) ([90589b7](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/90589b7010422496b533eb3cb979ad74e8aa1c0c))
* implement schemas for modbus interface list and use them in builders (GL-18) ([0b7770f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0b7770f45c2dcc1abbb93578d1bd8819a7fbba03))
* implement shared base builders for interface list reusage (GL-8) ([2183a33](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2183a33afec557bdbe7ec6910637bbb023c7c1ff))
* implement shared base forms for interface list reusage (GL-12) ([f9f26d8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f9f26d88a13c7b4e16969b8cd06f56693bcf0448))
* implement shared base mappers for interface list reusage (GL-7) ([2b7cd39](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2b7cd39773ccfeb9544233cb86c78864e93d17df))
* implement shared base schemas for interface list reusage (GL-18) ([56f756e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/56f756ec6013b1036b023fd6791353e67cfa5844))
* implement shared base slices for interface list reusage (GL-16) ([83e4fd1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/83e4fd1a7945d1e1ff58400c829fcf3b06b58efa))
* implement slices for modbus attributes (GL-16) ([170825f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/170825f74c368d769bed2d6d88edacc6cc16eac9))
* implement slices for modbus data point configuration (GL-16) ([ad66400](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ad66400ce1b8344000687e7ab945c7868fbe8819))
* implement slices for modbus functional profile list (GL-16) ([ca0effc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ca0effcef22cf24b7bf1d4241617d66b098a2272))
* implement slices for modbus interface description (GL-16) ([6cd7809](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6cd78098a94e8b606ab928b5691717a54000e41d))
* implement slices for modbus serial capability (GL-16) ([2dd283f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2dd283f6af8b356b949e7a6a420fe19dc91eff35))
* implement slices for modbus time sync block (GL-16) ([200a790](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/200a790bacfdcb4c3d65bd3823fb6033c5c5898a))


### Bug Fixes

* building order of bitrank and device information (GL-8) ([f04e57d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f04e57de170809ad5770cc0ab6b6f1500d98f054))
* correctly remove sync block on delete ([73fc23c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/73fc23c3289cde38fa9fba1cfe1fd35068b3d0c1))


### Code Refactoring

* correct some inconsistant imports and selector ([e85d8b2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e85d8b230fc6d48e3a72a7bfd02c05e1c303e72b))
* define form options in model as single source of truth ([a975bd5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a975bd585770ebf46899272850bbd14e1b743f46))
* dynamic parameter description list to use adapter pattern (GL-13) ([97096a5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/97096a540413748acdd0de9248682427a955c1a3))
* implement reuseable builders for generic attribute list product (GL-8) ([48c893f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/48c893f5930a348c860b28c5ffde6deb4a915bf2))
* implement reuseable builders for parameter list (GL-8) ([b070d24](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b070d24c3ede0a2f1cd58a5c573d3064cd63c1f2))
* implement reuseable forms for generic attribute list product (GL-12) ([c30d88f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c30d88f635cef3d9b375dfd41b02aae64c19a10e))
* implement reuseable forms for parameter list (GL-13) ([15ba4ab](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/15ba4ab7fe1f0b362c79e8bedb1fcc5605d6c3ef))
* implement reuseable mapper for generic attribute list product (GL-7) ([2ae3e3f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2ae3e3f272e0f72b4157f5b267c1cc1ab1108cc8))
* implement reuseable mapper for parameter list (GL-7) ([6fa2816](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6fa2816774c0e119d438c8e6183f90eba37ba8f7))
* implement reuseable schemas for generic attribute list product (GL-18) ([31e12cc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/31e12ccc5b8f602c28dcbbeb7972ade22d0cf037))
* implement reuseable schemas for parameter list (GL-18) ([1b2271c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1b2271c0fdd2517d061a749f49721bc6e68dd042))
* implement reuseable slices for generic attribute list product (GL-16) ([e7dd831](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e7dd8318547b73d06d475ecc762a1279c0341879))
* implement reuseable slices for parameter list (GL-16) ([14f2736](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/14f27369e7c83b8832b72dc354a50d7880fdbcc7))
* implement shared forms for modbus attributes and implement them (GL-12) ([b755df5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b755df5542331e29af31216816b05c79fb11c829))
* implement shared slices for modbus attributes and implement them (GL-16) ([2373337](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/23733373ad6357a98e5a1962d7de36f2a0017608))
* make profile identification use useformsection and rename parameter list to dynamic parameter list (GL-13) ([02f9b01](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/02f9b0155f92683e1d1cae86668fbe2339a0881d))
* remove buggy identifier (GL-14) ([2fe3e78](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2fe3e7880932534610251a4af1e5cd8724bb1e24))
* rename datapointindex to listindex for reusage ([43ae39f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/43ae39f5734109ec47f413f3d59ea26e928aff8a))
* shared generic attribute lists to use adapter pattern (GL-12) ([fb05544](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fb055443f7abc0d79dbca7b0f81d01ba1a6f2576))
* simplify providers, implement helpers for context store adapters and remove unused functions ([ead4ed3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ead4ed3f4c05bc8090efe14a202bb7b0e5b807f5))
* standardize shared form props and replace type casting with explicit action mapping ([b78251a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b78251a288f555cc320103961e9adede3a449de8))
* use file naming convention (GL-9) ([44cc117](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/44cc1178491aa82a9722648057745b941269453c))
* use store context and form provider for sync block (GL-12) ([16e0f9f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/16e0f9fb8504ff72105de415c3995057783c3bbe))

## [0.16.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.15.0...v0.16.0) (2025-12-21)


### Features

* add hover effect to wizard cards (GL-6) ([c1a1a2f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c1a1a2f1041788902573e61cf41bf28b240d0f18))
* implement theme switching and update wizard for compatibility (GL-14) ([013e36d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/013e36dc52ccd9feed406b8b857a96196784b52a))
* readd green color to diffs (GL-5) ([8ee87f2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8ee87f2cc05e58330534acbf26ef4820a6804348))


### Code Refactoring

* remove unnecessary height calculation (GL-6) ([2c521ad](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2c521adb4889bacf7fab749062215929f8540efa))
* return first field error when validating (GL-18) ([fd3b41d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fd3b41d938507482be51604992d58c8e38216ef9))

## [0.15.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.14.0...v0.15.0) (2025-12-21)


### Features

* add generic attribute list product to model (GL-9) ([7d86dba](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7d86dbaf98f2bffe74f515857388dd1d3f0e10e7))
* implement builders for device sections config list, identification, generic list and information (GL-18) ([10624bc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/10624bcb1087445e9547d083da1f81315077818b))
* implement generic attribute list forms (GL-13) ([1eb3ad1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1eb3ad1b3380f054fdc6ae6a9324093578491df3))
* implement generic attribute list slices (GL-16) ([4e77f1f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4e77f1f73920ca6b0107926c02a13c92f4531720))
* implement mappers for device sections information, generic attribute list and configuration list (GL-7) ([9a62bdc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9a62bdc8e359d4e943e267d77b5b317e7cf5e484))
* implement schemas for device sections config list, identification and information (GL-18) ([2249dfc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2249dfc309ff80cb3acdb37da2a7e7da08383563))


### Code Refactoring

* implement device mappers following functional profile patterns with shared utilities (GL-7) ([c1dbc76](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c1dbc7625c7ec15d4b80ba89221271a769275133))
* rename util files with utils suffix ([31871e2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/31871e2b63bae24bc16d2ad0a9329def46c5af5d))
* standardize mapper implementations for consistency (GL-7) ([a595559](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a59555943f2ee594755394e8d64e48917f638337))


### Tests

* implement diff test for devices (GL-5) ([24e485e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/24e485e65be1ff1cd53fbc4edb67d5e6a971a863))

## [0.14.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.12.0...v0.14.0) (2025-12-20)


### Features

* add configuration list to model (GL-9) ([3ecbf77](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3ecbf777f53fe2b2a9ba5a18eb7b1eb52b7d643c))
* add content to landing page (GL-6) ([50e6eca](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/50e6eca967175a865430885bb16f506bbd2407c8))
* add device frame and device information to model (GL-9) ([6cf921d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6cf921d8fd71f3416185376e3c906d2a1cdd7983))
* add library API utilities for importing functional profiles and devices (GL-10) ([bc53e55](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bc53e55ffdd39ad243e36b6d1e99691a654172e9))
* add library import dialog component (GL-14) ([913336f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/913336f72f6e81d58fbc27714efbf2ca613703e8))
* create device identification slice and use in store (GL-16) ([5807f63](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5807f63e46a621ccea86e97520d08594cd330aaf))
* display identifier for imported profiles and devices ([bbdf161](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bbdf1611b205a268a0f015a685a5de5e714cdf04))
* implement alternative names forms for devices (GL-12) ([18a3afb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/18a3afbe5a91b1a38be7b96f5b2e3da038aeb12d))
* implement configuration list forms (GL-13) ([3c59af5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3c59af5730288d30fc60ed972fc2dfc36ae846e1))
* implement configuration list slices (GL-16) ([3f5e1f8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3f5e1f838c9d0be5bd2e7b2dc035cc8f5fbd07e9))
* implement device alternative names in device information slice (GL-16) ([f178d6c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f178d6c76e676cd324e87767f575efdfca040ef4))
* implement device editor and empty form (GL-14) ([d728604](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d728604f45745bdcc858ee29ce874831985a98db))
* implement device identification form (GL-12) ([cdac577](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/cdac5774b24e75734fbf8d16d78d5df2d6db3775))
* implement device store and create empty factory method (GL-16) ([1f0a26a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1f0a26a49cf20e11dc4d4cf998e95a0ba1aa5009))
* implement generic attributes forms for data points (GL-13) ([10274cd](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/10274cddf97a37993b55f82b5af34c6ab8234860))
* implement generic attributes slice for datapoints (GL-16) ([f72d20b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f72d20b0744ed3f9c59fb3351915479347052bd6))
* implement legible descriptions form for device information (GL-12) ([8d4e106](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8d4e106efe3e770b7cd3faec912f489436accc89))
* implement legible descriptions slice for device information (GL-16) ([28d0fe6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/28d0fe653aeb9314d2fa94f57ac4cd278a28b755))
* implement modal to import from library (GL-10) ([ec330a6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ec330a64f9060a5a228ef7aefe397e4010932775))
* import dialog component for library import modal (GL-10) ([d3fbaac](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d3fbaac4d99bddb13fe06c1374585e6b3efc403c))
* include library-import-modal ([a7bd531](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a7bd53166f9031174379363899ef191871637abc))
* integrate library import into functional profile and device editor (GL-14) ([90fb558](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/90fb558a74e62ddf62c7787a21e50176dffc5fa8))


### Bug Fixes

* add guard to check for device information and add empty if not present (GL-16) ([c8bd497](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c8bd49700fcdf9bedb07c2ae8cd9c767a3b4081e))
* remove over-flow hidden since it blocks scrolling everywehere ([caaf3ca](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/caaf3cabca86ae2c55e7014bf9cbd8af243c0229))


### Chores

* change description of card (GL-6) ([fe06971](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fe06971f4d62a21c0702c12160572ce819de539a))
* format description slice (GL-16) ([e6d7c10](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e6d7c10ebd31d550d1e5e4b8852822933e3d9491))
* **release:** 0.12.1 ([113d723](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/113d7230bb2505675af33c5c28a6be03c5d5ecfa))
* **release:** 0.13.0 ([ba66d6f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ba66d6fc8458b72719aef75fd2e8d883a4bfdbfd))
* stop scrolling of the landing page (GL-6) ([da9c6ae](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/da9c6ae94bdaaafb7a2325701aef17c91c49f4de))
* update react and nextjs versions resolving cve's ([bf42295](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bf42295ab8ca77f637a9ed8d49ef08159d11eaf7))


### Code Refactoring

* add label builder to support descriptions that need a label (extend legible descriptions) (GL-8) ([3cacc47](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3cacc47020ec212154776213842c10bb89be35c8))
* add label mapper to support descriptions that need a label (extend legible descriptions) (GL-7) ([c794f54](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c794f5427d41e2f0acf93082b22e10b2e42c8138))
* add label prop to legible description form to support descriptions that need a label (extend legible descriptions) (GL-13) ([3648fd9](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3648fd9f2cbf6eabc0bb331c9d8eb072c7ed5184))
* add label support to legible description slice and refactor parameter descriptions to use shared slice (GL-16) ([22bfb24](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/22bfb244d25f82afdd1892e13c34cd572f241de4))
* add label to form validation to support descriptions that need a label (extend legible descriptions) (GL-18) ([e05376b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e05376b9f3e7cfb7b18acff5fabd8869d2c567a1))
* add updateLabel function to legible description slice to support descriptions that need a label (extend legible descriptions) (GL-16) ([b963a08](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b963a086ac67fbfe1a86efe7928c74bc03a2706a))
* big restructure of folders/files and migrate to context-based form state management ([5a2b251](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5a2b2516516fd44aa429928a02f6d00799eb63fa))
* create barrel export for devices for consitancy (GL-9) ([de8ff06](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/de8ff067d4b2dd37f6c2a6bfbd81389380d60978))
* implement builders for shared sections (GL-8) ([25f500f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/25f500f4645d647b70a11266a861e776b8f6b1b8))
* implement form component for each data type product (GL-13) ([75c47ee](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/75c47ee654784655ee49b3fc6ef0634d6cd1777a))
* implement mappers for shared sections (GL-7) ([6b10a9d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6b10a9d9b3f2f806e848fe17bb1e46325fa09fc9))
* implement one builder file per top level section (GL-8) ([164fd95](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/164fd95e01324a6b61e48279e5076cd35f88204c))
* implement one mapper file per top level section (GL-7) ([3bc5d16](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3bc5d16d1106f734d13d8b15dce00636a7ff685f))
* implement one schema file per top level section (GL-18) ([20f0edb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/20f0edb225e8eb16b33f039ca5f541869356af75))
* implement reusable alternative names slice and schema (GL-16) ([d17c24c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d17c24c1cc177574422b93869e48a39e2093566f))
* implement reusable legible descriptions form components (GL-13) ([b5cca22](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b5cca2241d630b595754466489b4ad87d3718b91))
* implement reusable legible descriptions slice and schema (GL-16) ([f86cd7b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f86cd7b3fbb711bd15d95c67bdf3ebdb373cf138))
* implement shared release notes form (GL-12) ([a65bb23](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a65bb230668a2789ba1e3e7b7c5a1154a91c80d4))
* implement shared release notes slice and schema (GL-16) ([0b936fa](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0b936fa6ff8a33f67e8b9f3fb049204334dd9cae))
* make alternative names in functional profiles use generic slice and schema (GL-16) ([2dcdd39](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2dcdd395c51686b385e63e50b16c061233f10041))
* make data points alternative names use generic slice and schema (GL-16) ([695656f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/695656f60c2508b6d451c9f5015dd9d482ab9a69))
* make functional profile alternative names forms use generic alternative names form (GL-13) ([b8a80b4](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b8a80b478b898dee686de075b600ebb1d9a6c690))
* make parameter description use the shared legible description form with the extended label (GL-13) ([24a1036](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/24a1036f815b50b05229df3b58e7fcc78acfe71c))
* make use-form-section generic for reuse across stores (GL-11) ([896e30c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/896e30cbce1dfbb588ce4be63dbfcfcdc0a5af92))
* re-import legibledescription mapper (GL-7) ([02a2e5f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/02a2e5f75f49bac772c6e55171d317ed97d2b0ba))
* remove json dir in parameter-list since its just a string (GL-16) ([e1e0d6f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e1e0d6fa087870c8cab4606bec7aa7a08de020b3))
* remove unused functions ([4b7f768](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4b7f768e77cab309aab66cca2ff13c2970e100c2))
* split up data point list into multiple folders ([3ff826e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3ff826e966e4d23771f18af9687e5cff6a8a7ecb))
* use generic legible description slice in functional profiles (GL-16) ([9579959](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9579959e10aff6bdd25a0f7a130e9d08dff7afdb))
* use generic legible descriptions form in data points legible descriptions (GL-13) ([7f8ab5f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7f8ab5f827e8e050af131d148e87f34b745610a7))
* use generic legible descriptions form in functional profile (GL-13) ([d22d7ce](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d22d7cefdf8a191d4cdf7fdf6207678c99387deb))
* use generic legible descriptions slice for data points legible descriptions (GL-16) ([7321fd8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7321fd8e85e12ebc29ae0140afba237dfc820df6))
* use shared builders (GL-8) ([b6dfcd0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b6dfcd01ee43fd77b965922db72f679a0f6444f7))
* use shared forms and move utils to shared (GL-13) ([a632da0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a632da03c80979b3f3c6e5e02200d487f16882bc))
* use shared mappers (GL-7) ([3f31d98](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3f31d982c8091da32b4d6cb98ee9a5727f256429))
* use shared release notes forms in devices (GL-12) ([e2f9105](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e2f9105cac09154baacac7ed6f17738134a0a2d3))
* use shared release notes forms in functional profiles (GL-13) ([07f6e56](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/07f6e569c95af5c2306752f94287ad5a6f6381e2))
* use shared release notes slice in functional profiles (GL-16) ([a960954](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a960954ed6705e689710af2a97a5d6cf1cc7277a))
* use shared schema (GL-18) ([acb779e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/acb779e620ffc08687d9f4d14905eb6524f2e93c))
* use shared slices (GL-16) ([15e23bd](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/15e23bd0d381ed945b3c58060b1532387149fb2a))

## [0.13.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.12.0...v0.13.0) (2025-12-19)


### Features

* add content to landing page (GL-6) ([50e6eca](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/50e6eca967175a865430885bb16f506bbd2407c8))
* add device frame and device information to model (GL-9) ([6cf921d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6cf921d8fd71f3416185376e3c906d2a1cdd7983))
* add library API utilities for importing functional profiles and devices (GL-10) ([bc53e55](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bc53e55ffdd39ad243e36b6d1e99691a654172e9))
* add library import dialog component (GL-14) ([913336f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/913336f72f6e81d58fbc27714efbf2ca613703e8))
* create device identification slice and use in store (GL-16) ([5807f63](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5807f63e46a621ccea86e97520d08594cd330aaf))
* display identifier for imported profiles and devices ([bbdf161](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bbdf1611b205a268a0f015a685a5de5e714cdf04))
* implement alternative names forms for devices (GL-12) ([18a3afb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/18a3afbe5a91b1a38be7b96f5b2e3da038aeb12d))
* implement device alternative names in device information slice (GL-16) ([f178d6c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f178d6c76e676cd324e87767f575efdfca040ef4))
* implement device editor and empty form (GL-14) ([d728604](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d728604f45745bdcc858ee29ce874831985a98db))
* implement device identification form (GL-12) ([cdac577](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/cdac5774b24e75734fbf8d16d78d5df2d6db3775))
* implement device store and create empty factory method (GL-16) ([1f0a26a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1f0a26a49cf20e11dc4d4cf998e95a0ba1aa5009))
* implement generic attributes forms for data points (GL-13) ([10274cd](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/10274cddf97a37993b55f82b5af34c6ab8234860))
* implement generic attributes slice for datapoints (GL-16) ([f72d20b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f72d20b0744ed3f9c59fb3351915479347052bd6))
* implement legible descriptions form for device information (GL-12) ([8d4e106](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8d4e106efe3e770b7cd3faec912f489436accc89))
* implement legible descriptions slice for device information (GL-16) ([28d0fe6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/28d0fe653aeb9314d2fa94f57ac4cd278a28b755))
* implement modal to import from library (GL-10) ([ec330a6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ec330a64f9060a5a228ef7aefe397e4010932775))
* import dialog component for library import modal (GL-10) ([d3fbaac](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d3fbaac4d99bddb13fe06c1374585e6b3efc403c))
* include library-import-modal ([a7bd531](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a7bd53166f9031174379363899ef191871637abc))
* integrate library import into functional profile and device editor (GL-14) ([90fb558](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/90fb558a74e62ddf62c7787a21e50176dffc5fa8))


### Bug Fixes

* add guard to check for device information and add empty if not present (GL-16) ([c8bd497](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c8bd49700fcdf9bedb07c2ae8cd9c767a3b4081e))
* remove over-flow hidden since it blocks scrolling everywehere ([caaf3ca](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/caaf3cabca86ae2c55e7014bf9cbd8af243c0229))


### Code Refactoring

* create barrel export for devices for consitancy (GL-9) ([de8ff06](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/de8ff067d4b2dd37f6c2a6bfbd81389380d60978))
* implement builders for shared sections (GL-8) ([25f500f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/25f500f4645d647b70a11266a861e776b8f6b1b8))
* implement form component for each data type product (GL-13) ([75c47ee](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/75c47ee654784655ee49b3fc6ef0634d6cd1777a))
* implement mappers for shared sections (GL-7) ([6b10a9d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6b10a9d9b3f2f806e848fe17bb1e46325fa09fc9))
* implement one builder file per top level section (GL-8) ([164fd95](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/164fd95e01324a6b61e48279e5076cd35f88204c))
* implement one mapper file per top level section (GL-7) ([3bc5d16](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3bc5d16d1106f734d13d8b15dce00636a7ff685f))
* implement one schema file per top level section (GL-18) ([20f0edb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/20f0edb225e8eb16b33f039ca5f541869356af75))
* implement reusable alternative names slice and schema (GL-16) ([d17c24c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d17c24c1cc177574422b93869e48a39e2093566f))
* implement reusable legible descriptions form components (GL-13) ([b5cca22](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b5cca2241d630b595754466489b4ad87d3718b91))
* implement reusable legible descriptions slice and schema (GL-16) ([f86cd7b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f86cd7b3fbb711bd15d95c67bdf3ebdb373cf138))
* implement shared release notes form (GL-12) ([a65bb23](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a65bb230668a2789ba1e3e7b7c5a1154a91c80d4))
* implement shared release notes slice and schema (GL-16) ([0b936fa](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0b936fa6ff8a33f67e8b9f3fb049204334dd9cae))
* make alternative names in functional profiles use generic slice and schema (GL-16) ([2dcdd39](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2dcdd395c51686b385e63e50b16c061233f10041))
* make data points alternative names use generic slice and schema (GL-16) ([695656f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/695656f60c2508b6d451c9f5015dd9d482ab9a69))
* make functional profile alternative names forms use generic alternative names form (GL-13) ([b8a80b4](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b8a80b478b898dee686de075b600ebb1d9a6c690))
* make use-form-section generic for reuse across stores (GL-11) ([896e30c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/896e30cbce1dfbb588ce4be63dbfcfcdc0a5af92))
* re-import legibledescription mapper (GL-7) ([02a2e5f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/02a2e5f75f49bac772c6e55171d317ed97d2b0ba))
* remove json dir in parameter-list since its just a string (GL-16) ([e1e0d6f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e1e0d6fa087870c8cab4606bec7aa7a08de020b3))
* remove unused functions ([4b7f768](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4b7f768e77cab309aab66cca2ff13c2970e100c2))
* split up data point list into multiple folders ([3ff826e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3ff826e966e4d23771f18af9687e5cff6a8a7ecb))
* use generic legible description slice in functional profiles (GL-16) ([9579959](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9579959e10aff6bdd25a0f7a130e9d08dff7afdb))
* use generic legible descriptions form in data points legible descriptions (GL-13) ([7f8ab5f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7f8ab5f827e8e050af131d148e87f34b745610a7))
* use generic legible descriptions form in functional profile (GL-13) ([d22d7ce](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d22d7cefdf8a191d4cdf7fdf6207678c99387deb))
* use generic legible descriptions slice for data points legible descriptions (GL-16) ([7321fd8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7321fd8e85e12ebc29ae0140afba237dfc820df6))
* use shared release notes forms in devices (GL-12) ([e2f9105](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e2f9105cac09154baacac7ed6f17738134a0a2d3))
* use shared release notes forms in functional profiles (GL-13) ([07f6e56](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/07f6e569c95af5c2306752f94287ad5a6f6381e2))
* use shared release notes slice in functional profiles (GL-16) ([a960954](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a960954ed6705e689710af2a97a5d6cf1cc7277a))


### Chores

* change description of card (GL-6) ([fe06971](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fe06971f4d62a21c0702c12160572ce819de539a))
* format description slice (GL-16) ([e6d7c10](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e6d7c10ebd31d550d1e5e4b8852822933e3d9491))
* stop scrolling of the landing page (GL-6) ([da9c6ae](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/da9c6ae94bdaaafb7a2325701aef17c91c49f4de))
* update react and nextjs versions resolving cve's ([bf42295](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bf42295ab8ca77f637a9ed8d49ef08159d11eaf7))

## [0.12.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.11.0...v0.12.0) (2025-11-30)


### Features

* add AlternativeNames and ParameterList state management (GL-16) ([a61e443](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a61e4435b80475ab29f73a4c2e9f4c61d7dd9fc6))
* add correct types to model (GL-9) ([028808e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/028808e878acdf0c72d1e5b472f645597ea362d5))
* add DataTypeProduct utilities for ParameterList (GL-16) ([73a23ba](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/73a23ba276b5687d9458240972f9b6f65383788d))
* add reusable AlternativeNames update helper (GL-16) ([be2e244](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/be2e244a4e6eeeee1b649835ec60c57a2ea40abc))
* create seperate form components for data types (GL-13) ([7bd34c6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7bd34c6c3cc351c609df4426a269ba16a5162945))
* create seperate slices for data types (GL-16) ([48f3abb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/48f3abb3f17f1623324babdefba76faacc423af1))
* implement form subsection and json array field component (GL-11) ([5534f53](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5534f532956382cc11298af4ef30810e8b902704))
* implement mappers for datatypes (GL-7) ([1bd8e4c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1bd8e4cb63138732e1f1a566be4ad8f1dd2ecd5a))
* implement new form section hook (GL-11) ([7ca8ae5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7ca8ae55bedeef641d62dbe907b7d30b9c7a3080))
* integrate AlternativeNames and ParameterList forms (GL-13) ([bb874fa](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/bb874faae5dca93331f525f40a39c2d47f81df71))
* use datatype mappers and reuse legible descriptions mapper in data points mapper (GL-7) ([4acd178](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4acd1786f34669c3564cbf1342f187d1f7bd494c))


### Bug Fixes

* build empty json datatype correctly and move parameter list to correct place (GL-8) ([ad003b7](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ad003b72dc62fe17851e18300cbe34da588c52dd))
* factory model data type definition ([d929cce](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d929ccee90b6022b4734f5c5a6b90d43c4093eba))
* map empty json datatype correctly (GL-7) ([abbc6da](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/abbc6dafb397aaaf94b24f4f024f27345e29b27d))


### Code Refactoring

* add nested prop to form section (GL-11) ([d37e155](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d37e155ac4fe5163c57df9c5dc811a68fd4c3dbb))
* always call hooks unconditionally (GL-11) ([8eebc63](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8eebc63cc1be27a3e90b736100c17ed7f251f09b))
* implement builder utils (GL-8) ([3a220be](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3a220be9d18f0bc0a962b90d41a81dcb7a2ef903))
* implement builder utils in builders (GL-8) ([5d6f1cf](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5d6f1cfbeb5aac67fe15ee29c3c2b13be8d211b0))
* implement form section hook in form components (GL-13) ([283d331](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/283d3311a060e40aaedad600fcd27b12adb24b41))
* implement mapper utils (GL-7) ([7df3bd3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7df3bd3809be5ec29682d3da0abdeaaf15760dba))
* implement mapper utils in mappers (GL-7) ([61f1bfe](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/61f1bfeabb011824faa1d2eda47be3af81595787))
* implement slice utils and use them in slices (GL-16) ([0b68a1f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0b68a1f4ac4f26664f23d42cfeb71359a110b1e4))
* make all imports absolute ([fb33adc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fb33adc7f421e462895bdacc86817e76907c3f1a))
* merge schemas with validators, remove unnecessary checks and comment partially implemented model sections ([5ec65e8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5ec65e8d633dd51643c0668ffc9f15ca70701361))
* relax type constraint in setoptionalfield utils function (GL-7) ([fadbf01](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fadbf01767d2072402209e6184c6b59d60ebc49e))


### Chores

* increase prettier max line length and format all files ([a47c60c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a47c60c909012ebe71e8a45ff07671199accf39e))

## [0.11.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.10.0...v0.11.0) (2025-11-26)


### Features

* add base types for data point list (GL-9) ([493d0ed](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/493d0edef96d8f2ff4d74adef2a176a2bace5760))
* create frontend-form for data point list and integrate into main-form of functional profiles (GL-13) ([405cc6e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/405cc6eae8927de67caaef5de46bd1b29f4c876c))
* implement builder for data point list and integrate into main main-builder of functional profile (GL-8) ([24df273](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/24df273b3e69c1bddf2e57ec2895a5406bd14e56))
* implement mapper for data point list and integrate into main-mapper of functional profile (GL-7) ([7a61a02](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7a61a02c7cc57e3ba6c10eda13917618f4dfaf6e))
* implement model and factory for data point list (GL-9) ([60eeb3a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/60eeb3ac1ea32ccb03a09ca0297d9f6fbef89e1a))
* implement schema for data point list and integrate into main schema for functional profile (GL-18) ([377bf57](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/377bf57c0a1ff4698f9916083d346bcde23405db))
* implement schema into validator for data point list (GL-18) ([1437a2c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1437a2c757a1fe42452e315e6971c6a5f39ff454))
* implement select options for data point list (GL-18) ([29dc11b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/29dc11b3d436d6ddb0dbbf1d432bd7fa5dd288b5))
* implement slice for data point list und update Store (GL-16) ([be34a74](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/be34a74d4ab7757f08ae08dcb14f37130ef3e7c6))


### Chores

* deactivate debug ([52e5d91](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/52e5d91dd496a8c473efb21667bf9a326d78316d))

## [0.10.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.9.0...v0.10.0) (2025-11-26)


### Features

* add a builder for generic attribute list (GL-8) ([0ba82ed](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0ba82ed357fa409a4c9f95a2d3f929e7dbf95031))
* add genericAtrributeList to FunctionalProfileFrame (GL-9) ([63d8135](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/63d8135fc9c4dadf6e922e34cb4f5439b9c5c526))
* create slice of generic attribute list and update store (GL-16) ([9ef259b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9ef259b0b054063921c9a4b3adcf6f7fadcaf2ad))
* implement generic attribut list schema and validator ([8f7a133](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8f7a1333baff8b66f7182f27bae1d3e19cf1f5c9))
* implement mapper for generic attribute list (GL-7) ([639a6c3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/639a6c3ea762e15714c4f0e85c3f77d1ba621f4a))
* implement ui-form for genericAttributeList (GL-13) ([942bde2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/942bde28d5a37f58054b86838d10d38548f8cbc6))
* update basetype and upgrade factory with sample generic AttributeList (GL-9) ([5463cc1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5463cc105ecc3a9bce7324f6d519e939af8f34a1))


### Chores

* add local file to gitignore ([2249fde](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2249fde687c27cb9d646f14029a8408dc2424033))

## [0.9.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.8.0...v0.9.0) (2025-11-26)


### Features

* create slice for legible description and integrate into main store (GL-16) ([d4bc695](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d4bc69523f1465574b30fc713f9cbbbe74c78e74))
* implement legible description builder and enable cdata (GL-8) ([a23e258](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a23e258a5b3ae836b7f2125656f84c56d637d634))
* implement legible description form (GL-13) ([653f379](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/653f379333ceb271e145240a3847926b87b4fb87))
* implement legible description validation layer including messages and form options (GL-18) ([965de1c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/965de1cd5b51d04fdefdcbbf8e130c6408231683))
* implement release notes mapper (GL7) ([acdb542](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/acdb5426463e2e6080d57ce251a680ea0f150ef7))
* install textarea and implement text area field component (GL-11) ([677aa66](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/677aa66f0b1302d5f3431006b5261598d4b2d1aa))
* uncomment legible description and add it to sample in factory (GL-9) ([3ef078d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3ef078d817d68af5db0f2056965ee8cad66cc9e1))


### Bug Fixes

* cdata handling to passing directly to xml2js (GL-8) ([efadbeb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/efadbebf25de3078c24d80932b7977f3a6938b50))
* include legible description schema in functional profile schema (GL-18) ([edd384c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/edd384c02fe09718b0682d7144dcc96da6e8d30e))
* typo in functional-profile folder name ([5b201ab](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5b201ab36cc38517a4e749b8b91c504a7ca6db9e))


### Tests

* add test page for functional profiles to verify the diff (GL-5) ([b785a4b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b785a4b958e6c3acb3b525b75855a6d874852690))


### Code Refactoring

* add max items prop to array field (GL-11) ([7aa1b66](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/7aa1b66083e86ed741f4463afcc9ed3c51c0c7ae))
* delete unused error messages, they are provided by zod (GL-18) ([c6f1670](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c6f16702a9bdebf065d32c7750d511e42ea6dfb5))
* move messages to shared folder (GL-17) ([77f2f45](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/77f2f458b42251ab736a27f84490af100648c074))

## [0.8.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.7.0...v0.8.0) (2025-11-25)


### Features

* add alternative names to the model (GL-9) ([f93a66d](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f93a66d89d38201cfc82a2b5c4b8c55dbfb9f44c))
* extend factory methods with alternative names (GL-14) ([21c8774](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/21c8774b94d01646829d895196b5174ef06c7f91))
* implement alternative names buider (GL-8) ([a5cd3f6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a5cd3f6faf15f2159eb108f162a32f517314c7de))
* implement alternative names form (GL-13) ([90e6e2f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/90e6e2f7ba513f5ec0683b37ab6cf393432eace9))
* implement alternative names mapper and add alternative names section to sample xml (GL-7) ([1105e68](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1105e68198c007ed581b24b44a38e3186bd03450))
* implement alternative names validator (GL-18) ([98ca9e8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/98ca9e80953bd63e6ee32a632f4d4ec806cb75d9))
* implement schema for alternative names (GL-18) ([9b43d47](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9b43d474f878f0e07069f386693ec8369bf6ca2f))
* implement store slice for alternative names (GL-16) ([2b57274](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2b57274a8210364dd75d9edaa9a4c981e1bc43fb))

## [0.7.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.6.2...v0.7.0) (2025-11-24)


### Features

* implement confirmation dialogs (GL-14) ([b4c3a49](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b4c3a49e88aa5cde65177fdd0f0f0dde696cbd1d))
* use shadcn date picker approach (GL-11) ([53166a8](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/53166a8f512f575cd23ad984ba542ff6963545bf))


### Chores

* import sample xml files ([3f89c7c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3f89c7c32eee90a709695f0f63afa79c20bf6aa2))
* install shadcn calendar and popover (GL-11) ([914d9aa](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/914d9aae8132e47d01dd15677ff77188a7767f50))


### Code Refactoring

* change entire folder structure, group all files by sections ([25acedb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/25acedbb49a04c2a1a20a567d0bb120af678ac8e))

### [0.6.2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.6.1...v0.6.2) (2025-11-23)


### Bug Fixes

* correct the xml structure (GL-5) ([2b60367](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2b60367bfc0b3c91f060b45bff29902a1741132a))

### [0.6.1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.6.0...v0.6.1) (2025-11-23)


### Bug Fixes

* correct changelog XML structure in release notes (GL-7) ([1657998](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1657998b3e3d9ff938d1ec134ffb3f05747c21b8))

## [0.6.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.5.0...v0.6.0) (2025-11-23)


### Features

* add date input field for changelogs (GL-13) ([8bf363b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8bf363bd28ece1c457d322bb039540fa330e65df))
* add validation store and helper functions (GL-18) ([dd1eba5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/dd1eba51ed52b605791f1485b48bb9adf20747fb))
* define validation rules of identification and release notes (GL-18) ([c106f0a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c106f0aa7d86d0cfc632c404c3d87e03b182293b))
* implement validators for release notes and identification (GL-18) ([ac71083](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ac710834bf8481237230fe8e3d545790e0ce4c04))
* integrate zod validation handling in form components (GL-18) ([58635c9](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/58635c9ef4318e503a39543244f4374d0649c38c))
* use zod validation before building (GL-18) ([84db7be](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/84db7be9b3692b1ddc436a210822287284c2ac93))
* wrap state and remarks in group to display as row (GL-13) ([384a34b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/384a34bd327334ec04af7ffd1cd5b58b6821103f))


### Bug Fixes

* change button texts to english (GL-14) ([2d4b3a0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2d4b3a073aff0ad367ba07729cd1573823d6be17))
* loading spinner to remove when done (GL-14) ([50bbafb](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/50bbafb3293e881c985f60ddf5f472e7ab00248c))


### Code Refactoring

* add debug flag for debug action buttons and include export loading spinner (GL-14) ([c48cc81](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c48cc818a37419d718944db710c52068dd46de98))
* enforce each field of version number (GL-16) ([f8f995c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f8f995c046c82ac4006264e5c9d08460ce9a724e))
* extract all kinds of messages to constants files and move required checks from mapper to builder (GL-17) ([ee3abb5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ee3abb564fceae7afb5ad1b47f1caf068c6bc3d4))
* make cleaner function names and rework undefined checks (GL-16) ([a793a40](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a793a40d6bd392585d0ae1027984b2b5d75c1fc4))
* make editor actions responsive (GL-14) ([80c6aac](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/80c6aac7cc5800d957313089ed36ef730d300395))
* remove unnecessary identification check and error message (GL-17) ([40c2959](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/40c295968f01fe2d0b674794269620e48ff40240))


### Tests

* add test to compare input and output functional profile xml files (GL-5) ([f45fad3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f45fad3b5755b1517fcb360e2ff0a968ddd7b4bd))


### Continuous Integration

* add test stage that runs all tests (GL-3) ([5d57cac](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/5d57cac53709acdb10110508a3f99586677661a6))


### Chores

* install zod for form-validation (GL-18) ([2a47212](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2a47212a8df8e3b2139109cc8a15cbbbbd96a6eb))
* move debug config to root (GL-14) ([4b6dc11](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4b6dc1159882c33c05933771efc5d4be16d9f605))


### Documentation

* update dependencies in readme (GL-18) ([3a2b713](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3a2b713be4ede154d3e7e1e821a7807f9382d91a))

## [0.5.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.4.1...v0.5.0) (2025-11-19)


### Features

* add dropdown-menu-trigger from shadcn library (GL-14) ([4c3b835](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4c3b8352a9d5a9ffadb201d1efa3f8f9d2c878f9))
* add form options for profile identification (GL-13) ([cdbc70f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/cdbc70fc04af48d2740babdb99bdacf812489f75))
* add header for form group and required for the versions (GL-13) ([e0e6cd2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e0e6cd24847a2560534c1b78b51b7aecc2d27e4c))
* add import button in functional-profile editor (GL-14) ([55a61a2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/55a61a27e82554c29a93b5a5797fd18a5d11635c))
* add import choices for import button (GL-14) ([59b0c60](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/59b0c60eab86100b6383535774fb86f8464c02b0))
* add optional header and description to form group (GL-11) ([aa274f7](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/aa274f7adf1d82b4634d37314e0bde0cc4562825))
* add profileidentificationform-component to to functional profil form (GL-13) ([4a1a1e0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4a1a1e0816eef139dc044465389bc6b60a5cfa20))
* implement builder for profile identification (GL-8) ([64c5de1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/64c5de1e3d5d9cbe81cdc3226522974e5bd7c8c3))
* implement file upload hook and enhance error flow (GL-14) ([badff20](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/badff209ecb39895f722d332d9bae4805d61b367))
* implement functional profile builder for release notes and rename upload to import (GL-8) ([a804392](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a8043925f9afa613ed57d62f4cb54f42c065a458))
* implement functional profile release notes mapper and add sample xml's (GL-7) ([c845278](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c8452784df78ff1199d2947320174cbcb178f62e))
* implement mapper for profile identification and include it in sample xml files (GL-7) ([b5e17b4](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b5e17b4a52e64fedfefcb4394cb541e6d2df4abf))
* implement state for profile identification form (GL-13) ([d418673](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d418673ce6616c27d84b4f746bf30639cefd08b0))
* make text-field to input field to also support numbers (GL-11) ([d08febe](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/d08febef69ce5f4b1b7edfff64e2b13848bd7306))
* setup store for specification owner identification (GL-13) ([378b551](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/378b551835c9ed050bc844ede5e5e745b65fa358))
* update factory with profile identification ([786f531](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/786f53166046b92d3b4431dbb21ac1f76b92fbe7))


### Bug Fixes

* component file name (GL-13) ([1bc2a0a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1bc2a0ae278b704ca39b3cabadab778a26ba805e))
* position of import button and change library import (GL-14) ([085a0c0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/085a0c05a839833155470d1a01c58cbfe4111ac0))
* remove loading spinner for exporting (GL-14) ([dffe1e3](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/dffe1e316b506d3506820568910002e31cc9a7e3))


### Chores

* temporarly remove not implemented model parts (GL-9) ([0c44d0f](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0c44d0ffc36d34e6573b6f1272de9ac7a4e1d6df))
* update formatting (GL-13) ([f87cdf2](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f87cdf2680e06830aa2cb0aa5933935cafdd7042))
* update packages with vulnerabilities with audit fix ([a9eb8dd](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a9eb8dda036d5760447c58a8ccd2c673f365e1ba))

### [0.4.1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.4.0...v0.4.1) (2025-11-13)


### Features

* add createSample function and debug json button (GL-14) ([6e7316e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6e7316e86a3be7d71b6908d75fe56ae0d31da0a1))


### Code Refactoring

* support not required form section (GL-11) ([f8edc4a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f8edc4a4885e6dad4760208a70b0f774d30e531a))
* use useShallow for state and set fields to undefined if empty (GL-16) ([1af3cde](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1af3cdec87228b31dcd907e7b215454778c381a7))

## [0.4.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.3.0...v0.4.0) (2025-11-13)


### Features

* add devices and functional-profiles route (GL-6) ([c93735c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c93735c48d38192b90077d27a6ce5ffd3edb5847))
* add navbar to root layout (GL-6) ([ed620ab](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ed620abf37e225c9089e4ecc3e6ea95a5864afe8))
* add navbar with the newley created logo (GL-6) ([95e639a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/95e639a4c0db0d9ee0d8b245704799a73f518c5d))
* add required props to form components (GL-11) ([c5e2053](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c5e2053eb10ae8962f5aede266e18e19f4ad0d96))
* create profile store and release notes slice (GL-16) ([565af07](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/565af074ee03e7569dc60513b0a812abf19eae86))
* implement changelog entries for release notes form (GL-13) ([3fc6106](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3fc6106562c7d734f20e211a125d3a103db808f0))
* implement form group and array field components (GL-11) ([475d69e](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/475d69ec6912a20ca11dd05f2754ea414f37fb2c))
* implement form section component (GL-11) ([896d5d1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/896d5d13149571d1326417380d1e9f762bd66ef8))
* implement layout for editor actions and form header (GL-14) ([0e2889c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/0e2889c7ae75450bc38c6806b89544acf82002f3))
* implement optional field form component (GL-11) ([4bf58bd](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/4bf58bd3333c5ed0ec15871e8821c1a411b3d343))
* implement release notes remarks (GL-13) ([3f944c6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/3f944c6544d5fd2b438cb7d3e67ee4dab30a7d49))
* implement release state in release notes form (GL-13) ([99deecc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/99deecc7675b29f200431e3f6e076572005338ea))
* implement text field form component (GL-11) ([a5b5d70](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/a5b5d7004bc5d80a7f5c55c46618b2bcdf4a0b59))
* install shadcn select and implement select-field form component (GL-11) ([6f49e68](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/6f49e68a68f3743f1db90dae7a291c3caa2fc23c))
* make changelog fields required (GL-13) ([81102ad](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/81102ad47443a78c126f87cf36e1f814b4e57864))


### Code Refactoring

* reorganize store structure and integrate release notes with profile (GL-16) ([1dc3c82](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1dc3c822c12875d2394500bed28d1d76a0eb97a4))
* simplify change handler (GL-13) ([ecc8f27](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ecc8f2739326cd0c49939d86bb60b8d6b9b5d267))


### Chores

* add form options (GL-11) ([125104a](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/125104a4fb24e71f1a985fb37456c56da6ec1746))
* add some components from shadcn library (GL-6) ([618c6de](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/618c6de83354a63752c35bdec4ae5a4ddfef64e5))
* declare partial fp frame containing release notes, identification, alternative names and description (GL-9) ([810ae9c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/810ae9c5bd5305004c7702069f9de4a841d9a4ae))
* install immer for immutable state updates (GL-16) ([85118fc](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/85118fc72e36b4b5dc53929f3eecb67dc3b5ccce))

## [0.3.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.2.0...v0.3.0) (2025-11-06)


### Chores

* create folder structure (GL-1) ([ef4abf1](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ef4abf1f34f430a39a1a89241dabe77b0a7bdb08))
* install and configure husky for pre commit checks (GL-15) ([20402e9](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/20402e9a31d7851aa321dc78a2121da5370a320b))
* install xml2js, jest,  zustand and framer-motion (GL-1) ([2dc7478](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2dc7478717ecd0aa8b5d62a85cbee3b42969d907))


### Documentation

* add dependencie descriptions to readme (GL-1) ([2cba008](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/2cba008a9697944e45649682d904d16386c388d7))
* add pages link, table of contents and minor formatting changes to readme (GL-3) ([36eb2e5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/36eb2e5ffc732aad7980b411391a401c8c946728))
* add project structure to toc (GL-1) ([8d37c71](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/8d37c71b0dd250cbec5fb439e30c2dd8eb68cbe6))
* better commenting for steps and small format changes in readme (GL-3) ([e55aa52](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/e55aa52c4d89204baa94aeefad10af0f7990fb5d))
* describe folder structure in readme (GL-1) ([ccbf129](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/ccbf12984a22e99c4be5a553caab5c002b038735))
* describe pipeline stages and steps (GL-3) ([c8aabf5](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/c8aabf5f0afdafa63c59f67daae05fe72511d06f))
* describe pre commit checks (GL-15) ([dfe87d6](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/dfe87d67fd94768d7675bba5b5ec7f45a25a96cf))

## [0.2.0](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/compare/v0.1.1...v0.2.0) (2025-11-05)


### Chores

* add format commands and format files (GL-2) ([b5b9d54](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/b5b9d544fce90d9c9488c42458b1ca4eab9d9a89))
* install prettier for formatting and add config (GL-2) ([023ec0c](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/023ec0c72face43de8edb1f9032776f3c2eee340))


### Continuous Integration

* add gitlab-pages deployment (GL-3) ([54b7a29](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/54b7a2931e7eb336e0c35affc7d3cb9905c321f6))
* format and lint check in lint stage (GL-3) ([f4e8b4b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/f4e8b4ba6fe298b705af9121189709a0a994ed05))

### 0.1.1 (2025-11-05)


### Chores

* add releasing commands to scripts (GL-4) ([1f6bf49](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/1f6bf49ccb12aa56d37d6ade997876049e89fec1))
* initialize nextjs project with shadcn (GL-1) ([09fce12](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/09fce12d645691db82ab0ead2aee0b18b7c73e9a))
* install standard-version and add base configuration (GL-4) ([86c4d1b](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/86c4d1bc45b0393c37d1cb029d702987d6b6905e))


### Documentation

* add releasing workflow to readme (GL-4) ([9a7c499](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/9a7c4999dd5b3df2f09938142704741ea6db6e06))
* update issue template (GL-1) ([fbe6bcf](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/fbe6bcf11f783f92c5d9d0014ce978c57ad87bb6))
* upload issue template (GL-1) ([159c069](https://gitlab.fhnw.ch/ip5-smartgridready/sgr-declaration-tool/commit/159c0690cfcdd32be727c526d5374b26f3b492d1))
