# @gemeente-denhaag/link

## 4.2.4

### Patch Changes

- 6fc89a4: De `@nl-design-system-candidate/*-react` packages zijn nu een `dependency` in plaats van een `devDependency`. Projecten die deze componenten gebruiken krijgen daardoor weer de juiste types. Voorheen gaf `Button` de fout `has no exported member 'Button'`, en bij de andere componenten werden de types stilletjes `any`.
  
  `Link` heeft ook `@gemeente-denhaag/icons` nu als `dependency`, omdat de types van `Link` `SvgIconProps` daaruit gebruiken.
  
  `Heading`, `NumberBadge`, `Paragraph` en `SkipLink` exporteren nu alles uit de candidate-package met `export *`, net als `Button`.

## 4.2.3

### Patch Changes

- a3eabd8: Update dependencies

## 4.2.2

### Patch Changes

- 068c53d: Internal tsconfig changes

## 4.2.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance

## 4.2.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

## 4.1.0

### Minor Changes

- 13b2cf1: Updated dependencies

## 4.0.1

### Patch Changes

- b400f45: Bump version to test npm publish

## 4.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

## 3.1.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

## 3.0.0

### Major Changes

- cb9b954: Used the new candidate components from NLDS:
  - Link
  - Heading
  - Paragraph
  - Data badge
  - Number badge

## 2.1.0

### Minor Changes

- d9476a8: Added smart LinkList component, changed link styling

## 2.0.2

### Patch Changes

- Updated dependencies [3d9fb01]
  - @gemeente-denhaag/icons@3.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [13b0618]
  - @gemeente-denhaag/icons@3.0.1

## 2.0.0

### Major Changes

- fbac8ba: Upgrade packages to latest

### Patch Changes

- Updated dependencies [fbac8ba]
  - @gemeente-denhaag/icons@3.0.0

## 1.1.1

### Patch Changes

- 4bbb7fa: Package maintenance
- Updated dependencies [4bbb7fa]
  - @gemeente-denhaag/icons@2.1.1

## 1.1.0

### Minor Changes

- 29c7807: Revert support for React 19 due to issues

### Patch Changes

- Updated dependencies [29c7807]
  - @gemeente-denhaag/icons@2.1.0

## 1.0.3

### Patch Changes

- f0bbe8f: Peer dependency change react-dom
- Updated dependencies [f0bbe8f]
  - @gemeente-denhaag/icons@2.0.3

## 1.0.2

### Patch Changes

- 216a26f: Fix issues with using the React components in an application with React 18
- Updated dependencies [216a26f]
  - @gemeente-denhaag/icons@2.0.2

## 1.0.1

### Patch Changes

- 1489449: Changed peerdependency from React 19 to React 18 or 19
- Updated dependencies [1489449]
  - @gemeente-denhaag/icons@2.0.1

## 1.0.0

### Major Changes

- ceb7b03: Upgrade packages. Including React 19

### Patch Changes

- Updated dependencies [ceb7b03]
  - @gemeente-denhaag/icons@2.0.0

## 0.2.3

### Patch Changes

- Updated dependencies [281fa34]
  - @gemeente-denhaag/icons@1.0.0
