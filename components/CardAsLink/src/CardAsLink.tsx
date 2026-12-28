import React, { AnchorHTMLAttributes, ComponentType, HTMLAttributes, ReactNode, useId } from 'react';
import clsx from 'clsx';
import { ArrowRightIcon } from '@gemeente-denhaag/icons';
import { BasicLink } from '@gemeente-denhaag/link';
import { Paragraph } from '@gemeente-denhaag/paragraph';
import { Heading } from '@gemeente-denhaag/heading';
import { DescriptionList, DescriptionListProps } from '@gemeente-denhaag/descriptionlist';
import Base from './CardAsLinkBase';
import Footer from './CardAsLinkFooter';
import Action from './CardAsLinkAction';
import Decoration from './CardAsLinkDecoration';
import PreHeader from './CardAsLinkPreHeader';
import Header from './CardAsLinkHeader';
import Body from './CardAsLinkBody';
import Meta from './CardAsLinkMetadata';

/** Which form the card has. Matches the "Appearance" property in the NLDS Figma file */
export type CardAsLinkAppearance = 'default' | 'case' | 'plan' | 'product' | 'task';

/** Allow real heading levels, never h1 (that belongs to the page itself) */
export type CardAsLinkHeadingLevel = 2 | 3 | 4 | 5 | 6;

// Extends HTMLAttributes<HTMLDivElement>, like the Action does with its
// element: all other props (className, id, data-*, aria-*) end up on the card.
// `title` is left out of it, because the HTML `title` attribute is a string and
// our `title` can be any ReactNode.
// The modifier classes `denhaag-card-as-link--hover`, `--focus` and `--active`
// (via `className`) show the matching state without a real mouse or keyboard
// action (used by the stories).
export interface CardAsLinkProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Small line of text above the heading/label, e.g. a status ("Pre-heading" in NLDS terms — not to be confused with the Pre-header slot) */
  preHeading?: ReactNode;
  /**
   * `title`: the card's main title. Always shown, as a heading or as a label. Can contain
   * markup (e.g. a <span lang="fr">). It also serves as the accessible name of the icon-only
   * footer link: the link points to it with `aria-labelledby`.
   */
  title: ReactNode;
  /** `description`: additional descriptive text shown in the Body, below the title. */
  description?: ReactNode;
  /**
   * `headingLevel`: controls how `title` is rendered. Without it the title
   * is a plain label paragraph (<p>), not a heading, so the card does not
   * add an empty or misleading entry to the page's heading structure for
   * screen readers. Set it when the card introduces a subject of its own,
   * e.g. headingLevel={2} renders the title as an <h2>.
   */
  headingLevel?: CardAsLinkHeadingLevel;
  /**
   * `labelVisualLevel`: only relevant when `headingLevel` is not set, so
   * the title renders as a label (<p>). Gives that label the visual style
   * of a heading level (via nl-heading--level-N), without making it a
   * semantic heading: no <h*> tag and no entry in the page's heading
   * structure. Purely cosmetic.
   */
  labelVisualLevel?: CardAsLinkHeadingLevel;
  metadata?: ReactNode;
  /**
   * `body`: renders any content in the Body. Takes priority over
   * `descriptionList` and `description` when set.
   */
  body?: ReactNode;
  /**
   * `href`: where the card links to. Required: the card is only clickable
   * through the link in the footer, which is stretched over the whole card.
   * Without a link the card would look clickable but do nothing.
   */
  href: string;
  /** Which form the card has. Matches the "Appearance" property in the NLDS Figma file */
  appearance?: CardAsLinkAppearance;
  /**
   * `archived`: the grey state of a card, not a form of its own. Matches the
   * "Archived" property in the NLDS Figma file. Only `case` and `plan` have
   * archived styling.
   */
  archived?: boolean;
  /**
   * `preHeader`: content for the pre-header slot, e.g. an <img>, a status
   * badge or (for `task`) a CheckedIcon. Not used by `case` and `plan`,
   * where the pre-header already holds the decoration.
   */
  preHeader?: ReactNode;
  /**
   * `descriptionList`: renders a DescriptionList in the Body instead of the
   * description paragraph.
   */
  descriptionList?: DescriptionListProps['items'];
  /**
   * `linkText`: the visible footer link text. Without it the footer shows
   * metadata and an icon-only link. With it, this text takes the place of the
   * metadata and the arrow icon, and the "whole card is clickable" trick is
   * attached to this link instead of the icon-only Action.
   */
  linkText?: ReactNode;
  /** For projects that want to inject their own Link component (e.g. react-router) */
  Link?: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;
}

// Only appearances that have a paper-fold decoration render <Decoration />.
// The other appearances have no fold — their pre-header holds the
// `preHeader` content instead.
const APPEARANCES_WITH_DECORATION: CardAsLinkAppearance[] = ['case', 'plan'];

export const CardAsLink = ({
  preHeading,
  title,
  description,
  headingLevel,
  labelVisualLevel,
  metadata,
  body,
  href,
  appearance = 'default',
  archived = false,
  preHeader,
  descriptionList,
  linkText,
  Link = BasicLink,
  ...props
}: CardAsLinkProps) => {
  const hasDecoration = APPEARANCES_WITH_DECORATION.includes(appearance);
  const hasPreHeader = !hasDecoration && Boolean(preHeader);
  const hasLinkText = Boolean(linkText);

  // Unique id of the title element, so the icon-only link can take its
  // accessible name from the visible title (`aria-labelledby`).
  const titleId = useId();

  const titleElement = headingLevel ? (
    <Heading id={titleId} level={headingLevel} className="denhaag-card-as-link__heading">
      {title}
    </Heading>
  ) : (
    <p
      id={titleId}
      className={clsx(
        'denhaag-card-as-link__label',
        labelVisualLevel && `nl-heading nl-heading--level-${labelVisualLevel}`,
      )}
    >
      {title}
    </p>
  );

  // The pre-heading and title are the same with or without <hgroup>,
  // so they are built once here and only wrapped below when needed.
  const headerContent = (
    <>
      {preHeading && <Paragraph className="denhaag-card-as-link__pre-heading">{preHeading}</Paragraph>}
      {titleElement}
    </>
  );

  // `body` takes priority over `descriptionList`, which takes priority over `description`.
  const bodyContent =
    body ||
    (descriptionList ? (
      <DescriptionList items={descriptionList} />
    ) : (
      description && <Paragraph className="denhaag-card-as-link__description">{description}</Paragraph>
    ));

  return (
    <Base appearance={appearance} archived={archived} {...props}>
      <Header>
        {/*
          <hgroup> needs a real heading (h1–h6) inside it. Without
          `headingLevel` the title is a plain <p> label, so we only wrap
          in <hgroup> if both `preHeading` and `headingLevel` are set.
        */}
        {preHeading && headingLevel ? <hgroup>{headerContent}</hgroup> : headerContent}
      </Header>
      {/*
        All Pre-header content (the Decoration or the `preHeader` content)
        comes AFTER the Header in the DOM. A screen reader should always hear
        the card's subject (the Heading) first, and we can't assume an image
        is purely decorative, it may carry meaningful alt text. The
        Pre-header restores the usual visual position (above the
        Heading) via a fixed CSS `order: -1` in _pre-header.scss,
        without changing DOM/reading order.
      */}
      {hasDecoration && (
        <PreHeader>
          <Decoration aria-hidden="true" />
        </PreHeader>
      )}
      {hasPreHeader && <PreHeader>{preHeader}</PreHeader>}
      {/* `body` renders any content in the Body and takes priority over `descriptionList` and `description`. */}
      {bodyContent && <Body>{bodyContent}</Body>}
      {/* The footer is always shown: `href` is required, so there is always a link. */}
      <Footer>
        {/*
          The footer always has two fixed zones — __meta (left)
          and __link-icon (right) — instead of relying on
          justify-content: space-between with a variable number of
          children, or a margin-auto trick on the link itself. That way
          the right-hand zone always stays right-aligned, and the
          left-hand zone always stays left-aligned, no matter which of
          the two is empty, and no matter what's inside them (an arrow
          icon, a plain text link, an icon from a different icon
          library, etc.).
        */}
        <Meta>
          {hasLinkText ? (
            <Action href={href} Action={Link}>
              {linkText}
            </Action>
          ) : (
            metadata
          )}
        </Meta>
        <div className="denhaag-card-as-link__link-icon">
          {!hasLinkText && (
            <Action aria-labelledby={titleId} href={href} Action={Link}>
              <ArrowRightIcon className="denhaag-card-as-link__arrow" />
            </Action>
          )}
        </div>
      </Footer>
    </Base>
  );
};

export default CardAsLink;
