import { Meta, StoryObj } from '@storybook/react-vite';
// TODO: change to @gemeente-denhaag/card-as-link package when published
import { CardAsLink } from '../../../../components/CardAsLink/src';
import readme from '../../../../components/CardAsLink/README.md?raw';
import { templateLocale } from '../templates/util';
import { formatDate, longDateOptions } from '@gemeente-denhaag/utils';
import React from 'react';
import { Alert } from '@gemeente-denhaag/alert';
import { CheckedIcon } from '@gemeente-denhaag/icons';
import '@gemeente-denhaag/image';

type Story = StoryObj<typeof meta>;

const meta: Meta<typeof CardAsLink> = {
  component: CardAsLink,
  tags: ['autodocs'],
  argTypes: {
    preHeading: {
      type: 'string',
    },
    title: {
      type: 'string',
    },
    description: {
      type: 'string',
    },
    headingLevel: {
      control: 'select',
      options: [undefined, 2, 3, 4, 5, 6],
    },
    labelVisualLevel: {
      control: 'select',
      options: [undefined, 2, 3, 4, 5, 6],
    },
    metadata: {
      type: 'string',
    },
    href: {
      type: 'string',
    },
    appearance: {
      type: 'string',
      options: ['default', 'case', 'plan', 'product', 'task'],
      control: {
        type: 'select',
      },
    },
    archived: {
      type: 'boolean',
    },
  },
  parameters: {
    docs: {
      description: {
        component: readme,
      },
    },
  },
};

export default meta;

const decorators: typeof meta.decorators = [
  (Story) => (
    <div style={{ maxInlineSize: '360px' }}>
      <Story />
    </div>
  ),
];

export const Default: Story = {
  args: {
    title: 'Shrimp and Chorizo Paella',
    description: 'This impressive paella is a perfect party dish and a fun meal to cook.',
    metadata: '',
    href: '#',
    appearance: 'default',
    labelVisualLevel: 3,
  },
  decorators,
};

export const DefaultWithImage: Story = {
  args: {
    ...Default.args,
    preHeader: (
      <img
        className="denhaag-image__image"
        src="https://images.unsplash.com/photo-1562013042-abdaf4dc98b9?w=1290"
        alt="Betekenisvolle beschrijving van treinstation-afbeelding die niet decoratief bedoeld is"
        loading="lazy"
      />
    ),
  },
  decorators,
};

// Explicit alias so the "case" color theme has its own clearly-named entry
// in the sidebar. All Case/CaseArchived stories get a real Heading (not a
// Label), since a Case represents its own subject/informatieblok per the
// NLDS card-as-link guidance.
export const Case: Story = {
  args: {
    ...Default.args,
    appearance: 'case',
    headingLevel: 2,
    description: 'This impressive paella is a perfect party dish and a fun meal to cook.',
    href: '#',
  },
  decorators,
};

// The state stories use the modifier classes --hover / --active / --focus
// (e.g. denhaag-card-as-link--hover), which show the same styling as the native
// :hover / :active / :focus-within states (see _base.scss). This way the state
// stays visible without a real mouse or keyboard action, and without the
// addon-pseudo-states toolbar.
export const CaseHover: Story = {
  args: {
    ...Case.args,
    className: 'denhaag-card-as-link--hover',
  },
  decorators,
};

export const CaseActive: Story = {
  args: {
    ...Case.args,
    className: 'denhaag-card-as-link--active',
  },
  decorators,
};

export const CaseFocusVisible: Story = {
  args: {
    ...Case.args,
    className: 'denhaag-card-as-link--focus',
  },
  decorators,
};

// The following Case sub-examples all use h3, one level below the base
// Case story's h2, and all belong to the "case" appearance — they previously
// spread ...Default.args, which put them in the wrong section entirely.
export const CaseWithHeadingLevel: Story = {
  args: {
    ...Case.args,
    preHeading: 'Lopende aanvraag',
    headingLevel: 3,
  },
  decorators,
};

export const CaseWithDate: Story = {
  args: {
    ...Case.args,
    headingLevel: 3,
    metadata: (
      <time dateTime={new Date('2020-01-22').toISOString()}>
        {formatDate({ dateTime: '2020-01-22', locale: templateLocale, format: longDateOptions })[0]}
      </time>
    ),
  },
  decorators,
};

export const CaseWithMetaData: Story = {
  args: {
    ...Case.args,
    headingLevel: 3,
    metadata: 'VTH-TEST-2024-02437',
  },
  decorators,
};

// Archived is a grey state of the Case appearance, not its own color theme —
// hence "CaseArchived", not a standalone "Archived". Real styling for this
// only exists nested under --case (denhaag-card-as-link--case.denhaag-card-as-link--archived
// in _base.scss).
export const CaseArchived: Story = {
  args: {
    ...Case.args,
    headingLevel: 3,
    archived: true,
    metadata: 'VTH-TEST-2024-02437',
  },
  decorators,
};

export const CaseArchivedHover: Story = {
  args: {
    ...CaseArchived.args,
    className: 'denhaag-card-as-link--hover',
  },
  decorators,
};

export const CaseArchivedActive: Story = {
  args: {
    ...CaseArchived.args,
    className: 'denhaag-card-as-link--active',
  },
  decorators,
};

export const CaseArchivedFocusVisible: Story = {
  args: {
    ...CaseArchived.args,
    className: 'denhaag-card-as-link--focus',
  },
  decorators,
};

// Plan uses the same base structure as Case, but with a different
// decoration shape (a "clipboard clip" instead of a paper fold — see
// _decoration.scss) and a thicker, differently colored border around the
// whole card.
export const Plan: Story = {
  args: {
    title: 'Mijn ontwikkelplan met zeer lange heading voor overflow',
    preHeading: 'Financiële hulpverlening',
    appearance: 'plan',
    headingLevel: 2,
    metadata: '1 maart 2026',
    href: '#',
  },
  decorators,
};

export const PlanHover: Story = {
  args: {
    ...Plan.args,
    className: 'denhaag-card-as-link--hover',
  },
  decorators,
};

export const PlanActive: Story = {
  args: {
    ...Plan.args,
    className: 'denhaag-card-as-link--active',
  },
  decorators,
};

export const PlanFocusVisible: Story = {
  args: {
    ...Plan.args,
    className: 'denhaag-card-as-link--focus',
  },
  decorators,
};

// Archived is a grey state of the Plan appearance, not its own color theme —
// same pattern as CaseArchived.
export const PlanArchived: Story = {
  args: {
    ...Plan.args,
    headingLevel: 3,
    archived: true,
  },
  decorators,
};

export const PlanArchivedHover: Story = {
  args: {
    ...PlanArchived.args,
    className: 'denhaag-card-as-link--hover',
  },
  decorators,
};

export const PlanArchivedActive: Story = {
  args: {
    ...PlanArchived.args,
    className: 'denhaag-card-as-link--active',
  },
  decorators,
};

export const PlanArchivedFocusVisible: Story = {
  args: {
    ...PlanArchived.args,
    className: 'denhaag-card-as-link--focus',
  },
  decorators,
};

// Product is the simplest appearance: no Decoration component at all, just a
// thick top border and square corners (no border-radius). It has no
// hover/active-specific tokens in the kernteam proposal, so it relies on
// the generic, bare hover/active/focus tokens that .denhaag-card-as-link
// already has.
export const Product: Story = {
  args: {
    title: 'Parkeervergunning bewoners',
    description: '34-FJT-23',
    appearance: 'product',
    headingLevel: 2,
    metadata: '1 april 2026',
    href: '#',
  },
  decorators,
};

export const ProductHover: Story = {
  args: {
    ...Product.args,
    className: 'denhaag-card-as-link--hover',
  },
  decorators,
};

export const ProductActive: Story = {
  args: {
    ...Product.args,
    className: 'denhaag-card-as-link--active',
  },
  decorators,
};

export const ProductFocusVisible: Story = {
  args: {
    ...Product.args,
    className: 'denhaag-card-as-link--focus',
  },
  decorators,
};

// Not an appearance of its own: this is the default card with the
// Pre-header, Body and Footer slots filled in by the consumer.
export const CaseExtendedWithDescriptionListAndStatus: Story = {
  args: {
    title: 'Shrimp and Chorizo Paella',
    href: '#',
    appearance: 'default',
    headingLevel: 2,
    preHeader: <Alert title="In behandeling" text="" variant="info" />,
    descriptionList: [
      { title: 'Ingediend op', detail: '22 januari 2026' },
      { title: 'Zaaknummer', detail: 'VTH-TEST-2024-02437' },
    ],
    linkText: 'Bekijk aanvraag',
  },
  decorators,
};

// Task has no `decorators` on purpose: without the 360px wrapper it is wide
// and shows the one-row layout. The "Narrow" stories wrap it in 360px to show
// the stacked layout (the card switches layout with a container query).
export const Task: Story = {
  args: {
    title: 'Taak',
    metadata: '',
    href: '#',
    appearance: 'task',
    labelVisualLevel: 3,
  },
};

export const TaskWithDate: Story = {
  args: {
    ...Task.args,
    metadata: (
      <time dateTime={new Date('2023-09-28').toISOString()}>
        {formatDate({ dateTime: '2023-09-28', locale: templateLocale, format: longDateOptions })[0]}
      </time>
    ),
  },
};

export const TaskWithMetaData: Story = {
  args: {
    ...Task.args,
    metadata: 'VTH-TEST-2024-02437',
  },
};

export const TaskWithBody: Story = {
  args: {
    ...TaskWithDate.args,
    description: 'Upload je bewijs van inkomen.',
  },
};

// A checked Task: the CheckedIcon is passed into the Pre-header slot via
// `preHeader`, there is no separate "checked" prop.
export const TaskChecked: Story = {
  args: {
    ...TaskWithDate.args,
    preHeader: <CheckedIcon />,
  },
};

export const TaskCheckedNarrow: Story = {
  args: {
    ...TaskChecked.args,
  },
  decorators,
};

export const TaskCheckedHover: Story = {
  args: {
    ...TaskChecked.args,
    className: 'denhaag-card-as-link--hover',
  },
};
