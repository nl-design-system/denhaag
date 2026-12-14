---
"@gemeente-denhaag/button": patch
---

`@nl-design-system-candidate/button-react` is nu een `dependency` in plaats van een `devDependency`. Daardoor kunnen projecten die `@gemeente-denhaag/button` gebruiken de types van `Button` weer vinden (de fout was `has no exported member 'Button'`).
