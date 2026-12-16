import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server.browser';
import type { Meta, StoryObj } from '@storybook/react-vite';
import AppDisplay from '@open-formulieren/sdk/components/AppDisplay.js';
import Card from '@open-formulieren/sdk/components/Card.js';
import { SingleFormioComponent } from './StoryUtil';

type ParagraphsProps = {
  text: string;
  contentComponent: boolean;
};

const Paragraphs = ({ text }: { text: string }) =>
  text
    .split(/\r?\n\s*\r?\n/)
    .filter((paragraph) => paragraph.trim())
    .map((paragraph, index) => <p key={index}>{paragraph}</p>);

const ParagraphsPreview = ({ text, contentComponent }: ParagraphsProps) => (
  <div className="utrecht-page">
    <AppDisplay>
      <Card title="Uw aanvraag">
        {contentComponent ? (
          <SingleFormioComponent
            type="content"
            componentKey="paragraphs"
            label=""
            extraComponentProperties={{ html: renderToStaticMarkup(<Paragraphs text={text} />) }}
          />
        ) : (
          <div className="utrecht-html">
            <Paragraphs text={text} />
          </div>
        )}
      </Card>
    </AppDisplay>
  </div>
);

const meta = {
  id: 'open-forms-paragraphs',
  title: 'Open Formulieren/Paragraphs',
  component: ParagraphsPreview,
  tags: ['autodocs'],
  args: {
    text: 'Vul uw gegevens in om de aanvraag te starten.\n\nHoud de benodigde documenten bij de hand.\n\nControleer uw antwoorden voordat u de aanvraag verstuurt.',
    contentComponent: false,
  },
  argTypes: {
    text: { name: 'Tekst', control: 'text', description: 'Gebruik een lege regel voor een nieuwe alinea.' },
    contentComponent: { name: 'Form.io-contentcomponent', control: 'boolean' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Paragraphs inside an Open Forms card have 20px of bottom margin unless they are the last child. Form.io content components keep their own spacing. Enter plain text with blank lines between paragraphs.',
      },
    },
  },
} satisfies Meta<typeof ParagraphsPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile2', isRotated: false } },
};

export const ContentComponent: Story = {
  args: { contentComponent: true },
};
