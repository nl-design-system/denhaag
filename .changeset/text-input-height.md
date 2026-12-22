---
"@gemeente-denhaag/components-css": patch
"@gemeente-denhaag/design-tokens": patch
"@gemeente-denhaag/open-forms": patch
"@gemeente-denhaag/text-input": patch
---

`TextInput` is nu 48px hoog in plaats van 53px, zodat hij even hoog is als `Button`.

De tokens van `TextInput` verwijzen nu naar de common tokens van `basis.form-control`. Daardoor is de tekst altijd grey 700 (was grey 600, en zwart bij focus) en is de rand bij een foutmelding 1px in plaats van 2px.
