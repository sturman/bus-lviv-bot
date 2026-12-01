## [1.5.1](https://github.com/sturman/bus-lviv-bot/compare/v1.5.0...v1.5.1) (2026-12-01)

### Bug Fixes

* **cdk:** enable recommended feature flags for aws-cdk-lib 2.278.0 ([76f0d4e](https://github.com/sturman/bus-lviv-bot/commit/76f0d4e6d19257d9240bb0c21cca4a8d9c721ed0))

## [1.5.0](https://github.com/sturman/bus-lviv-bot/compare/v1.4.2...v1.5.0) (2026-11-24)

### Features

* **lambda:** run the bot on the Node.js 26 runtime ([b2c8ab3](https://github.com/sturman/bus-lviv-bot/commit/b2c8ab3e2d8f6da675e4c0d9fc08b53faa1d52c8))

## [1.4.2](https://github.com/sturman/bus-lviv-bot/compare/v1.4.1...v1.4.2) (2026-11-11)

### Bug Fixes

* raise Lambda timeout above the API timeout and clean up audit findings ([eed9be3](https://github.com/sturman/bus-lviv-bot/commit/eed9be3e2d52d126eaf4665d704ba6c30f647918))

## [1.4.1](https://github.com/sturman/bus-lviv-bot/compare/v1.4.0...v1.4.1) (2026-07-27)

### Bug Fixes

* **lad:** tell the user when a stop number does not exist ([ffc6f73](https://github.com/sturman/bus-lviv-bot/commit/ffc6f735407fac020dcbdca7a6e3ddf080fb352b))

## [1.4.0](https://github.com/sturman/bus-lviv-bot/compare/v1.3.1...v1.4.0) (2026-07-27)

### Features

* **lad:** rework stop message and fix response types ([3fe2a6e](https://github.com/sturman/bus-lviv-bot/commit/3fe2a6e247767426bbfa109cd30652d0348c732e))

## [1.3.1](https://github.com/sturman/bus-lviv-bot/compare/v1.3.0...v1.3.1) (2026-07-27)

### Bug Fixes

* **lad:** render trolleybus emoji for live vehicle_type ([3c1284c](https://github.com/sturman/bus-lviv-bot/commit/3c1284ca425007f0448bc95d4d9e0f151b3755a3))

## [1.3.0](https://github.com/sturman/bus-lviv-bot/compare/v1.2.2...v1.3.0) (2026-07-27)

### Features

* **lambda:** set function architecture to ARM_64 ([d092735](https://github.com/sturman/bus-lviv-bot/commit/d09273519a4878c4e37d35313d3946e62806298a))

## [1.2.2](https://github.com/sturman/bus-lviv-bot/compare/v1.2.1...v1.2.2) (2026-07-14)

### Bug Fixes

* resolve npm audit vulnerabilities ([9203979](https://github.com/sturman/bus-lviv-bot/commit/9203979e241414ee5f756c456cffb3c45aa516d8))

## [1.2.1](https://github.com/sturman/bus-lviv-bot/compare/v1.2.0...v1.2.1) (2026-01-11)

### Bug Fixes

* improve error handling ([f283295](https://github.com/sturman/bus-lviv-bot/commit/f2832954fa9f30fc897e81dbdaaf0cfbcc134a26))

## [1.2.0](https://github.com/sturman/bus-lviv-bot/compare/v1.1.4...v1.2.0) (2025-12-27)

### Features

* **lambda:** update runtime from Node.js 22.x to 24.x ([c910219](https://github.com/sturman/bus-lviv-bot/commit/c91021915f308c6cca2008481d5d0fc34106b1fb))

## [1.1.4](https://github.com/sturman/bus-lviv-bot/compare/v1.1.3...v1.1.4) (2025-08-27)

### Bug Fixes

* remove import workspaces from jest.config ([d999822](https://github.com/sturman/bus-lviv-bot/commit/d999822a602c1aac540ff57eeac074315dc23e1f))

## [1.1.3](https://github.com/sturman/bus-lviv-bot/compare/v1.1.2...v1.1.3) (2025-08-25)

### Bug Fixes

* update AWS CDK feature flags ([51731d3](https://github.com/sturman/bus-lviv-bot/commit/51731d32c672a6ff910584565df087d49019637b))

## [1.1.2](https://github.com/sturman/bus-lviv-bot/compare/v1.1.1...v1.1.2) (2024-12-12)

### Bug Fixes

* update eslint dependencies ([5a0031f](https://github.com/sturman/bus-lviv-bot/commit/5a0031f10896973993b5ac59099f2bd0904ab5b3))

## [1.1.1](https://github.com/sturman/bus-lviv-bot/compare/v1.1.0...v1.1.1) (2024-12-12)

### Bug Fixes

* update Lambda function runtime to `NODEJS_22_X` ([9b88c6f](https://github.com/sturman/bus-lviv-bot/commit/9b88c6fa444bf2cc89a9128abea242c735d55b59))

## [1.1.0](https://github.com/sturman/bus-lviv-bot/compare/v1.0.2...v1.1.0) (2024-10-15)

### Features

* show logs and users on a CloudWatch dashboard ([6b23d6e](https://github.com/sturman/bus-lviv-bot/commit/6b23d6e7578e6b807641c1b87fe567c2e00e49e2))

## [1.0.2](https://github.com/sturman/bus-lviv-bot/compare/v1.0.1...v1.0.2) (2024-10-01)

### Bug Fixes

* fix end stop in reply message ([b3ce067](https://github.com/sturman/bus-lviv-bot/commit/b3ce067e2e3ffaa757d1a635f045e03322b7eb92))

## [1.0.1](https://github.com/sturman/bus-lviv-bot/compare/v1.0.0...v1.0.1) (2024-10-01)

### Bug Fixes

* do not use environment name ([4aa6451](https://github.com/sturman/bus-lviv-bot/commit/4aa64513853a801d4c2d166a30a570b377c17fa3))
* output Lambda URL to SSM parameter ([7c615fd](https://github.com/sturman/bus-lviv-bot/commit/7c615fd6e241718fe9af156b1d81abf4a9b278ba))

## 1.0.0 (2024-10-01)

### Features

* add eslint ([a8012b3](https://github.com/sturman/bus-lviv-bot/commit/a8012b337e5b8b089cdfde733d3dcca55a12e238))
* migrate bus_lviv_bot to TypeScript and AWS CDK ([dcf5592](https://github.com/sturman/bus-lviv-bot/commit/dcf5592d2f5e017a0e7fc2bd75e9c07501da002e))

### Bug Fixes

* configure jest ([a650510](https://github.com/sturman/bus-lviv-bot/commit/a6505105e12e6b090d881e1624fabef695b2577d))
* configure jest ([7d4bb21](https://github.com/sturman/bus-lviv-bot/commit/7d4bb214426c9789d432bcd908a97957d10a9bb9))
* handle APIGatewayProxyEventV2 event ([00c1da8](https://github.com/sturman/bus-lviv-bot/commit/00c1da8d402bf358042031ea4a30d010dc7e11b7))
* install dependencies ([68e95bf](https://github.com/sturman/bus-lviv-bot/commit/68e95bf4f077379fc80cbcc9ee41f1afe63df7b9))
* stringify message ([23befb3](https://github.com/sturman/bus-lviv-bot/commit/23befb301221b066ae9d0da0849b4dd199f4014b))
* use secret to pass AWS role ARN ([ff1c1b8](https://github.com/sturman/bus-lviv-bot/commit/ff1c1b851695c6d0b4b271b339eb83ef26a104f7))
