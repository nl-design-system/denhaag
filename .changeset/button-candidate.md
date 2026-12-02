---
"@gemeente-denhaag/button": major
"@gemeente-denhaag/alert": patch
"@gemeente-denhaag/file-upload": patch
"@gemeente-denhaag/header": patch
"@gemeente-denhaag/menu": patch
"@gemeente-denhaag/modal": patch
"@gemeente-denhaag/anchor-navigation": patch
"@gemeente-denhaag/card-authentication": patch
"@gemeente-denhaag/cta-image-content": patch
"@gemeente-denhaag/hero": patch
"@gemeente-denhaag/rich-text": patch
"@gemeente-denhaag/components-css": major
"@gemeente-denhaag/design-tokens": major
---

Button is nu gebaseerd op `@nl-design-system-candidate/button-react` en `@nl-design-system-candidate/button-css`.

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
