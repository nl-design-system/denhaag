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

The Card-as-link consists of:

1. Pre-header (optional) - slot for a Decoration (`case`, `plan`), an `<img>` (`default`) or a status component such as `Alert`/`DataBadge` (`case-extended`).
2. Header - contains the optional pre-heading and the Heading/Label.
3. Body (optional) - contains a description paragraph (`subTitle`) or a `DescriptionList` (`case-extended`).
4. Footer (optional, shown when there is `metadata` and/or an `href`) - has two fixed zones: `__meta` (left) and `__link-icon` (right), so the alignment stays correct when one of them is empty.

## Variants

- `default` - no decoration, plain document background. Can show an image in the Pre-header (`preHeaderImage`).
- `case` - looks like a folder: colored background with a paper-fold decoration.
- `case-extended` - looks like `default`, but always shows a status in the Pre-header and a `DescriptionList` in the Body. The footer link is plain text (`linkText`), with no arrow icon.
- `plan` - looks like a clipboard: colored background, border around the card and a "clipboard clip" decoration.
- `product` - looks like `default`, no decoration, but with a thick top border and its own border-radius.
- `task` - compact version for long listviews of cards: no background, no decoration, stacked layout. Cards with this variant are meant to be placed below each other (for example in a `<ul>`), not next to each other.

The cards do not switch to another variant on small screens. Which variant is used, and when (for example `task` once a page shows more than a certain number of cards), is up to the project that uses the component.

## (Interactive) states

The Card-as-link contains the states default, hover, active and focus/focus-visible.

`archived` is not an interaction state but a visual variant, since archived cards still need to be clickable (so users can see data from the past, like completed Plans or archived Cases). It is nested per variant (`case.archived.*`, `plan.archived.*`), not a standalone variant.

The whole card is one large clickable area. The 'real link' is in the footer and is stretched over the card with CSS (see `_action.scss`). Screen readers read the text from the `aria-label`.

## Design properties

All tokens follow the pattern `--denhaag-card-as-link-<part>-<property>` and per variant `--denhaag-card-as-link-<variant>-<part>-<property>`.

Heading and Label each have their own typography (color, font-family, weight, hover text-decoration). Description inherits the card's base color and font.

**Active** has tokens, but this Den Haag version uses the same end-values as hover.

**Focus** uses one shared, ocher-toned set of colors for all variants. There is no per-variant focus color yet. Plan's decoration clip also does not change on focus (there is no `plan.focus.decoration.clip.color` token yet).

**Hover** `heading.hover.text-decoration` and `label.hover.text-decoration` only have `underline` as a fallback.

### Structure

_Card_
- Wrapper
  - _Pre-header_ (optional)
    - decoration (Case: paper-fold, Plan: clipboard-clip)
    - image (Default)
    - slot for status content, e.g. data-badge/alert (Case-extended)
  - _Header_
    - hgroup (only when preHeading + real Heading are both present)
      - pre-heading
      - heading
    - heading (when no preHeading)
    - label (when no headingLevel)
  - _Body_ (optional)
    - description
    - description-list (Case-extended)
  - _Footer_ (optional)
    - __meta (metadata, can also be a date)
    - __link-icon

## Accessibility

Semantic Headings may only be used if there is actual content in the Card. If there is no content, use the `labelVisualLevel` prop instead of `headingLevel`. This renders a paragraph (label) that is visually styled like a Heading, so screen readers do not get an empty heading hierarchy.

The HTML order must always be meaningful. The Pre-header content (decoration, image, status) comes after the Header in the DOM, so a screen reader hears the card's subject first. CSS `order` only restores the visual position above the Heading and never changes what a screen reader announces.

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

### Veel zaken tonen: Case omzetten naar Task

Bij een lange lijst zaken is een rij Task-kaarten overzichtelijker dan een raster van Case-kaarten.
De component schakelt hier niet zelf tussen. Het portaal kan dit bepalen met de prop `appearance`.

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

- `case` en `task` gebruiken dezelfde props (`title`, `metadata`, `href`), dus omschakelen vraagt geen andere data.
- `preHeader` (bijvoorbeeld een `CheckedIcon`) wordt alleen door `task` getoond. Bij `case` zit de decoration al in de Pre-header.
- Task-kaarten horen onder elkaar in een lijst, niet naast elkaar.
- De drempel (hier 6) is een keuze van het portaal en geen onderdeel van de component.

### Don'ts

Card-as-link must not:

- ...

## References

https://github.com/orgs/nl-design-system/discussions/422 <br/>
https://nldesignsystem.nl/card-as-link/
