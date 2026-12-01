import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@gemeente-denhaag/button';
import '@gemeente-denhaag/button-group';
import { ArrowLeftIcon } from '@gemeente-denhaag/icons';

import readme from '../../../../components/ButtonGroup/README.md?raw';

const meta = {
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=93-147',
    },
    docs: {
      description: {
        component: readme,
      },
    },
  },
} as Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  render: () => (
    <div className="denhaag-button-group">
      <Button purpose="secondary" iconStart={<ArrowLeftIcon />}>
        Button
      </Button>
    </div>
  ),
};

export const Multiple: Story = {
  render: () => (
    <div className="denhaag-button-group">
      <Button purpose="secondary" iconStart={<ArrowLeftIcon />}>
        Button
      </Button>
      <Button purpose="secondary" iconStart={<ArrowLeftIcon />}>
        Button
      </Button>
    </div>
  ),
};
