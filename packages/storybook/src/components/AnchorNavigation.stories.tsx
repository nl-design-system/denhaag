import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import '@gemeente-denhaag/anchor-navigation';
import { Button } from '@gemeente-denhaag/button';
import { ArrowRightIcon } from '@gemeente-denhaag/icons';
import readme from '../../../../components/AnchorNavigation/README.md?raw';

const meta = {
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=238-8163',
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

export const Default: Story = {
  render: () => (
    <>
      <nav className="denhaag-anchor-navigation" aria-label="Op deze pagina">
        <ol className="denhaag-anchor-navigation__list">
          <li>
            <a href="#in-het-kort" className="denhaag-anchor-navigation__link">
              In het kort
            </a>
          </li>
          <li>
            <a href="#voorwaarden" className="denhaag-anchor-navigation__link">
              Voorwaarden
            </a>
          </li>
          <li>
            <a href="#proces" className="denhaag-anchor-navigation__link">
              Proces
            </a>
          </li>
          <li>
            <a href="#kosten" className="denhaag-anchor-navigation__link">
              Kosten
            </a>
          </li>
          <li>
            <a href="#aanvragen" className="denhaag-anchor-navigation__link">
              Aanvragen
            </a>
          </li>
          <li>
            <a href="#veelgestelde-vragen" className="denhaag-anchor-navigation__link">
              Veelgestelde vragen
            </a>
          </li>
        </ol>
      </nav>
      <Button purpose="primary" iconStart={<ArrowRightIcon />}>
        Direct aanvragen
      </Button>
    </>
  ),
};

export const Hover: Story = {
  render: () => (
    <>
      <nav className="denhaag-anchor-navigation" aria-label="Op deze pagina">
        <ol className="denhaag-anchor-navigation__list">
          <li>
            <a href="#in-het-kort" className="denhaag-anchor-navigation__link">
              In het kort
            </a>
          </li>
          <li>
            <a href="#voorwaarden" className="denhaag-anchor-navigation__link denhaag-anchor-navigation__link--hover">
              Voorwaarden
            </a>
          </li>
          <li>
            <a href="#proces" className="denhaag-anchor-navigation__link">
              Proces
            </a>
          </li>
          <li>
            <a href="#kosten" className="denhaag-anchor-navigation__link">
              Kosten
            </a>
          </li>
          <li>
            <a href="#aanvragen" className="denhaag-anchor-navigation__link">
              Aanvragen
            </a>
          </li>
          <li>
            <a href="#veelgestelde-vragen" className="denhaag-anchor-navigation__link">
              Veelgestelde vragen
            </a>
          </li>
        </ol>
      </nav>
      <Button purpose="primary" iconStart={<ArrowRightIcon />}>
        Direct aanvragen
      </Button>
    </>
  ),
};

export const Focus: Story = {
  render: () => (
    <>
      <nav className="denhaag-anchor-navigation" aria-label="Op deze pagina">
        <ol className="denhaag-anchor-navigation__list">
          <li>
            <a href="#in-het-kort" className="denhaag-anchor-navigation__link">
              In het kort
            </a>
          </li>
          <li>
            <a href="#voorwaarden" className="denhaag-anchor-navigation__link denhaag-anchor-navigation__link--focus">
              Voorwaarden
            </a>
          </li>
          <li>
            <a href="#proces" className="denhaag-anchor-navigation__link">
              Proces
            </a>
          </li>
          <li>
            <a href="#kosten" className="denhaag-anchor-navigation__link">
              Kosten
            </a>
          </li>
          <li>
            <a href="#aanvragen" className="denhaag-anchor-navigation__link">
              Aanvragen
            </a>
          </li>
          <li>
            <a href="#veelgestelde-vragen" className="denhaag-anchor-navigation__link">
              Veelgestelde vragen
            </a>
          </li>
        </ol>
      </nav>
      <Button purpose="primary" iconStart={<ArrowRightIcon />}>
        Direct aanvragen
      </Button>
    </>
  ),
};
