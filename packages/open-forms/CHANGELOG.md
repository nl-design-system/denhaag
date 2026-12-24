# @gemeente-denhaag/open-forms

## 2.6.5

### Patch Changes

- 4c2f2cf: Styling voor refesh button in het open-forms signature component
- 5920387: `TextInput` is nu 48px hoog in plaats van 53px, zodat hij even hoog is als `Button`.
  
  De tokens van `TextInput` verwijzen nu naar de common tokens van `basis.form-control`. Daardoor is de tekst altijd grey 700 (was grey 600, en zwart bij focus) en is de rand bij een foutmelding 1px in plaats van 2px.
  
  `Select` is nu ook 48px hoog (was 49,5px) en gebruikt dezelfde common tokens. De tekst is grey 700 (was grey 600, en zwart bij focus). De rand is 1px in plaats van 2px bij hover, focus en een foutmelding, met grey 600 bij hover en grey 500 bij focus. De focus-outline staat nu op elke `:focus`, niet alleen op `:focus-visible`.
  
  `Textarea` gebruikt nu ook deze common tokens. De padding boven en onder is 8px (was 12px) en de minimale hoogte 48px (was 44px). De tekst is grey 700 (was grey 600, en zwart bij focus), de rand is grey 500 bij focus (was zwart) en 1px bij een foutmelding (was 2px).
  
  De button van Open Formulieren sluit nu aan op de NL Design System `Button`. De `danger` variant is bij focus geel met zwarte tekst (was zwart op donkerrood) en wordt donkerder bij indrukken. De subtiele `danger` variant is nu rood (was groen). De cursor is een handje in plaats van een pijltje. Na een klik met de muis blijft de button niet meer geel; de focus-stijl verschijnt alleen nog bij `:focus-visible`.
- Updated dependencies [5920387]
  - @gemeente-denhaag/design-tokens@2.0.1

## 2.6.4

### Patch Changes

- Updated dependencies [a931e64]
  - @gemeente-denhaag/design-tokens@2.0.0

## 2.6.3

### Patch Changes

- Updated dependencies [8f6f7fd]
  - @gemeente-denhaag/design-tokens@1.6.2

## 2.6.2

### Patch Changes

- Updated dependencies [adb0dd4]
- Updated dependencies [a8d018a]
  - @gemeente-denhaag/design-tokens@1.6.1

## 2.6.1

### Patch Changes

- a3eabd8: Update dependencies

## 2.6.0

### Minor Changes

- 2076b4f: Update color tokens

### Patch Changes

- Updated dependencies [2076b4f]
  - @gemeente-denhaag/design-tokens@1.6.0

## 2.5.5

### Patch Changes

- Updated dependencies [12c575c]
- Updated dependencies [068c53d]
  - @gemeente-denhaag/design-tokens@1.5.0

## 2.5.4

### Patch Changes

- Updated dependencies [5b7fe62]
  - @gemeente-denhaag/design-tokens@1.4.3

## 2.5.3

### Patch Changes

- Updated dependencies [38aa5c8]
  - @gemeente-denhaag/design-tokens@1.4.2

## 2.5.2

### Patch Changes

- Updated dependencies [9ce6607]
  - @gemeente-denhaag/design-tokens@1.4.1

## 2.5.1

### Patch Changes

- 80d20a5: Ensure package is published with provenance
- Updated dependencies [2a4984d]
- Updated dependencies [80d20a5]
- Updated dependencies [a05cf80]
  - @gemeente-denhaag/design-tokens@1.4.0
  - @gemeente-denhaag/fonts@1.1.1

## 2.5.0

### Minor Changes

- 2d64bbd: Dependency updates, solved all vulnerabilities in dependencies, optimised build

### Patch Changes

- 859891a: Trigger build
- Updated dependencies [2d64bbd]
  - @gemeente-denhaag/design-tokens@1.3.0
  - @gemeente-denhaag/fonts@1.1.0

## 2.4.2

### Patch Changes

- Updated dependencies [56e8a14]
- Updated dependencies [16a41e6]
  - @gemeente-denhaag/design-tokens@1.2.1

## 2.4.1

### Patch Changes

- Updated dependencies [bf18fb2]
  - @gemeente-denhaag/design-tokens@1.2.0

## 2.4.0

### Minor Changes

- 525b965: Use the gemeente-denhaag packages instead of the utrecht packages for form components

## 2.3.0

### Minor Changes

- ab6b60d: merged all custom openforms css with mdh css

### Patch Changes

- Updated dependencies [ab6b60d]
  - @gemeente-denhaag/design-tokens@1.1.0

## 2.2.0

### Minor Changes

- 13b2cf1: Updated dependencies

## 2.1.4

### Patch Changes

- Updated dependencies [7267b24]
  - @gemeente-denhaag/design-tokens@1.0.4

## 2.1.3

### Patch Changes

- Updated dependencies [1ed7367]
  - @gemeente-denhaag/design-tokens@1.0.3

## 2.1.2

### Patch Changes

- 14c4efa: Updated pnpm configuration

## 2.1.1

### Patch Changes

- Updated dependencies [b55e74b]
  - @gemeente-denhaag/design-tokens@1.0.2

## 2.1.0

### Minor Changes

- 1a0b8c0: Include fonts in open-forms package

## 2.0.4

### Patch Changes

- Updated dependencies [fe721cc]
- Updated dependencies [a9c94c2]
  - @gemeente-denhaag/design-tokens@1.0.1

## 2.0.3

### Patch Changes

- 946c3df: Merge tokens to one single package
- Updated dependencies [946c3df]
  - @gemeente-denhaag/design-tokens@1.0.0

## 2.0.2

### Patch Changes

- Updated dependencies [653501b]
  - @gemeente-denhaag/design-tokens-components@5.1.0

## 2.0.1

### Patch Changes

- Updated dependencies [56928d4]
  - @gemeente-denhaag/design-tokens-components@5.0.1

## 2.0.0

### Major Changes

- 73b2123: Updated all dependencies, upgraded Storybook, removed mixed named and default exports, removed deprecated dependencies

### Patch Changes

- Updated dependencies [73b2123]
  - @gemeente-denhaag/design-tokens-components@5.0.0

## 1.1.0

### Minor Changes

- 154dfe5: Build changes: made bundle sizes smaller

### Patch Changes

- Updated dependencies [154dfe5]
  - @gemeente-denhaag/design-tokens-components@4.1.0

## 1.0.8

### Patch Changes

- Updated dependencies [24231ad]
  - @gemeente-denhaag/design-tokens-components@4.0.1

## 1.0.7

### Patch Changes

- Updated dependencies [cb9b954]
  - @gemeente-denhaag/design-tokens-components@4.0.0

## 1.0.6

### Patch Changes

- Updated dependencies [3b694d1]
  - @gemeente-denhaag/design-tokens-components@3.1.0

## 1.0.5

### Patch Changes

- Updated dependencies [aed39ad]
  - @gemeente-denhaag/design-tokens-components@3.0.1

## 1.0.4

### Patch Changes

- Updated dependencies [f3721da]
  - @gemeente-denhaag/design-tokens-components@3.0.0

## 1.0.3

### Patch Changes

- Updated dependencies [13b0618]
  - @gemeente-denhaag/design-tokens-components@2.2.0

## 1.0.2

### Patch Changes

- Updated dependencies [88e0970]
  - @gemeente-denhaag/design-tokens-components@2.1.1

## 1.0.1

### Patch Changes

- Updated dependencies [c55d464]
  - @gemeente-denhaag/design-tokens-components@2.1.0

## 1.0.0

### Major Changes

- fbac8ba: Upgrade packages to latest

### Patch Changes

- Updated dependencies [fbac8ba]
  - @gemeente-denhaag/design-tokens-components@2.0.0

## 0.1.5

### Patch Changes

- Updated dependencies [73010fc]
  - @gemeente-denhaag/design-tokens-components@1.0.2

## 0.1.4

### Patch Changes

- Updated dependencies [9af51d1]
  - @gemeente-denhaag/design-tokens-components@1.0.1

## 0.1.3

### Patch Changes

- Updated dependencies [ceb7b03]
  - @gemeente-denhaag/design-tokens-components@1.0.0

## 0.1.2

### Patch Changes

- Updated dependencies [44c70e2]
  - @gemeente-denhaag/design-tokens-components@0.2.4

## 0.1.1

### Patch Changes

- Updated dependencies [cc7de59]
  - @gemeente-denhaag/design-tokens-components@0.2.3
