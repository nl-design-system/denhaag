# @gemeente-denhaag/menu

## 4.4.3

### Patch Changes

- Updated dependencies [6fc89a4]
  - @gemeente-denhaag/button@4.0.1
  - @gemeente-denhaag/number-badge@2.2.4
  - @gemeente-denhaag/language-switcher@3.2.5

## 4.4.2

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
- Updated dependencies [a931e64]
  - @gemeente-denhaag/button@4.0.0

## 4.4.1

### Patch Changes

- a3eabd8: Update dependencies
- Updated dependencies [a3eabd8]
  - @gemeente-denhaag/number-badge@2.2.3
  - @gemeente-denhaag/language-switcher@3.2.4

## 4.4.0

### Minor Changes

- 2076b4f: Update color tokens

### Patch Changes

- Updated dependencies [2076b4f]
  - @gemeente-denhaag/button@3.2.0

## 4.3.1

### Patch Changes

- c8369c2: Small fixes

## 4.3.0

### Minor Changes

- 12c575c: Refactor mobile view: Header, Breadcrumb, Menu

### Patch Changes

- 068c53d: Internal tsconfig changes
- Updated dependencies [12c575c]
- Updated dependencies [068c53d]
  - @gemeente-denhaag/icons@4.3.0
  - @gemeente-denhaag/button@3.1.3
  - @gemeente-denhaag/language-switcher@3.2.3
  - @gemeente-denhaag/number-badge@2.2.2
  - @gemeente-denhaag/sheet@4.1.3

## 4.2.3

### Patch Changes

- Updated dependencies [1c01ca2]
- Updated dependencies [5b7fe62]
  - @gemeente-denhaag/icons@4.2.2
  - @gemeente-denhaag/button@3.1.2
  - @gemeente-denhaag/language-switcher@3.2.2
  - @gemeente-denhaag/sheet@4.1.2

## 4.2.2

### Patch Changes

- 38aa5c8: Update tokens

## 4.2.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance
- Updated dependencies [80d20a5]
  - @gemeente-denhaag/language-switcher@3.2.1
  - @gemeente-denhaag/number-badge@2.2.1
  - @gemeente-denhaag/button@3.1.1
  - @gemeente-denhaag/icons@4.2.1
  - @gemeente-denhaag/sheet@4.1.1

## 4.2.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

### Patch Changes

- Updated dependencies [2d64bbd]
  - @gemeente-denhaag/number-badge@2.2.0
  - @gemeente-denhaag/icons@4.2.0
  - @gemeente-denhaag/button@3.1.0
  - @gemeente-denhaag/language-switcher@3.2.0
  - @gemeente-denhaag/sheet@4.1.0

## 4.1.3

### Patch Changes

- Updated dependencies [de81258]
  - @gemeente-denhaag/icons@4.1.0
  - @gemeente-denhaag/button@3.0.4
  - @gemeente-denhaag/language-switcher@3.1.4
  - @gemeente-denhaag/sheet@4.0.3

## 4.1.2

### Patch Changes

- @gemeente-denhaag/sheet@4.0.2

## 4.1.1

### Patch Changes

- Updated dependencies [56e8a14]
- Updated dependencies [16a41e6]
  - @gemeente-denhaag/button@3.0.3

## 4.1.0

### Minor Changes

- 13b2cf1: Updated dependencies

### Patch Changes

- Updated dependencies [13b2cf1]
  - @gemeente-denhaag/number-badge@2.1.0
  - @gemeente-denhaag/language-switcher@3.1.3

## 4.0.5

### Patch Changes

- Updated dependencies [71c6fad]
  - @gemeente-denhaag/icons@4.0.1
  - @gemeente-denhaag/button@3.0.2
  - @gemeente-denhaag/language-switcher@3.1.2
  - @gemeente-denhaag/sheet@4.0.1

## 4.0.4

### Patch Changes

- @gemeente-denhaag/language-switcher@3.1.1

## 4.0.3

### Patch Changes

- Updated dependencies [946c3df]
  - @gemeente-denhaag/button@3.0.1

## 4.0.2

### Patch Changes

- Updated dependencies [653501b]
  - @gemeente-denhaag/language-switcher@3.1.0

## 4.0.1

### Patch Changes

- Updated dependencies [ac293ff]
  - @gemeente-denhaag/language-switcher@3.0.1
  - @gemeente-denhaag/number-badge@2.0.1

## 4.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

### Patch Changes

- Updated dependencies [73b2123]
  - @gemeente-denhaag/language-switcher@3.0.0
  - @gemeente-denhaag/number-badge@2.0.0
  - @gemeente-denhaag/button@3.0.0
  - @gemeente-denhaag/icons@4.0.0
  - @gemeente-denhaag/sheet@4.0.0

## 3.1.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

### Patch Changes

- Updated dependencies [154dfe5]
  - @gemeente-denhaag/button@2.2.0
  - @gemeente-denhaag/icons@3.1.0
  - @gemeente-denhaag/language-switcher@2.2.0
  - @gemeente-denhaag/number-badge@1.1.0
  - @gemeente-denhaag/sheet@3.1.0

## 3.0.0

### Major Changes

- cb9b954: Used the new candidate components from NLDS:
  - Link
  - Heading
  - Paragraph
  - Data badge
  - Number badge

### Patch Changes

- Updated dependencies [cb9b954]
  - @gemeente-denhaag/number-badge@1.0.0
  - @gemeente-denhaag/sheet@3.0.0
  - @gemeente-denhaag/language-switcher@2.1.1

## 2.2.1

### Patch Changes

- Updated dependencies [d9476a8]
  - @gemeente-denhaag/language-switcher@2.1.0

## 2.2.0

### Minor Changes

- aacf6f8: Added option to show flat mobile menu without collapsible title

## 2.1.2

### Patch Changes

- Updated dependencies [3d9fb01]
  - @gemeente-denhaag/icons@3.0.2
  - @gemeente-denhaag/button@2.1.1
  - @gemeente-denhaag/language-switcher@2.0.2
  - @gemeente-denhaag/sheet@2.0.2

## 2.1.1

### Patch Changes

- Updated dependencies [13b0618]
  - @gemeente-denhaag/button@2.1.0
  - @gemeente-denhaag/icons@3.0.1
  - @gemeente-denhaag/language-switcher@2.0.1
  - @gemeente-denhaag/sheet@2.0.1

## 2.1.0

### Minor Changes

- 4357576: Added option to auto expand menu level 1 item

## 2.0.0

### Major Changes

- fbac8ba: Upgrade packages to latest

### Patch Changes

- Updated dependencies [fbac8ba]
  - @gemeente-denhaag/language-switcher@2.0.0
  - @gemeente-denhaag/badge-counter@2.0.0
  - @gemeente-denhaag/button@2.0.0
  - @gemeente-denhaag/icons@3.0.0
  - @gemeente-denhaag/sheet@2.0.0

## 1.1.1

### Patch Changes

- 4bbb7fa: Package maintenance
- Updated dependencies [4bbb7fa]
  - @gemeente-denhaag/language-switcher@1.1.1
  - @gemeente-denhaag/badge-counter@1.1.1
  - @gemeente-denhaag/button@1.1.1
  - @gemeente-denhaag/icons@2.1.1
  - @gemeente-denhaag/sheet@1.1.1

## 1.1.0

### Minor Changes

- 29c7807: Revert support for React 19 due to issues

### Patch Changes

- Updated dependencies [29c7807]
  - @gemeente-denhaag/language-switcher@1.1.0
  - @gemeente-denhaag/badge-counter@1.1.0
  - @gemeente-denhaag/button@1.1.0
  - @gemeente-denhaag/icons@2.1.0
  - @gemeente-denhaag/sheet@1.1.0

## 1.0.3

### Patch Changes

- f0bbe8f: Peer dependency change react-dom
- Updated dependencies [f0bbe8f]
  - @gemeente-denhaag/language-switcher@1.0.3
  - @gemeente-denhaag/badge-counter@1.0.3
  - @gemeente-denhaag/button@1.0.3
  - @gemeente-denhaag/icons@2.0.3
  - @gemeente-denhaag/sheet@1.0.3

## 1.0.2

### Patch Changes

- 216a26f: Fix issues with using the React components in an application with React 18
- Updated dependencies [216a26f]
  - @gemeente-denhaag/language-switcher@1.0.2
  - @gemeente-denhaag/badge-counter@1.0.2
  - @gemeente-denhaag/button@1.0.2
  - @gemeente-denhaag/icons@2.0.2
  - @gemeente-denhaag/sheet@1.0.2

## 1.0.1

### Patch Changes

- 1489449: Changed peerdependency from React 19 to React 18 or 19
- Updated dependencies [1489449]
  - @gemeente-denhaag/language-switcher@1.0.1
  - @gemeente-denhaag/badge-counter@1.0.1
  - @gemeente-denhaag/button@1.0.1
  - @gemeente-denhaag/icons@2.0.1
  - @gemeente-denhaag/sheet@1.0.1

## 1.0.0

### Major Changes

- ceb7b03: Upgrade packages. Including React 19

### Patch Changes

- Updated dependencies [ceb7b03]
  - @gemeente-denhaag/language-switcher@1.0.0
  - @gemeente-denhaag/badge-counter@1.0.0
  - @gemeente-denhaag/button@1.0.0
  - @gemeente-denhaag/icons@2.0.0
  - @gemeente-denhaag/sheet@1.0.0

## 0.2.3

### Patch Changes

- Updated dependencies [281fa34]
  - @gemeente-denhaag/icons@1.0.0
  - @gemeente-denhaag/button@0.2.3
  - @gemeente-denhaag/language-switcher@0.2.3
  - @gemeente-denhaag/sheet@0.1.0-alpha.218
