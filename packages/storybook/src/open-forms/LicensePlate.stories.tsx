import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { SingleFormioComponent } from './StoryUtil';

const meta: Meta = {
  id: 'open-forms-license-plate',
  title: 'Open Formulieren/LicensePlateField',
  component: SingleFormioComponent,
  args: {
    componentKey: 'licenseplate',
    type: 'licenseplate',
    label: 'Kentekennummer',
  },
};

export default meta;
type Story = StoryObj<typeof SingleFormioComponent>;

export const Default: Story = {
  render: (args) => <SingleFormioComponent {...args} />,
};
