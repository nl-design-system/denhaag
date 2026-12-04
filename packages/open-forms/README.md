# Open Forms theme

Storybook imports the compiled theme from `dist/index.css`. Run `pnpm run storybook`
from the repository root to start Storybook and the component watchers. The
`watch:components` script rebuilds this package when its SCSS changes, so Storybook
can reload the updated CSS.

The Open Forms Header example reuses the Den Haag Header. Its wrapper applies the
Open Forms background token and keeps the header in normal document flow.
