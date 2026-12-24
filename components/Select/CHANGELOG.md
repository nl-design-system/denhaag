# @gemeente-denhaag/select

## 3.2.4

### Patch Changes

- 5920387: `TextInput` is nu 48px hoog in plaats van 53px, zodat hij even hoog is als `Button`.
  
  De tokens van `TextInput` verwijzen nu naar de common tokens van `basis.form-control`. Daardoor is de tekst altijd grey 700 (was grey 600, en zwart bij focus) en is de rand bij een foutmelding 1px in plaats van 2px.
  
  `Select` is nu ook 48px hoog (was 49,5px) en gebruikt dezelfde common tokens. De tekst is grey 700 (was grey 600, en zwart bij focus). De rand is 1px in plaats van 2px bij hover, focus en een foutmelding, met grey 600 bij hover en grey 500 bij focus. De focus-outline staat nu op elke `:focus`, niet alleen op `:focus-visible`.
  
  `Textarea` gebruikt nu ook deze common tokens. De padding boven en onder is 8px (was 12px) en de minimale hoogte 48px (was 44px). De tekst is grey 700 (was grey 600, en zwart bij focus), de rand is grey 500 bij focus (was zwart) en 1px bij een foutmelding (was 2px).
  
  De button van Open Formulieren sluit nu aan op de NL Design System `Button`. De `danger` variant is bij focus geel met zwarte tekst (was zwart op donkerrood) en wordt donkerder bij indrukken. De subtiele `danger` variant is nu rood (was groen). De cursor is een handje in plaats van een pijltje. Na een klik met de muis blijft de button niet meer geel; de focus-stijl verschijnt alleen nog bij `:focus-visible`.

## 3.2.3

### Patch Changes

- a3eabd8: Update dependencies

## 3.2.2

### Patch Changes

- 068c53d: Internal tsconfig changes

## 3.2.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance

## 3.2.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

## 3.1.0

### Minor Changes

- 13b2cf1: Updated dependencies

## 3.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

## 2.1.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

## 2.0.1

### Patch Changes

- 75fc8c1: Added Ref to Select

## 2.0.0

### Major Changes

- fbac8ba: Upgrade packages to latest

## 1.1.1

### Patch Changes

- 4bbb7fa: Package maintenance

## 1.1.0

### Minor Changes

- 29c7807: Revert support for React 19 due to issues

## 1.0.3

### Patch Changes

- f0bbe8f: Peer dependency change react-dom

## 1.0.2

### Patch Changes

- 216a26f: Fix issues with using the React components in an application with React 18

## 1.0.1

### Patch Changes

- 1489449: added support for multiple select
- 1489449: Changed peerdependency from React 19 to React 18 or 19

## 1.0.0

### Major Changes

- ceb7b03: Upgrade packages. Including React 19
