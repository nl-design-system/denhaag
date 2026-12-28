<!-- @license CC0-1.0 -->

# Card-as-link

[![npm version](https://img.shields.io/npm/v/@gemeente-denhaag/)](https://www.npmjs.com/package/@gemeente-denhaag/)

Card-as-link is used as a navigation link to other (detail) pages.

## When to use

In list views that usually show a list of items to be clicked on, pointing to their respective content. Such as: Cases, Plans, Products, Tasks, Topics, Toptasks, Messages.

But Card-as-link can also be used for a Login Card, and other card-like structures not inside a list.

## Alternatives and related components

If the cards do not have any link or have more than 1 link, use the 'Card' wrapper.

(At time of writing we have the 'News Card' for the latter pattern).

## Anatomy

The Card-as-link consists of four slots:

1. Pre-header (optional) - a decoration (`case`, `plan`) or content you pass in with the `preHeader` prop, such as an `<img>`, an icon (`CheckedIcon` in `task`) or a status component such as `Alert`/`DataBadge`.
2. Header - contains the optional pre-heading (`preHeading`) and the Heading/Label (`title`).
3. Body (optional) - contains a description paragraph (`description`), a `DescriptionList` (`descriptionList`) or other content (`body`).
4. Footer - always present, because `href` is required. It has two fixed zones, the metadata and the link icon, so the alignment stays correct when one of them is empty.

## Appearances

The `appearance` prop has five values:

- `default` - no decoration, plain document background. The Pre-header is free content (for example an image).
- `case` - looks like a folder: colored background with a paper-fold decoration. Has a minimum height of 240px (15rem), blue text colors for the heading, pre-heading, description and metadata (black on focus), and no extra space between the heading and the description.
- `plan` - looks like a clipboard: colored background, border around the card and a "clipboard clip" decoration.
- `product` - looks like `default`, no decoration, but with a thick top border and its own border-radius.
- `task` - compact version for long lists of cards. It has the look of the former Action component: a 1px bottom border, no border-radius, plain document background and the meta on the right. The Pre-header (for example a `CheckedIcon`) sits in front of the Header. The layout switches with a container query (not a media query), so the card responds to the width of the list it is in. Cards with this appearance are meant to be placed below each other (for example in a `<ul>`), not next to each other.

A "case-extended" card (status above the Heading and a `DescriptionList` in the Body) is not a separate appearance. It is a `default` card composed with the `preHeader` and `descriptionList` props.

The cards do not switch to another appearance on small screens. Which appearance is used, and when (for example `task` once a page shows more than a certain number of cards), is up to the project that uses the component.

## (Interactive) states

The Card-as-link contains the states default, hover, active and focus/focus-visible.

`archived` is a boolean prop, not an interaction state and not a separate appearance. Archived cards still need to be clickable (so users can see data from the past, like completed Plans or archived Cases). Only `case` and `plan` have archived styling.

The whole card is one large clickable area. The 'real link' is in the footer and is stretched over the card with CSS. Because the card is only clickable through this link, `href` is required: a card without a link would look clickable but do nothing. Screen readers read the title as the name of the link (via `aria-labelledby`), or the `linkText` when that is set.

### Showing states in Storybook

The component spreads extra HTML attributes (such as `className`) on its root element. To show a state without real interaction, add one of the modifier classes: `denhaag-card-as-link--hover`, `denhaag-card-as-link--active` or `denhaag-card-as-link--focus`. They mirror the `:hover`, `:active` and `:focus-within` styles. Do not use them in production code.

## Design properties

All tokens follow the pattern `--denhaag-card-as-link-<part>-<property>` and per appearance `--denhaag-card-as-link-<appearance>-<part>-<property>`. The component tokens only reference `basis.*` and `common.*` tokens.

- **Typography:** Heading and Label each have their own typography. Description has its own font-size and line-height and inherits the card's color and font-family.
- **Active:** has tokens, but the Den Haag style version uses the same end-values as hover.
- **Hover:** no text-decoration on the Heading or Label in this Den Haag version.
- **Focus:** draws one dotted outline around the whole card (not around the inner link), in the ocher-toned `basis.focus.outline-color`. The colors are shared by all appearances. The link icon and, in `task`, the checked icon turn black. `case` and `plan` also have a focus color for their decoration.
- **Link icon:** blue in all states, except on focus (black). Archived cards use the black document color.

### Structure

_Card_
- _Pre-header_ (optional)
  - decoration (Case: paper-fold, Plan: clipboard-clip)
  - `preHeader` content (image, icon, status component)
- _Header_
  - hgroup (only when preHeading + real Heading are both present)
    - pre-heading
    - heading
  - heading (when no preHeading)
  - label (when no headingLevel)
- _Body_ (optional)
  - description
  - description-list
- _Footer_
  - metadata (can also be a date)
  - link icon

## Accessibility

Semantic Headings may only be used if there is actual content in the Card. If there is no content, use the `labelVisualLevel` prop instead of `headingLevel`. This renders a paragraph (label) that is visually styled like a Heading, so screen readers do not get an empty heading hierarchy.

The HTML order must always be meaningful. The Pre-header content (decoration, image, status) comes after the Header in the DOM, so a screen reader hears the card's subject first. CSS `order` only restores the visual position above the Heading and never changes what a screen reader announces.

The icon-only footer link takes its accessible name from the visible title (`aria-labelledby` points to the Heading or Label), so `title` can contain markup, such as a `<span lang="fr">`.

The Header and Footer of the card are `div` elements, not `<header>` and `<footer>`. Outside an `<article>` or `<section>` those elements become page landmarks (banner and contentinfo), and a card in a list would add many landmarks.

### Navigation

Users generally expect cards to navigate as links.

### Keyboard support

Card-as-link uses the browser's default settings for keyboard interactions.

- Give cards keyboard focus with the tab key (or shift + tab when tabbing backwards)
- Activate cards with the enter / return key or the space key

## Content guidelines

Users should be able to anticipate what will happen when they click a card.

## Best practices

### Do's

### Showing many items: switching Case to Task

For a long list of cases, a row of Task cards is easier to scan than a grid of Case cards.
The component does not switch by itself. The portal decides this with the `appearance` prop.

```tsx
const MAX_CASE_CARDS = 6;

const appearance = cases.length > MAX_CASE_CARDS ? 'task' : 'case';

<ul>
  {cases.map((c) => (
    <li key={c.id}>
      <CardAsLink
        appearance={appearance}
        title={c.title}
        headingLevel={3}
        metadata={c.date}
        href={c.href}
      />
    </li>
  ))}
</ul>
```

- `case` and `task` use the same props (`title`, `metadata`, `href`), so switching needs no different data.
- `preHeader` (for example a `CheckedIcon`) is meant for `task`. In `case` the decoration already fills the Pre-header.
- Task cards belong below each other in a list, not next to each other.
- The threshold (6 here) is a choice of the portal and not part of the component.

### Don'ts

Card-as-link must not:

- ...

## References

https://github.com/orgs/nl-design-system/discussions/422 <br/>
https://nldesignsystem.nl/card-as-link/
