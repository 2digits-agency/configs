## @2digits/prettier-config@4.0.57

### Update Prettier and the PostHog client

Updated Prettier to 3.10.3, `@prettier/plugin-oxc` to 0.2.5 and `posthog-node` to 6.10.1.

## @2digits/prettier-config@4.0.56

### Update `prettier` to 3.10.2

The config now expects `prettier` 3.10.2.

## @2digits/prettier-config@4.0.55

### Update `prettier` to 3.10.1

The config now expects `prettier` 3.10.1.

## @2digits/prettier-config@4.0.54

### Update `prettier` and `@prettier/plugin-oxc`

The config now uses `@prettier/plugin-oxc` 0.2.4 and expects `prettier` 3.10.0.

## @2digits/prettier-config@4.0.53

### Update local-pkg to 2.0.0

- Updated `local-pkg` to `2.0.0`, a major version bump

## @2digits/prettier-config@4.0.52

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

## @2digits/prettier-config@4.0.51

### Update prettier to 3.9.10

## @2digits/prettier-config@4.0.50

### Update prettier to 3.9.9

Update the Prettier peer dependency from 3.9.8 to 3.9.9, fixing Markdown text containing dollar signs being incorrectly parsed as math.

## @2digits/prettier-config@4.0.49

### Update prettier to 3.9.8



### Update @prettier/plugin-oxc to 0.2.3

## @2digits/prettier-config@4.0.48

### Configure declaration generation with the current Vite+ API

- Replaced `dts.tsgo` with `dts.generator: 'tsgo'` in package builds.

## @2digits/prettier-config@4.0.47

### Adopt TypeScript 7 while preserving ESLint compatibility

- Migrated non-ESLint package type checks and declaration builds to TypeScript 7.0.2, replacing native-preview and alias dependencies.
- Retained fast `tsgo` type checks for the ESLint config and plugin while keeping their TypeScript compiler API dependencies on TypeScript 6.0.3 through the named `eslint` catalog.
- Expanded the shared tsconfig's TypeScript peer range to support both TypeScript 6 and 7.

## @2digits/prettier-config@4.0.46

### Update prettier to 3.9.6



### Update @prettier/plugin-oxc to 0.2.2

# @2digits/prettier-config

## 4.0.45

### Patch Changes

- bfb16bd: Update Prettier plugins

  - Updated `@prettier/plugin-oxc` to 0.2.1
  - Updated `prettier-plugin-tailwindcss` to 0.8.1

## 4.0.44

### Patch Changes

- 7916d9c: Update prettier to 3.9.5

## 4.0.43

### Patch Changes

- 3103077: Update prettier to 3.9.4

## 4.0.42

### Patch Changes

- e88c38d: Update prettier to 3.9.1

  - Updated `@prettier/plugin-oxc` to 0.2.0

## 4.0.41

### Patch Changes

- 433d415: Update prettier to 3.8.4

## 4.0.40

### Patch Changes

- 128f6a2: Update prettier-plugin-jsdoc to 1.8.1

## 4.0.39

### Patch Changes

- cb2b172: Update local-pkg to 1.2.1

## 4.0.38

### Patch Changes

- e1f712a: Update prettier-plugin-tailwindcss to 0.8.0

## 4.0.37

### Patch Changes

- e139dc7: Update prettier-plugin-tailwindcss to 0.7.3

## 4.0.36

### Patch Changes

- 9e37180: Update prettier to 3.8.3

## 4.0.35

### Patch Changes

- 8be7864: Update prettier to 3.8.2

## 4.0.34

### Patch Changes

- Updated dependencies [2d85163]
  - @2digits/constants@1.1.18

## 4.0.33

### Patch Changes

- 85ba774: Update TypeScript to 6.0.2
- Updated dependencies [85ba774]
  - @2digits/constants@1.1.17

## 4.0.32

### Patch Changes

- 0877a3c: Update @ianvs/prettier-plugin-sort-imports to 4.7.1

## 4.0.31

### Patch Changes

- 6aec756: Update prettier to 3.8.1

## 4.0.30

### Patch Changes

- 74fbec6: Enable tsgo for declaration file generation

  - Updated tsdown configs to use `dts: { tsgo: true }` for faster .d.ts generation

- Updated dependencies [74fbec6]
  - @2digits/constants@1.1.16

## 4.0.29

### Patch Changes

- 4fb94d8: Migrate type checking from tsc to tsgo

  - Replaced `tsc --noEmit` with `tsgo --noEmit` in all package `types` scripts
  - Added `@typescript/native-preview` to devDependencies for tsgo binary

- Updated dependencies [4fb94d8]
  - @2digits/constants@1.1.15

## 4.0.28

### Patch Changes

- af910c8: Update prettier to 3.8.0

## 4.0.27

### Patch Changes

- Updated dependencies [a97ee7c]
  - @2digits/constants@1.1.14

## 4.0.26

### Patch Changes

- bf25506: Update `tsdown` to 0.18.4
- Updated dependencies [bf25506]
  - @2digits/constants@1.1.13

## 4.0.25

### Patch Changes

- e42299e: Bumped packages to force release
- Updated dependencies [e42299e]
  - @2digits/constants@1.1.12

## 4.0.24

### Patch Changes

- be22273: Updated dependencies

## 4.0.23

### Patch Changes

- 21458cc: Updated dependencies

## 4.0.22

### Patch Changes

- e542a19: Updated dependencies

## 4.0.21

### Patch Changes

- 6151000: Updated dependencies

## 4.0.20

### Patch Changes

- f3fe438: Updated package.json repository.url to have the correct git+https url
- 2bcbdd0: Updated tsdown
- b667174: Updated dependencies
- 92d4bcd: Enabled attw and publint during build
- Updated dependencies [f3fe438]
- Updated dependencies [2bcbdd0]
- Updated dependencies [92d4bcd]
  - @2digits/constants@1.1.11

## 4.0.19

### Patch Changes

- 5a4ff7d: Updated dependencies

## 4.0.18

### Patch Changes

- 7679d2b: Updated dependencies

## 4.0.17

### Patch Changes

- 2256882: Updated dependencies

## 4.0.16

### Patch Changes

- b726d7a: Updated dependencies

## 4.0.15

### Patch Changes

- 0b01013: Updated dependencies

## 4.0.14

### Patch Changes

- 74ce116: Updated dependencies

## 4.0.13

### Patch Changes

- 0d0a1a5: Changed peerDependencies to use catalog:
- 19e99a8: Updated dependencies
- 2a9fbab: Deduplicated dependencies
- Updated dependencies [19e99a8]
- Updated dependencies [2a9fbab]
  - @2digits/constants@1.1.10

## 4.0.12

### Patch Changes

- ca321d4: Fixed tsdown builds by using the new --config-loader option
- Updated dependencies [ca321d4]
  - @2digits/constants@1.1.9

## 4.0.11

### Patch Changes

- 136e668: Patched tsdown
- 681265d: Updated dependencies
- Updated dependencies [136e668]
- Updated dependencies [681265d]
  - @2digits/constants@1.1.8

## 4.0.10

### Patch Changes

- 6851bd0: Updated dependencies

## 4.0.9

### Patch Changes

- 4050acf: Patched tsdown
- 487df06: Updated packages
- Updated dependencies [4050acf]
- Updated dependencies [487df06]
  - @2digits/constants@1.1.7

## 4.0.8

### Patch Changes

- 0dfe8fc: Pinned rolldown-plugin-dts version to fix issues
- a72cdd1: Updated dependencies
- Updated dependencies [0dfe8fc]
- Updated dependencies [a72cdd1]
  - @2digits/constants@1.1.6

## 4.0.7

### Patch Changes

- 73511c9: Updated dependencies
- Updated dependencies [73511c9]
  - @2digits/constants@1.1.5

## 4.0.6

### Patch Changes

- 86d36fc: Updated dependencies
- Updated dependencies [86d36fc]
  - @2digits/constants@1.1.4

## 4.0.5

### Patch Changes

- 8bacc71: Updated dependencies

## 4.0.4

### Patch Changes

- 632cd21: Updated dependencies

## 4.0.3

### Patch Changes

- b4af45e: Updated dependencies

## 4.0.2

### Patch Changes

- a89a540: Updated dependencies
- Updated dependencies [a89a540]
  - @2digits/constants@1.1.3

## 4.0.1

### Patch Changes

- 443d854: Updated dependencies

## 4.0.0

### Major Changes

- ace3d75: Removed barely used prettier plugins

### Minor Changes

- 1e6a7ce: Updated prettier to version 3.6.0

## 3.4.3

### Patch Changes

- f88036c: Changed pnpm settings thoughout monorepo
- Updated dependencies [f88036c]
  - @2digits/constants@1.1.2

## 3.4.2

### Patch Changes

- cc20cef: Updated dependencies

## 3.4.1

### Patch Changes

- 34e2fce: Updated dependencies
- Updated dependencies [34e2fce]
  - @2digits/constants@1.1.1

## 3.4.0

### Minor Changes

- c1a347c: Updated from unbuild to tsdown

### Patch Changes

- d68354b: Updated dependencies
- Updated dependencies [c1a347c]
  - @2digits/constants@1.1.0

## 3.3.2

### Patch Changes

- 79bf7c8: Updated dependencies

## 3.3.1

### Patch Changes

- 75642dc: Updated dependencies
- 8f7bd6b: Removed defineConfig from utils and use satisfies directly

## 3.3.0

### Minor Changes

- 7551538: Fixed ESM CJS interop in unbuild

## 3.2.1

### Patch Changes

- 5c10362: Updated dependencies

## 3.2.0

### Minor Changes

- 5782eb5: Changed tsup to unbuild

### Patch Changes

- 940e238: Updated dependencies
- Updated dependencies [3b4f480]
- Updated dependencies [5782eb5]
  - @2digits/constants@1.0.0

## 3.1.0

### Minor Changes

- 1492082: Updated dependencies

### Patch Changes

- 29707a0: Updated dependencies
- Updated dependencies [29707a0]
  - @2digits/constants@0.3.8

## 3.0.4

### Patch Changes

- 100220d: Updated dependencies

## 3.0.3

### Patch Changes

- 69700ca: Updated deps

## 3.0.2

### Patch Changes

- 77764ca: Updated typescript
- 792e0fe: Updated local-pkg
- Updated dependencies [77764ca]
  - @2digits/constants@0.3.7

## 3.0.1

### Patch Changes

- bfa0249: Updated prettier-plugin-embed
- 73d2dbf: Updated tsup
- Updated dependencies [73d2dbf]
  - @2digits/constants@0.3.6

## 3.0.0

### Major Changes

- 3996ba4: Added prettier-plugin-sh for shell formatting

### Minor Changes

- d9d43a8: Updated TOML formatting rules

### Patch Changes

- 132b051: Updated prettier

## 2.7.2

### Patch Changes

- 8895765: Updated prettier-plugin-toml

## 2.7.1

### Patch Changes

- cdf78bf: Updated prettier

## 2.7.0

### Minor Changes

- 6e8409a: Updated printWidth to 120
- 898d3f2: Enabled experimentalOperatorPosition

### Patch Changes

- a4448ae: Updated prettier
- 3a618b0: Exclude pnpm-lock.yaml by default

## 2.6.6

### Patch Changes

- e4f7eee: Updated prettier-plugin-tailwindcss

## 2.6.5

### Patch Changes

- 78067d3: Updated prettier-plugin-tailwindcss

## 2.6.4

### Patch Changes

- 4ceff74: Updated @ianvs/prettier-plugin-sort-imports

## 2.6.3

### Patch Changes

- 1b9252d: Updated typescript
- 5badc78: Updated local-pkg
- Updated dependencies [1b9252d]
  - @2digits/constants@0.3.5

## 2.6.2

### Patch Changes

- 6c65b78: Updated prettier-plugin-jsdoc

## 2.6.1

### Patch Changes

- 16f781f: Updated prettier

## 2.6.0

### Minor Changes

- 4fd4e1d: Added @prettier/plugin-xml

### Patch Changes

- 4be1710: Updated prettier

## 2.5.4

### Patch Changes

- ac069b8: Updated prettier
- 697d059: Added expo import grouping

## 2.5.3

### Patch Changes

- f9605c5: Updated typescript
- Updated dependencies [f9605c5]
  - @2digits/constants@0.3.4

## 2.5.2

### Patch Changes

- 746ea8c: Updated local-pkg
- fcb8e54: Updated prettier-plugin-tailwindcss

## 2.5.1

### Patch Changes

- 4f511c3: fix(deps): update dependency @ianvs/prettier-plugin-sort-imports to v4.4.0

## 2.5.0

### Minor Changes

- 9966536: Added prettier-plugin-embed

### Patch Changes

- c6bda78: Changed sql formatting to sqlite

## 2.4.1

### Patch Changes

- ed3ba62: Updated package.json exports to correctly export types
- Updated dependencies [ed3ba62]
  - @2digits/constants@0.3.3

## 2.4.0

### Minor Changes

- f187442: Added postgresql formatting via prettier-plugin-sql

### Patch Changes

- bad4447: Added toml formatting options

## 2.3.4

### Patch Changes

- 44d42cc: Fixed semver regex to conform to new linting rules

## 2.3.3

### Patch Changes

- 14b8cbc: Updated typescript
- Updated dependencies [14b8cbc]
  - @2digits/constants@0.3.2

## 2.3.2

### Patch Changes

- 3ed7b91: Updated prettier-plugin-tailwindcss

## 2.3.1

### Patch Changes

- f8af040: Updated tsup
- Updated dependencies [f8af040]
  - @2digits/constants@0.3.1

## 2.3.0

### Minor Changes

- ec136e3: Updated typescript to 5.6.2

### Patch Changes

- Updated dependencies [ec136e3]
  - @2digits/constants@0.3.0

## 2.2.7

### Patch Changes

- dda9470: Pinned all dependency versions
- Updated dependencies [dda9470]
  - @2digits/constants@0.2.5

## 2.2.6

### Patch Changes

- af75f1d: Updated prettier-plugin-tailwindcss

## 2.2.5

### Patch Changes

- 04fc87d: Changed internal versioning to use pnpm's workspace protocol
- Updated dependencies [04fc87d]
  - @2digits/constants@0.2.4

## 2.2.4

### Patch Changes

- be605e6: Changed internal versioning to use pnpm's workspace protocol
- Updated dependencies [be605e6]
  - @2digits/constants@0.2.3

## 2.2.3

### Patch Changes

- 04d999e: Updated dependencies
- Updated dependencies [04d999e]
  - @2digits/constants@0.2.2

## 2.2.2

### Patch Changes

- 565875a: Updated dependencies

## 2.2.1

### Patch Changes

- 97f3f82: Updated deps
- Updated dependencies [97f3f82]
  - @2digits/constants@0.2.1

## 2.2.0

### Minor Changes

- 23fa9b0: Updated to typescript 5.5

### Patch Changes

- Updated dependencies [23fa9b0]
  - @2digits/constants@0.2.0

## 2.1.5

### Patch Changes

- fe1eba1: Updated deps

## 2.1.4

### Patch Changes

- 7cfdc5f: Updated dependencies
- Updated dependencies [7cfdc5f]
  - @2digits/constants@0.1.7

## 2.1.3

### Patch Changes

- 2a61ffd: Updated dependencies

## 2.1.2

### Patch Changes

- ad91acc: Updated dependencies

## 2.1.1

### Patch Changes

- 33a02c7: Updated dependencies
- 436aa65: Updated to pnpm 9
- Updated dependencies [33a02c7]
- Updated dependencies [436aa65]
  - @2digits/constants@0.1.6

## 2.1.0

### Minor Changes

- 4964761: Updated to typescript 5.4

### Patch Changes

- Updated dependencies [4964761]
  - @2digits/constants@0.1.5

## 2.0.1

### Patch Changes

- 6724345: Removed unused dependencies
- 1e82db7: Updated dependencies
- e4026ca: Removed unused type exports
- Updated dependencies [1e82db7]
  - @2digits/constants@0.1.4

## 2.0.0

### Major Changes

- f2c0754: Fixed prettier v3 to support vscode

### Minor Changes

- 0fc34f4: Added JSDoc formatting

### Patch Changes

- 3e16131: Updated deps
- Updated dependencies [3e16131]
  - @2digits/constants@0.1.3

## 1.1.2

### Patch Changes

- b0990d6: Reformatted tsconfigs
- cb3d9ca: Updated dependencies
- d176a70: Updated tailwind plugin
- Updated dependencies [b0990d6]
- Updated dependencies [cb3d9ca]
  - @2digits/constants@0.1.2

## 1.1.1

### Patch Changes

- 368e2f0: Removed toml plugin typedefs
- ff6a7bc: Updated dependencies
- Updated dependencies [ff6a7bc]
  - @2digits/constants@0.1.1

## 1.1.0

### Minor Changes

- 48306be: Bumped typescript version

### Patch Changes

- 7d35918: Properly declared types for toml plugin
- Updated dependencies [48306be]
  - @2digits/constants@0.1.0

## 1.0.0

### Major Changes

- 0145de4: Upgraded to prettier version 3

### Patch Changes

- 310849d: Bumped deps to latest version
- Updated dependencies [310849d]
  - @2digits/constants@0.0.6

## 0.9.4

### Patch Changes

- f4017b4: Updated deps
- Updated dependencies [f4017b4]
  - @2digits/constants@0.0.5

## 0.9.3

### Patch Changes

- 40cc43d: Moved prettier to prettier-config inside repo
- b11c8a6: Bumped typescript version
- Updated dependencies [b11c8a6]
  - @2digits/constants@0.0.4

## 0.9.2

### Patch Changes

- 4c04296: Updated typescript version
- Updated dependencies [4c04296]
  - @2digits/constants@0.0.3

## 0.9.1

### Patch Changes

- 71234fd: Updated exports fields to match new tsup output
- Updated dependencies [71234fd]
  - @2digits/constants@0.0.2

## 0.9.0

### Minor Changes

- 42782c2: Refactored tailwindFunctions to an external constants package

### Patch Changes

- 5163bba: Improved defineConfig types
- Updated dependencies [42782c2]
  - @2digits/constants@0.0.1

## 0.8.1

### Patch Changes

- eaf5c26: Updated dependencies

## 0.8.0

### Minor Changes

- 16c6614: Updated to typescript 5.1

## 0.7.0

### Minor Changes

- 53ada67: Upgraded prettier-plugin-sort-imports to 4.0.0
- 2f87ff0: Updated importOrder

### Patch Changes

- 6535261: Automatically detect typescript version

## 0.6.1

### Patch Changes

- 78922ff: Reworked pnpm install stuff

## 0.6.0

### Minor Changes

- 97d809c: Updated prettier config to use new import sorting plugin

### Patch Changes

- 9acc74f: Updated dependencies

## 0.5.0

### Minor Changes

- 3c00d38: Added new tailwind auto formatting in functions

## 0.4.0

### Minor Changes

- f7d5362: Modified the import sorting rules

### Patch Changes

- d0e7586: Updated types for the defineConfig helper util
- 7d1cb85: Updated deps

## 0.3.0

### Minor Changes

- 5281e1e: Added tailwindcss auto sorting for classnames

### Patch Changes

- 9c450e3: Changed import sorting plugin
- 1704a2c: Added new import sorting rules
- 0ee62f8: Updated deps

## 0.2.0

### Minor Changes

- f74f777: Upgraded typescript

### Patch Changes

- 726a473: Upgraded all packages

## 0.1.0

### Minor Changes

- 7cf1aa5: Updated the package.json to export the proper types

## 0.0.1

### Patch Changes

- 6ef9cc3: Initial release
