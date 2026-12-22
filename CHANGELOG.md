# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1](https://github.com/tinroad/opcua-gateway/compare/v1.1.0...v1.1.1) (2026-12-22)


### Bug Fixes

* **compose:** honor configured OPC UA endpoint ([#8](https://github.com/tinroad/opcua-gateway/issues/8)) ([43ed170](https://github.com/tinroad/opcua-gateway/commit/43ed17006dac43a1bf7e7a06efb480e0323b0523))

## [1.1.0](https://github.com/tinroad/opcua-gateway/compare/v1.0.1...v1.1.0) (2026-12-21)


### Bug Fixes

* **logger:** honor `LOG_FILE_ERROR` and `LOG_FILE_COMBINED` environment variables with safe relative-path resolution and automatic parent directory creation

### Dependencies & Runtime

* **deps:** update `node-opcua` minimum floor to `^2.196.0` and refresh production dependency floors (`express`, `helmet`, `winston`, `net-snmp`, `dotenv`, `cors`, `morgan`, `express-validator`, `serve-index`)
* **deps:** add `chalk` (`^6.0.1`) to work around an undeclared runtime import in `node-opcua-certificate-manager@2.195.0` during `--omit=dev` production installs
* **deps:** upgrade `supertest` to `^7.3.2` and override `nodemon`'s `minimatch` to `^11.0.19` to resolve `GHSA-g3hv-75wg-m249` and `GHSA-c859-jr93-m5j4`
* **runtime:** align `engines.node` requirement to `>=22.13.0` matching `node-opcua@2.196.0`, CI, and `node:22-alpine`

### Docker & Infrastructure

* **docker:** run `node src/server.js` directly as container `CMD` for clean `SIGTERM` handling and clear npm cache after production install
* **docker:** remove obsolete top-level `version` key and align `LOG_FILE_*` paths with `/usr/src/app/logs` in `docker-compose.yml`
* **docker:** exclude `.env*`, `package-lock.json`, `logs`, `coverage`, and `.github` in `.dockerignore`

### Documentation

* **readme:** sharpen opening value proposition and add `Production & Commercial Support` section (`README.md` and `README.es.md`)

## [1.0.1](https://github.com/tinroad/opcua-gateway/compare/v1.0.0...v1.0.1) (2026-08-19)


### Bug Fixes

* **auth:** fail closed when credentials are missing ([df24b61](https://github.com/tinroad/opcua-gateway/commit/df24b61bff0ea411424230607e2c81866d8ee417))
* **auth:** fail closed when credentials are missing ([e66706d](https://github.com/tinroad/opcua-gateway/commit/e66706d35a7a0415b136c18ef4a7840919f9f655))
* **ci:** align Node runtime and Husky setup ([e3c9087](https://github.com/tinroad/opcua-gateway/commit/e3c9087eb689430400d60c3b8312031fd9a69c8e))

## 1.0.0 (2025-03-25)


### Features

* **snmp:** implementación de monitoreo SNMP con pruebas unitarias e integración ([0edef96](https://github.com/tinroad/opcua-gateway/commit/0edef967062090e818cbe54e87d520d17e02e027))


### Bug Fixes

* **app:** actualizar rutas y mejorar manejo de errores en SNMP y OPC UA ([e43bc45](https://github.com/tinroad/opcua-gateway/commit/e43bc4573baf3255b6023a68898670df4517e81b))
* **opcua:** mejora en el manejo de errores y métricas en OPCUAService ([6916405](https://github.com/tinroad/opcua-gateway/commit/69164051456026352412267e3e475c11c40d97f9))
* **snmp:** mejora manejo de sesiones y recursos en tests ([9a4d121](https://github.com/tinroad/opcua-gateway/commit/9a4d12100803f3ff31aea72813af1300595d8ee6))

## [1.0.0] - 2023-03-21

### Features

- Initial release
- Secure connection to OPC UA servers
- REST API for value reading and writing
- Connection pooling system
- Automatic reconnection handling
- Configurable logging
- Health monitoring endpoints
- Authentication with Basic Auth and API Key
- Rate limiting and CORS protection
