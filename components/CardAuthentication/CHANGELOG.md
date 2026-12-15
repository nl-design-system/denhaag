# @gemeente-denhaag/card-authentication

## 2.1.8

### Patch Changes

- Updated dependencies [6fc89a4]
  - @gemeente-denhaag/link@4.2.4
  - @gemeente-denhaag/card@5.2.2

## 2.1.7

### Patch Changes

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

## 2.1.6

### Patch Changes

- Updated dependencies [a3eabd8]
  - @gemeente-denhaag/link@4.2.3
  - @gemeente-denhaag/card@5.2.1

## 2.1.5

### Patch Changes

- Updated dependencies [2076b4f]
  - @gemeente-denhaag/button@3.2.0
  - @gemeente-denhaag/card@5.2.0

## 2.1.4

### Patch Changes

- 068c53d: Internal tsconfig changes
- Updated dependencies [068c53d]
  - @gemeente-denhaag/button@3.1.3
  - @gemeente-denhaag/button-group@2.1.2
  - @gemeente-denhaag/card@5.1.4
  - @gemeente-denhaag/link@4.2.2

## 2.1.3

### Patch Changes

- @gemeente-denhaag/button@3.1.2
- @gemeente-denhaag/card@5.1.3
- @gemeente-denhaag/link@4.2.1

## 2.1.2

### Patch Changes

- Updated dependencies [38aa5c8]
  - @gemeente-denhaag/card@5.1.2

## 2.1.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance
- Updated dependencies [80d20a5]
  - @gemeente-denhaag/button-group@2.1.1
  - @gemeente-denhaag/button@3.1.1
  - @gemeente-denhaag/card@5.1.1
  - @gemeente-denhaag/link@4.2.1

## 2.1.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

### Patch Changes

- Updated dependencies [2d64bbd]
  - @gemeente-denhaag/link@4.2.0
  - @gemeente-denhaag/button@3.1.0
  - @gemeente-denhaag/button-group@2.1.0
  - @gemeente-denhaag/card@5.1.0

## 2.0.10

### Patch Changes

- @gemeente-denhaag/button@3.0.4
- @gemeente-denhaag/card@5.0.7
- @gemeente-denhaag/link@4.1.0

## 2.0.9

### Patch Changes

- Updated dependencies [56e8a14]
- Updated dependencies [16a41e6]
  - @gemeente-denhaag/button@3.0.3

## 2.0.8

### Patch Changes

- Updated dependencies [13b2cf1]
  - @gemeente-denhaag/link@4.1.0
  - @gemeente-denhaag/card@5.0.6

## 2.0.7

### Patch Changes

- @gemeente-denhaag/button@3.0.2
- @gemeente-denhaag/card@5.0.5
- @gemeente-denhaag/link@4.0.1

## 2.0.6

### Patch Changes

- Updated dependencies [b55e74b]
  - @gemeente-denhaag/card@5.0.4

## 2.0.5

### Patch Changes

- Updated dependencies [3446d8d]
  - @gemeente-denhaag/card@5.0.3

## 2.0.4

### Patch Changes

- Updated dependencies [b400f45]
  - @gemeente-denhaag/link@4.0.1
  - @gemeente-denhaag/card@5.0.2

## 2.0.3

### Patch Changes

- Updated dependencies [946c3df]
  - @gemeente-denhaag/button-group@2.0.1
  - @gemeente-denhaag/button@3.0.1

## 2.0.2

### Patch Changes

- 56928d4: Removed the global heading/paragraph styling

## 2.0.1

### Patch Changes

- @gemeente-denhaag/card@5.0.1

## 2.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

### Patch Changes

- Updated dependencies [73b2123]
  - @gemeente-denhaag/button@3.0.0
  - @gemeente-denhaag/link@4.0.0
  - @gemeente-denhaag/button-group@2.0.0
  - @gemeente-denhaag/card@5.0.0

## 1.1.1

### Patch Changes

- Updated dependencies [9fd7b1a]
  - @gemeente-denhaag/card@4.1.1

## 1.1.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

### Patch Changes

- Updated dependencies [154dfe5]
  - @gemeente-denhaag/button@2.2.0
  - @gemeente-denhaag/button-group@1.1.0
  - @gemeente-denhaag/card@4.1.0
  - @gemeente-denhaag/link@3.1.0

## 1.0.9

### Patch Changes

- Updated dependencies [cb9b954]
  - @gemeente-denhaag/card@4.0.0
  - @gemeente-denhaag/link@3.0.0

## 1.0.8

### Patch Changes

- Updated dependencies [d9476a8]
  - @gemeente-denhaag/link@2.1.0
  - @gemeente-denhaag/card@3.0.2

## 1.0.7

### Patch Changes

- Updated dependencies [aed39ad]
  - @gemeente-denhaag/card@3.0.1

## 1.0.6

### Patch Changes

- Updated dependencies [f3721da]
  - @gemeente-denhaag/card@3.0.0

## 1.0.5

### Patch Changes

- @gemeente-denhaag/button@2.1.1
- @gemeente-denhaag/card@2.0.5
- @gemeente-denhaag/link@2.0.2

## 1.0.4

### Patch Changes

- Updated dependencies [13b0618]
  - @gemeente-denhaag/button@2.1.0
  - @gemeente-denhaag/card@2.0.4
  - @gemeente-denhaag/link@2.0.1

## 1.0.3

### Patch Changes

- @gemeente-denhaag/card@2.0.3

## 1.0.2

### Patch Changes

- @gemeente-denhaag/card@2.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [2a50d58]
  - @gemeente-denhaag/card@2.0.1

## 1.0.0

### Major Changes

- fbac8ba: Upgrade packages to latest

### Patch Changes

- Updated dependencies [fbac8ba]
  - @gemeente-denhaag/button@2.0.0
  - @gemeente-denhaag/button-group@1.0.0
  - @gemeente-denhaag/card@2.0.0
  - @gemeente-denhaag/link@2.0.0

## 0.1.10

### Patch Changes

- 4bbb7fa: Package maintenance
- Updated dependencies [4bbb7fa]
  - @gemeente-denhaag/button-group@0.1.1
  - @gemeente-denhaag/button@1.1.1
  - @gemeente-denhaag/card@1.1.2
  - @gemeente-denhaag/link@1.1.1

## 0.1.9

### Patch Changes

- @gemeente-denhaag/card@1.1.1

## 0.1.8

### Patch Changes

- Updated dependencies [29c7807]
  - @gemeente-denhaag/button@1.1.0
  - @gemeente-denhaag/card@1.1.0
  - @gemeente-denhaag/link@1.1.0

## 0.1.7

### Patch Changes

- Updated dependencies [f0bbe8f]
  - @gemeente-denhaag/button@1.0.3
  - @gemeente-denhaag/card@1.0.3
  - @gemeente-denhaag/link@1.0.3

## 0.1.6

### Patch Changes

- Updated dependencies [216a26f]
  - @gemeente-denhaag/button@1.0.2
  - @gemeente-denhaag/card@1.0.2
  - @gemeente-denhaag/link@1.0.2

## 0.1.5

### Patch Changes

- Updated dependencies [1489449]
  - @gemeente-denhaag/button@1.0.1
  - @gemeente-denhaag/card@1.0.1
  - @gemeente-denhaag/link@1.0.1

## 0.1.4

### Patch Changes

- Updated dependencies [ceb7b03]
  - @gemeente-denhaag/button@1.0.0
  - @gemeente-denhaag/card@1.0.0
  - @gemeente-denhaag/link@1.0.0

## 0.1.3

### Patch Changes

- @gemeente-denhaag/card@0.2.5

## 0.1.2

### Patch Changes

- @gemeente-denhaag/button@0.2.3
- @gemeente-denhaag/card@0.2.4
- @gemeente-denhaag/link@0.2.3

## 0.1.1

### Patch Changes

- @gemeente-denhaag/card@0.2.3
