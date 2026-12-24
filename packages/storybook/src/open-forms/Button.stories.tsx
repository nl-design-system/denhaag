import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import clsx from 'clsx';
import { SingleFormioComponent, useOpenFormsTheme } from './StoryUtil';

type SDKButtonProps = {
  label: string;
  appearance?: 'primary-action' | 'secondary-action' | 'subtle';
  danger?: boolean;
  disabled?: boolean;
  className?: string;
};

// The Form.io button is always a secondary button and does not accept extra class names. The SDK renders the other
// variants outside of Form.io, so this button uses the same class names as the SDK.
const SDKButton = ({ label, appearance = 'secondary-action', danger, disabled, className }: SDKButtonProps) => {
  useOpenFormsTheme();

  return (
    <button
      className={clsx(
        'utrecht-button',
        `utrecht-button--${appearance}`,
        danger && 'utrecht-button--danger',
        disabled && 'utrecht-button--disabled',
        className,
      )}
      type="button"
      aria-disabled={disabled || undefined}
    >
      {label}
    </button>
  );
};

const meta = {
  id: 'open-forms-button',
  title: 'Open Formulieren/Button',
  component: SDKButton,
  args: {
    label: 'Button',
    appearance: 'secondary-action',
    danger: false,
    disabled: false,
  },
  argTypes: {
    label: {
      description: 'Het label van de button',
      control: { type: 'text' },
    },
    appearance: {
      description: 'De variant van de button',
      options: ['primary-action', 'secondary-action', 'subtle'],
      control: { type: 'select' },
    },
    danger: {
      description: 'Voor acties die iets verwijderen. Werkt alleen bij `primary-action` en `subtle`.',
      control: { type: 'boolean' },
      if: { arg: 'appearance', neq: 'secondary-action' },
    },
    disabled: {
      description: 'De button kan niet gebruikt worden',
      control: { type: 'boolean' },
    },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof SDKButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// The button component that can be added to a form
export const Default: Story = {
  parameters: { controls: { include: ['label', 'disabled'] } },
  render: ({ label, disabled }) => (
    <SingleFormioComponent
      type="button"
      key="button"
      label={label}
      // The default action submits the form and shows a loader until the server responds, which never happens here
      extraComponentProperties={{ disabled, action: 'event', event: 'click' }}
    />
  ),
};

export const Disabled: Story = {
  ...Default,
  args: { disabled: true },
};

export const Hover: Story = {
  args: { className: 'utrecht-button--hover' },
};

export const Active: Story = {
  args: { className: 'utrecht-button--active' },
};

export const FocusVisible: Story = {
  args: { className: 'utrecht-button--focus utrecht-button--focus-visible' },
};

export const Primary: Story = {
  args: { appearance: 'primary-action' },
};

export const PrimaryDanger: Story = {
  args: { appearance: 'primary-action', danger: true },
};

export const Subtle: Story = {
  args: { appearance: 'subtle' },
};

export const SubtleDanger: Story = {
  args: { appearance: 'subtle', danger: true },
};
