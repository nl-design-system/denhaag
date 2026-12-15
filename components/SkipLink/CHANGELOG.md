# @gemeente-denhaag/skip-link

## 1.2.4

### Patch Changes

- 6fc89a4: De `@nl-design-system-candidate/*-react` packages zijn nu een `dependency` in plaats van een `devDependency`. Projecten die deze componenten gebruiken krijgen daardoor weer de juiste types. Voorheen gaf `Button` de fout `has no exported member 'Button'`, en bij de andere componenten werden de types stilletjes `any`.
  
  `Link` heeft ook `@gemeente-denhaag/icons` nu als `dependency`, omdat de types van `Link` `SvgIconProps` daaruit gebruiken.
  
  `Heading`, `NumberBadge`, `Paragraph` en `SkipLink` exporteren nu alles uit de candidate-package met `export *`, net als `Button`.

## 1.2.3

### Patch Changes

- a3eabd8: Update dependencies

## 1.2.2

### Patch Changes

- 068c53d: Internal tsconfig changes

## 1.2.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance

## 1.2.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

## 1.1.0

### Minor Changes

- 13b2cf1: Updated dependencies

## 1.0.0

### Major Changes

- 1ed7367: Add new SkipLink component
