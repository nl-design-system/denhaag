---
"@gemeente-denhaag/components-css": patch
"@gemeente-denhaag/design-tokens": patch
"@gemeente-denhaag/open-forms": patch
"@gemeente-denhaag/select": patch
"@gemeente-denhaag/text-input": patch
---

`TextInput` is nu 48px hoog in plaats van 53px, zodat hij even hoog is als `Button`.

De tokens van `TextInput` verwijzen nu naar de common tokens van `basis.form-control`. Daardoor is de tekst altijd grey 700 (was grey 600, en zwart bij focus) en is de rand bij een foutmelding 1px in plaats van 2px.

`Select` is nu ook 48px hoog (was 49,5px) en gebruikt dezelfde common tokens. De tekst is grey 700 (was grey 600, en zwart bij focus). De rand is 1px in plaats van 2px bij hover, focus en een foutmelding, met grey 600 bij hover en grey 500 bij focus. De focus-outline staat nu op elke `:focus`, niet alleen op `:focus-visible`.

`Textarea` gebruikt nu ook deze common tokens. De padding boven en onder is 8px (was 12px) en de minimale hoogte 48px (was 44px). De tekst is grey 700 (was grey 600, en zwart bij focus), de rand is grey 500 bij focus (was zwart) en 1px bij een foutmelding (was 2px).

De button van Open Formulieren sluit nu aan op de NL Design System `Button`. De `danger` variant is bij focus geel met zwarte tekst (was zwart op donkerrood) en wordt donkerder bij indrukken. De subtiele `danger` variant is nu rood (was groen). De cursor is een handje in plaats van een pijltje. Na een klik met de muis blijft de button niet meer geel; de focus-stijl verschijnt alleen nog bij `:focus-visible`.
