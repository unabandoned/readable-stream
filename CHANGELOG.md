# Changelog

## [4.9.0](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.8.6...readable-stream-v4.9.0) (2026-12-26)


### Features

* work with packages written for readable-stream 2 and 3 ([#48](https://github.com/unabandoned/readable-stream/issues/48)) ([7e9eeed](https://github.com/unabandoned/readable-stream/commit/7e9eeede747a69b5eb2cb2769c46b3a9785ae37b))

## [4.8.6](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.8.5...readable-stream-v4.8.6) (2026-10-09)


### Bug Fixes

* unwrap ESM-style process polyfills in internal streams ([#31](https://github.com/unabandoned/readable-stream/issues/31)) ([d1ef097](https://github.com/unabandoned/readable-stream/commit/d1ef097450551cf6c66ea38d8977fbed915e09fd))

## [4.8.5](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.8.4...readable-stream-v4.8.5) (2026-09-23)


### Bug Fixes

* stop dev-only commits from cutting releases ([#25](https://github.com/unabandoned/readable-stream/issues/25)) ([b45ac87](https://github.com/unabandoned/readable-stream/commit/b45ac87579525bf443c45787346539bd79682b1e))

## [4.8.4](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.8.3...readable-stream-v4.8.4) (2026-09-21)


### Bug Fixes

* **test:** accept either error Node raises for an invalid encoding ([12109ae](https://github.com/unabandoned/readable-stream/commit/12109ae18bb63a490171278dda72cee5d110f1dc))


### Dependencies & maintenance

* **deps:** update unabandoned/.github action to v1.1.0 ([#20](https://github.com/unabandoned/readable-stream/issues/20)) ([677bd0d](https://github.com/unabandoned/readable-stream/commit/677bd0de94f88f9be9fc1910207f571d9e167511))

## [4.8.3](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.8.2...readable-stream-v4.8.3) (2026-08-28)


### Dependencies & maintenance

* **deps:** update unabandoned/.github action to v1.0.3 ([#18](https://github.com/unabandoned/readable-stream/issues/18)) ([47c29aa](https://github.com/unabandoned/readable-stream/commit/47c29aa8205d8feb70d9a62eb87f84fe61ebf011))

## [4.8.2](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.8.1...readable-stream-v4.8.2) (2026-08-23)


### Dependencies & maintenance

* **deps:** update unabandoned/.github action to v1.0.1 ([#15](https://github.com/unabandoned/readable-stream/issues/15)) ([1607e4b](https://github.com/unabandoned/readable-stream/commit/1607e4be046331361aee56510969d00567beaf33))
* **deps:** update unabandoned/.github action to v1.0.2 ([#17](https://github.com/unabandoned/readable-stream/issues/17)) ([d282a88](https://github.com/unabandoned/readable-stream/commit/d282a88ce9dda10afb52615291d1d91472f2b779))

## [4.8.1](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.8.0...readable-stream-v4.8.1) (2026-08-14)


### Dependencies & maintenance

* add .unabandoned.yml dashboard metadata ([#11](https://github.com/unabandoned/readable-stream/issues/11)) ([5e62aed](https://github.com/unabandoned/readable-stream/commit/5e62aed6f28dbac418d075ddc21f56947325f86c))
* **deps:** update dependency c8 to v12 ([#8](https://github.com/unabandoned/readable-stream/issues/8)) ([26449e3](https://github.com/unabandoned/readable-stream/commit/26449e3ea81697027c0b46dd41a56f501a07fd3f))
* **deps:** update unabandoned/.github digest to 461710f ([#13](https://github.com/unabandoned/readable-stream/issues/13)) ([d38420b](https://github.com/unabandoned/readable-stream/commit/d38420b448c7477f0b881c3ce962e2f530c4ef87))
* **deps:** update unabandoned/.github digest to 88ce617 ([#6](https://github.com/unabandoned/readable-stream/issues/6)) ([ea569f0](https://github.com/unabandoned/readable-stream/commit/ea569f0b7e7887783f313d53d286d598a73c9ec0))
* migrate the test suite from node-tap to node:test ([#12](https://github.com/unabandoned/readable-stream/issues/12)) ([410e8e6](https://github.com/unabandoned/readable-stream/commit/410e8e63c181ee4ef81d6aa4bf825196b8a9cffc))
* pin reusable workflows to the @unabandoned/.github v1.0.0 release ([#14](https://github.com/unabandoned/readable-stream/issues/14)) ([88ef244](https://github.com/unabandoned/readable-stream/commit/88ef244bc8de0ee45cc6981fb54c927c8c9a63eb))

## [4.8.0](https://github.com/unabandoned/readable-stream/compare/readable-stream-v4.7.0...readable-stream-v4.8.0) (2026-08-14)


### Features

* onboard as @unabandoned/readable-stream with a maintained dependency tree ([#1](https://github.com/unabandoned/readable-stream/issues/1)) ([4f3fea5](https://github.com/unabandoned/readable-stream/commit/4f3fea5bdedbad5a72f2217230df60dc4746162b))


### Bug Fixes

* 11 Only 'null' is magical ([360d413](https://github.com/unabandoned/readable-stream/commit/360d413c86ab0a114b8bad95ec238e9ef241cffa))
* add string decoder as a dependency ([#522](https://github.com/unabandoned/readable-stream/issues/522)) ([50435d1](https://github.com/unabandoned/readable-stream/commit/50435d1b31a9d08741c82c7f6b74a3c696537c3c))
* avoid using bigint literal syntax ([#542](https://github.com/unabandoned/readable-stream/issues/542)) ([c14d358](https://github.com/unabandoned/readable-stream/commit/c14d358e94d6be98e4c2877567d1420eabd2e013))
* don't require `stream` package in codebase ([#520](https://github.com/unabandoned/readable-stream/issues/520)) ([8c9c011](https://github.com/unabandoned/readable-stream/commit/8c9c0113c35a48410656f7427d1da4dd508d44c6))
* removes `Readable.fromWeb` and `Readable.toWeb` methods  ([#506](https://github.com/unabandoned/readable-stream/issues/506)) ([29fae5b](https://github.com/unabandoned/readable-stream/commit/29fae5b0d6d4c0f37ef2a3468567bbb041ae5de8))
* use workaround loading process-shim for browserify ([#497](https://github.com/unabandoned/readable-stream/issues/497)) ([b733ae5](https://github.com/unabandoned/readable-stream/commit/b733ae549e674b639a2528ddfd5394b6b8bb9bb4))


### Dependencies & maintenance

* add GitHub token permissions for workflows ([#479](https://github.com/unabandoned/readable-stream/issues/479)) ([69708c7](https://github.com/unabandoned/readable-stream/commit/69708c7eee26da6d61c0ed7ff68253e41eeb7521))
* add node 20 to CI checks ([#518](https://github.com/unabandoned/readable-stream/issues/518)) ([ba27fd8](https://github.com/unabandoned/readable-stream/commit/ba27fd82f56e0a97ef8ba343af34a5902e3f328b))
* **deps:** pin dependencies ([#3](https://github.com/unabandoned/readable-stream/issues/3)) ([c9b9dd2](https://github.com/unabandoned/readable-stream/commit/c9b9dd272a7b841e80f160ca08f2314fb1aa655c))
* **deps:** update unabandoned/.github digest to ae2bd5a ([#4](https://github.com/unabandoned/readable-stream/issues/4)) ([0720078](https://github.com/unabandoned/readable-stream/commit/072007882accaeded4b40670934af2784b3af4b8))
* just build to fix whitespace issues ([#498](https://github.com/unabandoned/readable-stream/issues/498)) ([6efcd35](https://github.com/unabandoned/readable-stream/commit/6efcd356cca3dd8ccfba3f9e02b6ad3e30d55f35))
* update tests to v0.9.9 ([b72a7ca](https://github.com/unabandoned/readable-stream/commit/b72a7cafa2432fade9a0aced8aaf0205033594f3))
* use the shared Travis config ([#444](https://github.com/unabandoned/readable-stream/issues/444)) ([78f58e0](https://github.com/unabandoned/readable-stream/commit/78f58e0f76379dd0c454f86bc0bb20861162f4c5)), closes [#442](https://github.com/unabandoned/readable-stream/issues/442)
