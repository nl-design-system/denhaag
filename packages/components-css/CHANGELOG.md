# @gemeente-denhaag/components-css

## 5.0.1

### Patch Changes

- 5920387: `TextInput` is nu 48px hoog in plaats van 53px, zodat hij even hoog is als `Button`.
  
  De tokens van `TextInput` verwijzen nu naar de common tokens van `basis.form-control`. Daardoor is de tekst altijd grey 700 (was grey 600, en zwart bij focus) en is de rand bij een foutmelding 1px in plaats van 2px.
  
  `Select` is nu ook 48px hoog (was 49,5px) en gebruikt dezelfde common tokens. De tekst is grey 700 (was grey 600, en zwart bij focus). De rand is 1px in plaats van 2px bij hover, focus en een foutmelding, met grey 600 bij hover en grey 500 bij focus. De focus-outline staat nu op elke `:focus`, niet alleen op `:focus-visible`.
  
  `Textarea` gebruikt nu ook deze common tokens. De padding boven en onder is 8px (was 12px) en de minimale hoogte 48px (was 44px). De tekst is grey 700 (was grey 600, en zwart bij focus), de rand is grey 500 bij focus (was zwart) en 1px bij een foutmelding (was 2px).
  
  De button van Open Formulieren sluit nu aan op de NL Design System `Button`. De `danger` variant is bij focus geel met zwarte tekst (was zwart op donkerrood) en wordt donkerder bij indrukken. De subtiele `danger` variant is nu rood (was groen). De cursor is een handje in plaats van een pijltje. Na een klik met de muis blijft de button niet meer geel; de focus-stijl verschijnt alleen nog bij `:focus-visible`.

## 5.0.0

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

## 4.1.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance

## 4.1.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

## 4.0.0

### Major Changes

- 653501b: Removed link-group and highlightedlinks, since they are replaced with the link-list

## 3.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

## 2.1.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

## 2.0.1

### Patch Changes

- 24231ad: Renamed SideNavigation and opt for reuse

## 2.0.0

### Major Changes

- cb9b954: Used the new candidate components from NLDS:
  - Link
  - Heading
  - Paragraph
  - Data badge
  - Number badge

## 1.1.0

### Minor Changes

- 3b694d1: Added PageIndex component

## 1.0.0

### Major Changes

- fbac8ba: Upgrade packages to latest
