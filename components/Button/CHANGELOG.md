# @gemeente-denhaag/button

## 4.0.1

### Patch Changes

- 6fc89a4: De `@nl-design-system-candidate/*-react` packages zijn nu een `dependency` in plaats van een `devDependency`. Projecten die deze componenten gebruiken krijgen daardoor weer de juiste types. Voorheen gaf `Button` de fout `has no exported member 'Button'`, en bij de andere componenten werden de types stilletjes `any`.
  
  `Link` heeft ook `@gemeente-denhaag/icons` nu als `dependency`, omdat de types van `Link` `SvgIconProps` daaruit gebruiken.
  
  `Heading`, `NumberBadge`, `Paragraph` en `SkipLink` exporteren nu alles uit de candidate-package met `export *`, net als `Button`.

## 4.0.0

### Major Changes

- a931e64: Button is nu gebaseerd op `@nl-design-system-candidate/button-react` en `@nl-design-system-candidate/button-css`.
  
  Breaking changes in `Button`:
  
  - `variant="primary-action" | "secondary-action"` is vervangen door `purpose="primary" | "secondary" | "subtle"`. Zonder `purpose` wordt de default button getoond.
  - `icon` + `iconAlign` zijn vervangen door `iconStart` en `iconEnd`.
  - `size` is verwijderd.
  - Nieuw: `hint`, `iconOnly`, `busy`, `toggle`, `pressed`, `label` en `htmlDisabled`.
  - `disabled` zet nu `aria-disabled="true"` in plaats van het native `disabled` attribuut; de button blijft focusbaar en de `onClick` moet zelf afgevangen worden.
  - De classnames zijn `nl-button*` in plaats van `denhaag-button*`.
  - `StatusButton` (en de types `StatusButtonProps`, `LoadingState` en `LoadingStateButtonLabels`) is verwijderd.
  - De Button CSS zit niet meer in `@gemeente-denhaag/components-css`.
  - `PageButtons` (`@gemeente-denhaag/pagebuttons`) is verwijderd, inclusief de CSS in `@gemeente-denhaag/components-css` en de `denhaag.page-buttons.*` tokens. Gebruik `Button` en `ButtonLink`.
  
  Componenten die de oude `denhaag-button` classes gebruikten:
  
  - `CardAuthentication` en `CtaImageContent` gebruiken voor links nu `ButtonLink` (`@gemeente-denhaag/button-link`).
  - De styling in `Alert`, `AnchorNavigation`, `Hero` en `RichText` verwijst nu naar `.nl-button` / `.utrecht-button-link` en de `--nl-button-*` variabelen.
  
  Design tokens:
  
  - Nieuw: `nl.button.*` component tokens, overgenomen uit de HDS Library in Figma.
  - Nieuw: ontbrekende common color tokens uit Figma: `basis.color.selected.border-*`, de groepen `highlight-inverse` en `selected-inverse`, `basis.focus.*`, de kleuren van `basis.form-control.*`, `basis.heading.color` en `common.action-3.*`.
  - Nieuw: border-style tokens uit Figma: `common.border-style.default`, `common.focus.border-style` en `basis.focus.border-style`.
  - De `utrecht.button.*` tokens zijn gelijkgetrokken met `nl.button.*`, zodat `ButtonLink` en andere Utrecht buttons er hetzelfde uitzien als de nieuwe Button.
  - De common color tokens verwijzen nu alleen nog naar primitives.
  - Breaking: `basis.color.heading.color` heet nu `basis.heading.color` (zoals in NL Design System en Figma).
  - Breaking: de `denhaag.button.*` tokens zijn verwijderd; gebruik `nl.button.*`. `nl.skip-link` verwijst nu direct naar common tokens (zelfde waarden).
  - Breaking: de ongebruikte tokens `basis.color.positive.bg-document`, `bg-subtle` en `border-subtle` zijn verwijderd.

## 3.2.0

### Minor Changes

- 2076b4f: Update color tokens

## 3.1.3

### Patch Changes

- 068c53d: Internal tsconfig changes
- Updated dependencies [12c575c]
- Updated dependencies [068c53d]
  - @gemeente-denhaag/icons@4.3.0

## 3.1.2

### Patch Changes

- Updated dependencies [1c01ca2]
- Updated dependencies [5b7fe62]
  - @gemeente-denhaag/icons@4.2.2

## 3.1.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance
- Updated dependencies [80d20a5]
  - @gemeente-denhaag/icons@4.2.1

## 3.1.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

### Patch Changes

- Updated dependencies [2d64bbd]
  - @gemeente-denhaag/icons@4.2.0

## 3.0.4

### Patch Changes

- Updated dependencies [de81258]
  - @gemeente-denhaag/icons@4.1.0

## 3.0.3

### Patch Changes

- 56e8a14: Change token names
- 16a41e6: Change tokens

## 3.0.2

### Patch Changes

- Updated dependencies [71c6fad]
  - @gemeente-denhaag/icons@4.0.1

## 3.0.1

### Patch Changes

- 946c3df: Merge tokens to one single package

## 3.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

### Patch Changes

- Updated dependencies [73b2123]
  - @gemeente-denhaag/icons@4.0.0

## 2.2.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

### Patch Changes

- Updated dependencies [154dfe5]
  - @gemeente-denhaag/icons@3.1.0

## 2.1.1

### Patch Changes

- Updated dependencies [3d9fb01]
  - @gemeente-denhaag/icons@3.0.2

## 2.1.0

### Minor Changes

- 13b0618: Added button loading state variant + new spinner icon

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
