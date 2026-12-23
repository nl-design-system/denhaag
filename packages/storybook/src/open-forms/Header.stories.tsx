import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from '@gemeente-denhaag/header';
import tokensDefinition from '../../../../proprietary/tokens/src/components/openforms/page-header.tokens.json';
import '@open-formulieren/sdk/styles.css';
import '@gemeente-denhaag/open-forms/dist/index.css';

const meta = {
  title: 'Open Formulieren/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    tokensDefinition,
    docs: {
      description: {
        component:
          'The Den Haag Header inside an Open Forms wrapper, using the local Open Forms theme. Navigation can be configured through the Header props.',
      },
    },
  },
  render: (args) => (
    <div className="openforms-page-header">
      <Header {...args} />
    </div>
  ),
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: 'mobile2', isRotated: false },
  },
};
