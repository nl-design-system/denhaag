import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@gemeente-denhaag/button';
import '@gemeente-denhaag/hero';
import { ChevronDownIcon } from '@gemeente-denhaag/icons';
import readme from '../../../../components/Hero/README.md?raw';

const heroImage = (h: number, w: number, id = 'photo-1513384312027-9fa69a360337') =>
  `https://images.unsplash.com/${id}?fit=crop&w=${w}&h=${h}`;

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: readme,
      },
    },
  },
} as Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Routing: Story = {
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=2941-38703',
    },
  },
  render: () => (
    <section className="denhaag-hero denhaag-hero--routing">
      <div className="denhaag-hero__container">
        <div className="denhaag-hero__content">
          <h1 className="denhaag-hero__title nl-heading nl-heading--level-1">Parkeren</h1>
        </div>
      </div>
      <img
        className="denhaag-hero__image"
        src={heroImage(400, 560, 'photo-1470224114660-3f6686c562eb')}
        alt="auto in parkeervak"
      />
    </section>
  ),
};

export const RoutingMultiline: Story = {
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=2941-38703',
    },
  },
  render: () => (
    <section className="denhaag-hero denhaag-hero--routing">
      <div className="denhaag-hero__container">
        <div className="denhaag-hero__content">
          <h1 className="denhaag-hero__title nl-heading nl-heading--level-1">Betalen, wijzigen of opzeggen</h1>
        </div>
      </div>
      <img
        className="denhaag-hero__image"
        src={heroImage(400, 560, 'photo-1634733988138-bf2c3a2a13fa')}
        alt="pinautomaat"
      />
    </section>
  ),
};

export const Home: Story = {
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=2913-31571',
    },
  },
  render: () => (
    <section className="denhaag-hero denhaag-hero--home">
      <div className="denhaag-hero__container">
        <div className="denhaag-hero__content">
          <h1 className="denhaag-hero__title nl-heading nl-heading--level-1">
            <strong>Goedemorgen!</strong> Waar bent u naar op zoek?
          </h1>
        </div>
      </div>
      <img className="denhaag-hero__image" src={heroImage(800, 800)} alt="hero" />
    </section>
  ),
};

export const ThemePage: Story = {
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=2943-39098',
    },
  },
  render: () => (
    <section className="denhaag-hero denhaag-hero--theme-page">
      <div className="denhaag-hero__container">
        <div className="denhaag-hero__content">
          <h1 className="denhaag-hero__title nl-heading nl-heading--level-1">Parkeren</h1>
          <p className="nl-paragraph denhaag-hero__text">
            Et fugit est tenetur labore corporis. Magnam doloremque cum sapiente et quisquam saepe rerum. Dolorum
            tenetur incidunt a dolorum incidunt sit.
          </p>
          <Button purpose="primary" iconEnd={<ChevronDownIcon />}>
            Button
          </Button>
        </div>
      </div>
      <img
        className="denhaag-hero__image"
        src={heroImage(400, 560, 'photo-1470224114660-3f6686c562eb')}
        alt="auto in parkeervak"
      />
    </section>
  ),
};
