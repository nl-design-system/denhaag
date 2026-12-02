# @gemeente-denhaag/rich-text

## 5.1.3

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

## 5.1.2

### Patch Changes

- 068c53d: Internal tsconfig changes

## 5.1.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance

## 5.1.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

## 5.0.0

### Major Changes

- 97ba8b5: Upgrade RichText component. It no longer use the old Typograhy package. Removed package

## 4.0.1

### Patch Changes

- 56928d4: Removed the global heading/paragraph styling

## 4.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

## 3.1.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

## 3.0.0

### Major Changes

- fbac8ba: Upgrade packages to latest

## 2.1.1

### Patch Changes

- 4bbb7fa: Package maintenance

## 2.1.0

### Minor Changes

- 29c7807: Revert support for React 19 due to issues

## 2.0.3

### Patch Changes

- f0bbe8f: Peer dependency change react-dom

## 2.0.2

### Patch Changes

- 216a26f: Fix issues with using the React components in an application with React 18

## 2.0.1

### Patch Changes

- 1489449: Changed peerdependency from React 19 to React 18 or 19

## 2.0.0

### Major Changes

- ceb7b03: Upgrade packages. Including React 19

## 1.0.1

### Patch Changes

- 44c70e2: Add rich text design tokens

## 1.0.0

### Major Changes

- cfbee04: New rich text component
