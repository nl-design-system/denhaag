import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { File } from '@gemeente-denhaag/file';

import readme from '../../../../components/File/README.md?raw';

const exampleArgs = {
  name: 'example3',
  href: 'test.png',
  size: '2000',
  lastUpdated: 'Thu Aug 31 2023 11:22:11 GMT+0200',
};

const meta = {
  component: File,
  args: exampleArgs,
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=1207-9237',
    },
    docs: {
      description: {
        component: readme,
      },
    },
  },
} as Meta<typeof File>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Hover: Story = {
  args: { ...Default.args, className: 'denhaag-file--hover' },
};

export const Focus: Story = {
  args: { ...Default.args, className: 'denhaag-file--focus' },
};

export const Button: Story = {
  args: {
    ...Default.args,
    onClick: (event) => {
      event.preventDefault();
      console.log('File clicked');
    },
  },
};

export const ExplicitExtension: Story = {
  args: { ...Default.args, href: 'https://example.com/download/123', extension: 'pdf' },
};

export const List: Story = {
  render: () => (
    <>
      <File {...exampleArgs} />
      <File {...exampleArgs} />
      <File {...exampleArgs} />
    </>
  ),
};

export const Loading: Story = {
  args: { ...Default.args, loading: true },
};

export const Removable: Story = {
  args: { ...Default.args, removable: true },
};
