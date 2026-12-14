---
"@gemeente-denhaag/button": patch
"@gemeente-denhaag/data-badge": patch
"@gemeente-denhaag/heading": patch
"@gemeente-denhaag/link": patch
"@gemeente-denhaag/number-badge": patch
"@gemeente-denhaag/paragraph": patch
"@gemeente-denhaag/skip-link": patch
---

De `@nl-design-system-candidate/*-react` packages zijn nu een `dependency` in plaats van een `devDependency`. Projecten die deze componenten gebruiken krijgen daardoor weer de juiste types. Voorheen gaf `Button` de fout `has no exported member 'Button'`, en bij de andere componenten werden de types stilletjes `any`.

`Link` heeft ook `@gemeente-denhaag/icons` nu als `dependency`, omdat de types van `Link` `SvgIconProps` daaruit gebruiken.

`Heading`, `NumberBadge`, `Paragraph` en `SkipLink` exporteren nu alles uit de candidate-package met `export *`, net als `Button`.
