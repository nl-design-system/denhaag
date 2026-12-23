import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { SingleFormioComponent } from './StoryUtil';

const meta: Meta = {
  id: 'open-forms-bsn',
  title: 'Open Formulieren/BSNField',
  component: SingleFormioComponent,
  args: {
    componentKey: 'bsn',
    type: 'bsn',
    label: 'Burgerservicenummer (BSN)',
  },
};

export default meta;
type Story = StoryObj<typeof SingleFormioComponent>;

export const Default: Story = {
  render: (args) => <SingleFormioComponent {...args} />,
};
