# Changelog

## [0.1.57](https://github.com/kicksideai/components/compare/sso-v0.1.56...sso-v0.1.57) (2027-01-01)


### Bug Fixes

* **sso:** keep the published private address entry ([#763](https://github.com/kicksideai/components/issues/763)) ([938bc95](https://github.com/kicksideai/components/commit/938bc954b6747175a219df2b50b540a8eb57ccd4))
* **sso:** sign in through a provider on the company network ([#760](https://github.com/kicksideai/components/issues/760)) ([43a69cb](https://github.com/kicksideai/components/commit/43a69cb957e3a09e054689153c8427b756a45e98))

## [0.1.56](https://github.com/kicksideai/components/compare/sso-v0.1.55...sso-v0.1.56) (2026-12-28)


### Bug Fixes

* resolve static UI audit defects with unit regression tests ([#739](https://github.com/kicksideai/components/issues/739)) ([deabfcb](https://github.com/kicksideai/components/commit/deabfcb1182dd59e095b48c7fe8f161e8863f7bf))

## [0.1.55](https://github.com/kicksideai/components/compare/sso-v0.1.54...sso-v0.1.55) (2026-12-26)


### Bug Fixes

* **sso,dashboards,research:** harden origin/redirect validation, restorer policy, and 5xx error responses ([#733](https://github.com/kicksideai/components/issues/733)) ([84d4d8f](https://github.com/kicksideai/components/commit/84d4d8f61ad787923ead58d43d3638038a520f1e))
* **sso:** enforce egress deny policies, validate OIDC discovery URLs, check userinfo sub, and scope public_reader_policy ([#734](https://github.com/kicksideai/components/issues/734)) ([bc43e17](https://github.com/kicksideai/components/commit/bc43e17ad9af39a314104e26094cb873375f3e0e))

## [0.1.54](https://github.com/kicksideai/components/compare/sso-v0.1.53...sso-v0.1.54) (2026-12-25)


### Bug Fixes

* **sso,dashboard,research,agent-onboarding:** structured errors, Luau typing, and host requirement defaults ([#729](https://github.com/kicksideai/components/issues/729)) ([1f0fd01](https://github.com/kicksideai/components/commit/1f0fd016ab0e2655a869d6ccdedab822223ebe92))

## [0.1.53](https://github.com/kicksideai/components/compare/sso-v0.1.52...sso-v0.1.53) (2026-12-25)


### Bug Fixes

* **sso:** keep sign-in working with protected secrets and providers on an own network ([#727](https://github.com/kicksideai/components/issues/727)) ([09be292](https://github.com/kicksideai/components/commit/09be2920debc00288886d9b15caa36ed94fceb9f))

## [0.1.52](https://github.com/kicksideai/components/compare/sso-v0.1.51...sso-v0.1.52) (2026-12-25)


### Bug Fixes

* **sso:** require JWKS verification and restrict private egress ([#720](https://github.com/kicksideai/components/issues/720)) ([3ec1683](https://github.com/kicksideai/components/commit/3ec1683ffad515d59bb30c0ff62eabf5e12faa21))

## [0.1.51](https://github.com/kicksideai/components/compare/sso-v0.1.50...sso-v0.1.51) (2026-12-25)


### Bug Fixes

* **sso:** persist in-flight OAuth/OIDC flow state in target_db for multi-node cluster mode ([#718](https://github.com/kicksideai/components/issues/718)) ([e11168b](https://github.com/kicksideai/components/commit/e11168be66d377a948483cb77ce61b492d45f9b6))

## [0.1.50](https://github.com/kicksideai/components/compare/sso-v0.1.49...sso-v0.1.50) (2026-12-24)


### Bug Fixes

* **modules:** ship user-facing Hub READMEs and add contract guard ([#711](https://github.com/kicksideai/components/issues/711)) ([9269455](https://github.com/kicksideai/components/commit/9269455ac77c6bd174c535b1d6c0b3f72e223b9d))
* **sso:** clearer sign-in settings, group mapping needs your own tenant ([#672](https://github.com/kicksideai/components/issues/672)) ([0bed35d](https://github.com/kicksideai/components/commit/0bed35d7d522adb84560a7b6c755c77a95e33f26))
* **sso:** grant unlink least-privilege user_provisioning access ([#712](https://github.com/kicksideai/components/issues/712)) ([c7c6b85](https://github.com/kicksideai/components/commit/c7c6b856e795ca56b88e6b872303867db227fb9f))
* **ui:** severity text reads in both themes ([#652](https://github.com/kicksideai/components/issues/652)) ([2e9d362](https://github.com/kicksideai/components/commit/2e9d362cc3eb2ca957c2bd2fb246be42b97bd281))

## [0.1.49](https://github.com/kicksideai/components/compare/sso-v0.1.48...sso-v0.1.49) (2026-12-23)


### Bug Fixes

* **sso:** use literal gsub replacement functions for tenant/tid substitution ([#705](https://github.com/kicksideai/components/issues/705)) ([4dc836b](https://github.com/kicksideai/components/commit/4dc836b3b74a5c4106472da4e3046f200352b07d))

## [0.1.48](https://github.com/kicksideai/components/compare/sso-v0.1.47...sso-v0.1.48) (2026-12-21)


### Bug Fixes

* **sso:** sign-in by email address needs a confirmation for that address ([147a728](https://github.com/kicksideai/components/commit/147a728c30b88ae1944d2ae3e38d8200e2542f6f))
* **sso:** sign-in by email address needs a confirmation for that address ([959e16d](https://github.com/kicksideai/components/commit/959e16d7f85bf57df83c863408f96ce072f257e7))

## [0.1.47](https://github.com/kicksideai/components/compare/sso-v0.1.46...sso-v0.1.47) (2026-12-11)


### Bug Fixes

* **sso:** resolve seeds and connectors from provider descriptors ([#601](https://github.com/kicksideai/components/issues/601)) ([bdf578b](https://github.com/kicksideai/components/commit/bdf578b6b12a1f13591f543d49f5d74ec6fbecca))

## [0.1.46](https://github.com/kicksideai/components/compare/sso-v0.1.45...sso-v0.1.46) (2026-11-19)


### Bug Fixes

* **ui:** adopt SDK 0.0.70 lifecycle helpers ([#143](https://github.com/kicksideai/components/issues/143)) ([7f09eb7](https://github.com/kicksideai/components/commit/7f09eb72ad77984c00cfeb3b161f467b4d14775b))

## [0.1.45](https://github.com/kicksideai/components/compare/sso-v0.1.44...sso-v0.1.45) (2026-11-17)


### Bug Fixes

* preserve web component host contracts and eager bundles ([#36](https://github.com/kicksideai/components/issues/36)) ([4384075](https://github.com/kicksideai/components/commit/43840756fd53380d09c80f1743f95b786fd3a5f7))
* run on wippy 0.3.64a with linear whitespace trims ([#120](https://github.com/kicksideai/components/issues/120)) ([edc935d](https://github.com/kicksideai/components/commit/edc935d50078c907bd9d623d8cfb5b4abd8b31fe))

## [0.1.44](https://github.com/kicksideai/components/compare/sso-v0.1.43...sso-v0.1.44) (2026-11-15)


### Bug Fixes

* **sso:** keep token-exchange credentials out of errors ([#106](https://github.com/kicksideai/components/issues/106)) ([92422f5](https://github.com/kicksideai/components/commit/92422f53dd3329f9f1f38cb0ae362304290df00d))

## [0.1.43](https://github.com/kicksideai/components/compare/sso-v0.1.42...sso-v0.1.43) (2026-11-06)


### Features

* **sso:** verify ES256 id_token signatures from EC P-256 JWKs ([#26](https://github.com/kicksideai/components/issues/26)) ([a0b837c](https://github.com/kicksideai/components/commit/a0b837c917dbd55e298acf8b2a43d171f0d748d1))

## [0.1.42](https://github.com/kicksideai/components/compare/sso-v0.1.41...sso-v0.1.42) (2026-11-06)


### Bug Fixes

* **docscout:** exclude host application and test support entries from the package ([346d872](https://github.com/kicksideai/components/commit/346d872445f3e8985a42d1d2bd3e5c34fcfa5596))

## [0.1.41](https://github.com/kicksideai/components/compare/sso-v0.1.40...sso-v0.1.41) (2026-10-28)


### Bug Fixes

* **sso:** authorize Users scope resolution during login ([#18](https://github.com/kicksideai/components/issues/18)) ([2b91324](https://github.com/kicksideai/components/commit/2b91324058babebb392fc3d53079d061fc57aefc))

## 0.1.40 (2026-10-17)

- Refresh packaged module descriptions and documentation.

## 0.1.38 (2026-10-14)

- Publish SSO from the components repository with unchanged package and registry identities.

## 0.1.35 (2026-10-09)

- Include all frontend build artifacts in the module package.

## 0.1.34 (2026-10-08)

- fix(sso): restore the Users provisioning and session sandbox grants (R4-I3, R4-I4) (21b280661)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Complete module policies for SSO and dynamic scope resources (a694563bf)
- Run native PostgreSQL gates through isolated module targets (3ddb9c541)

## 0.1.32

Current published Hub version.
