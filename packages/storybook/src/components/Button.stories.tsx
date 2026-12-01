import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@gemeente-denhaag/button';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CloseIcon,
  DownloadIcon,
  EditIcon,
  SearchIcon,
  StarterIcon,
  TrashIcon,
} from '@gemeente-denhaag/icons';
import readme from '../../../../components/Button/README.md?raw';

const icons = {
  none: undefined,
  ArrowLeftIcon: <ArrowLeftIcon />,
  ArrowRightIcon: <ArrowRightIcon />,
  CheckCircleIcon: <CheckCircleIcon />,
  CloseIcon: <CloseIcon />,
  DownloadIcon: <DownloadIcon />,
  EditIcon: <EditIcon />,
  SearchIcon: <SearchIcon />,
  TrashIcon: <TrashIcon />,
};

const iconArgType = {
  options: Object.keys(icons),
  mapping: icons,
  control: { type: 'select' },
} as const;

const meta = {
  component: Button,
  args: {
    children: 'Opslaan',
    purpose: 'primary',
  },
  argTypes: {
    children: {
      description: 'Het label van de button',
      control: { type: 'text' },
    },
    label: {
      description: 'Alternatief voor `children`. Gebruik óf `label`, óf `children`.',
      control: { type: 'text' },
    },
    purpose: {
      description: 'Het doel van de button. Gebruik niet te veel `primary` buttons op één pagina.',
      options: [undefined, 'primary', 'secondary', 'subtle'],
      control: { type: 'select' },
    },
    hint: {
      description: 'Werkt alleen in combinatie met `purpose`.',
      options: [undefined, 'positive', 'negative'],
      control: { type: 'select' },
    },
    iconStart: { ...iconArgType, description: 'Icoon vóór het label' },
    iconEnd: { ...iconArgType, description: 'Icoon na het label' },
    iconOnly: {
      description: 'Toont alleen het icoon. Het label blijft beschikbaar voor hulpsoftware.',
      control: { type: 'boolean' },
    },
    disabled: {
      description: 'Zet `aria-disabled="true"`. De button blijft focusbaar; de developer beheert zelf de `onClick`.',
      control: { type: 'boolean' },
    },
    htmlDisabled: {
      description: 'Zet het native `disabled` attribuut. Niet aanbevolen: de button is dan niet meer focusbaar.',
      control: { type: 'boolean' },
    },
    busy: {
      description: 'Er wordt een actie uitgevoerd. Zet `aria-disabled="true"` en de cursor op `wait`.',
      control: { type: 'boolean' },
    },
    toggle: {
      description: 'Maakt van de button een toggle button (`aria-pressed`).',
      control: { type: 'boolean' },
    },
    pressed: {
      description: 'De button is ingedrukt. Gebruik in combinatie met `toggle`.',
      control: { type: 'boolean' },
    },
    type: {
      options: ['button', 'submit', 'reset'],
      control: { type: 'select' },
    },
  },
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=50-1798',
    },
    docs: {
      description: {
        component: readme,
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* -------------------------------------------------------------------------- */
/*                                  Purpose                                   */
/* -------------------------------------------------------------------------- */

export const Default: Story = {
  args: { purpose: undefined },
};

export const Primary: Story = {
  args: { purpose: 'primary' },
};

export const Secondary: Story = {
  args: { purpose: 'secondary' },
};

export const Subtle: Story = {
  args: { purpose: 'subtle' },
};

/* -------------------------------------------------------------------------- */
/*                                    Hint                                    */
/* -------------------------------------------------------------------------- */

export const PrimaryPositive: Story = {
  args: { purpose: 'primary', hint: 'positive', children: 'Bevestigen' },
};

export const PrimaryNegative: Story = {
  args: { purpose: 'primary', hint: 'negative', children: 'Verwijderen' },
};

export const SecondaryPositive: Story = {
  args: { purpose: 'secondary', hint: 'positive', children: 'Bevestigen' },
};

export const SecondaryNegative: Story = {
  args: { purpose: 'secondary', hint: 'negative', children: 'Verwijderen' },
};

export const SubtlePositive: Story = {
  args: { purpose: 'subtle', hint: 'positive', children: 'Bevestigen' },
};

export const SubtleNegative: Story = {
  args: { purpose: 'subtle', hint: 'negative', children: 'Verwijderen' },
};

/* -------------------------------------------------------------------------- */
/*                                    Icons                                   */
/* -------------------------------------------------------------------------- */

export const IconStart: Story = {
  args: { children: 'Vorige', iconStart: <ArrowLeftIcon /> },
};

export const IconEnd: Story = {
  args: { children: 'Volgende', iconEnd: <ArrowRightIcon /> },
};

export const IconStartAndEnd: Story = {
  args: { children: 'Downloaden', iconStart: <DownloadIcon />, iconEnd: <ArrowRightIcon /> },
};

export const IconOnly: Story = {
  args: { children: 'Zoeken', iconStart: <SearchIcon />, iconOnly: true },
};

export const IconOnlySecondary: Story = {
  args: { purpose: 'secondary', children: 'Bewerken', iconStart: <EditIcon />, iconOnly: true },
};

export const IconOnlySubtle: Story = {
  args: { purpose: 'subtle', children: 'Sluiten', iconStart: <CloseIcon />, iconOnly: true },
};

export const IconWithNegativeHint: Story = {
  args: { purpose: 'secondary', hint: 'negative', children: 'Verwijderen', iconStart: <TrashIcon /> },
};

/* -------------------------------------------------------------------------- */
/*                                   States                                   */
/* -------------------------------------------------------------------------- */

export const Disabled: Story = {
  args: { disabled: true },
};

export const DisabledSecondary: Story = {
  args: { purpose: 'secondary', disabled: true },
};

export const DisabledSubtle: Story = {
  args: { purpose: 'subtle', disabled: true },
};

export const HtmlDisabled: Story = {
  args: { htmlDisabled: true },
};

export const Busy: Story = {
  args: { busy: true, children: 'Bezig met opslaan…' },
};

export const Pressed: Story = {
  args: { purpose: 'secondary', toggle: true, pressed: true, children: 'Favoriet' },
};

export const Toggle: Story = {
  args: { purpose: 'secondary', toggle: true, children: 'Favoriet', iconStart: <StarterIcon /> },
  render: function Render(args) {
    const [pressed, setPressed] = useState(false);

    return <Button {...args} pressed={pressed} onClick={() => setPressed((value) => !value)} />;
  },
};

/* -------------------------------------------------------------------------- */
/*                                   Content                                  */
/* -------------------------------------------------------------------------- */

export const LabelProp: Story = {
  args: { children: undefined, label: 'Opslaan' },
};

export const FormattedLabel: Story = {
  args: {
    iconEnd: <ArrowRightIcon />,
    children: (
      <>
        Ga naar <strong>stap 2</strong>
      </>
    ),
  },
};

export const LongLabel: Story = {
  args: {
    children: 'Een hele lange tekst in een button, die over meerdere regels kan doorlopen als er weinig ruimte is',
    iconEnd: <ArrowRightIcon />,
  },
  decorators: [
    (Story) => (
      <div style={{ maxInlineSize: '20rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const Submit: Story = {
  args: { type: 'submit', children: 'Verzenden' },
  render: (args) => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <Button {...args} />
    </form>
  ),
};
