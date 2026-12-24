# @gemeente-denhaag/design-tokens

## 2.0.1

### Patch Changes

- 5920387: `TextInput` is nu 48px hoog in plaats van 53px, zodat hij even hoog is als `Button`.
  
  De tokens van `TextInput` verwijzen nu naar de common tokens van `basis.form-control`. Daardoor is de tekst altijd grey 700 (was grey 600, en zwart bij focus) en is de rand bij een foutmelding 1px in plaats van 2px.
  
  `Select` is nu ook 48px hoog (was 49,5px) en gebruikt dezelfde common tokens. De tekst is grey 700 (was grey 600, en zwart bij focus). De rand is 1px in plaats van 2px bij hover, focus en een foutmelding, met grey 600 bij hover en grey 500 bij focus. De focus-outline staat nu op elke `:focus`, niet alleen op `:focus-visible`.
  
  `Textarea` gebruikt nu ook deze common tokens. De padding boven en onder is 8px (was 12px) en de minimale hoogte 48px (was 44px). De tekst is grey 700 (was grey 600, en zwart bij focus), de rand is grey 500 bij focus (was zwart) en 1px bij een foutmelding (was 2px).
  
  De button van Open Formulieren sluit nu aan op de NL Design System `Button`. De `danger` variant is bij focus geel met zwarte tekst (was zwart op donkerrood) en wordt donkerder bij indrukken. De subtiele `danger` variant is nu rood (was groen). De cursor is een handje in plaats van een pijltje. Na een klik met de muis blijft de button niet meer geel; de focus-stijl verschijnt alleen nog bij `:focus-visible`.

## 2.0.0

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

## 1.6.2

### Patch Changes

- 8f6f7fd: Fix: side navigation wrap text

## 1.6.1

### Patch Changes

- adb0dd4: Add common tokens for color
- a8d018a: Removed unused tokens

## 1.6.0

### Minor Changes

- 2076b4f: Update color tokens

## 1.5.0

### Minor Changes

- 12c575c: Refactor mobile view: Header, Breadcrumb, Menu

### Patch Changes

- 068c53d: Internal tsconfig changes

## 1.4.3

### Patch Changes

- 5b7fe62: Fix some icons

## 1.4.2

### Patch Changes

- 38aa5c8: Update tokens

## 1.4.1

### Patch Changes

- 9ce6607: Update common tokens to new format

## 1.4.0

### Minor Changes

- 2a4984d: Add optional `indicator` prop to `Tabs` component to support rendering a number badge alongside the tab label.
- a05cf80: Add optional `indicator` prop to ActionSingle to display a leading status icon (e.g. for completed tasks), with corresponding layout, design tokens, and Storybook stories.

### Patch Changes

- 80d20a5: Ensure package is published with provenance

## 1.3.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

## 1.2.1

### Patch Changes

- 56e8a14: Change token names
- 16a41e6: Change tokens

## 1.2.0

### Minor Changes

- bf18fb2: Add border-radius token to File and Action (Task Navigation)

## 1.1.0

### Minor Changes

- ab6b60d: merged all custom openforms css with mdh css

## 1.0.4

### Patch Changes

- 7267b24: Added FileUpload component

## 1.0.3

### Patch Changes

- 1ed7367: Add new SkipLink component

## 1.0.2

### Patch Changes

- b55e74b: forgot to add changeset to release new version

## 1.0.1

### Patch Changes

- fe721cc: Create new primitive size tokens
- a9c94c2: Refactor the primitive tokens

## 1.0.0

### Major Changes

- 946c3df: Merge tokens to one single package
