import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { ButtonLink } from '@gemeente-denhaag/button-link';
import '@gemeente-denhaag/cta-image-content';
import { ArrowRightIcon } from '@gemeente-denhaag/icons';

import readme from '../../../../components/CtaImageContent/README.md?raw';

const meta = {
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eSl0Sclc8t03X76qM1cWyz/%F0%9F%93%95-HDS-Library?node-id=1000-3044',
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
    <div className="denhaag-cta-image-content">
      <img
        className="denhaag-cta-image-content__image"
        src="https://images.unsplash.com/photo-1569235186275-626cb53b83ce?w=650&h=350"
        alt=""
        loading="lazy"
      />
      <div className="denhaag-cta-image-content__content">
        <h3 className="utrecht-heading-2 denhaag-cta-image-content__title">Title</h3>
        <p className="utrecht-paragraph denhaag-cta-image-content__text">
          Explanational text about the image content link. Atque non nesciunt ducimus voluptas dolor voluptas fugit qui.
        </p>
        <ButtonLink
          appearance="primary-action-button"
          href="https://denhaag.nl"
          className="denhaag-cta-image-content__button"
        >
          Link text
          <ArrowRightIcon />
        </ButtonLink>
      </div>
    </div>
  ),
};

export const Filled: Story = {
  render: () => (
    <div className="denhaag-cta-image-content denhaag-cta-image-content--filled">
      <img
        className="denhaag-cta-image-content__image"
        src="https://images.unsplash.com/photo-1569235186275-626cb53b83ce"
        alt=""
        loading="lazy"
      />
      <div className="denhaag-cta-image-content__content">
        <h3 className="utrecht-heading-2 denhaag-cta-image-content__title">Title</h3>
        <p className="utrecht-paragraph denhaag-cta-image-content__text">
          Explanational text about the image content link. Atque non nesciunt ducimus voluptas dolor voluptas fugit qui.
        </p>
        <ButtonLink
          appearance="primary-action-button"
          href="https://denhaag.nl"
          className="denhaag-cta-image-content__button"
        >
          Link text
          <ArrowRightIcon />
        </ButtonLink>
      </div>
    </div>
  ),
};

export const WithoutAction: Story = {
  render: () => (
    <div className="denhaag-cta-image-content">
      <img
        className="denhaag-cta-image-content__image"
        src="https://images.unsplash.com/photo-1569235186275-626cb53b83ce?w=650&h=350"
        alt=""
        loading="lazy"
      />
      <div className="denhaag-cta-image-content__content">
        <h3 className="utrecht-heading-2 denhaag-cta-image-content__title">Title</h3>
        <p className="utrecht-paragraph denhaag-cta-image-content__text">
          Explanational text about the image content link. Atque non nesciunt ducimus voluptas dolor voluptas fugit qui.
        </p>
      </div>
    </div>
  ),
};

export const Focus: Story = {
  render: () => (
    <div className="denhaag-cta-image-content denhaag-cta-image-content--focus">
      <img
        className="denhaag-cta-image-content__image"
        src="https://images.unsplash.com/photo-1569235186275-626cb53b83ce?w=650&h=350"
        alt=""
        loading="lazy"
      />
      <div className="denhaag-cta-image-content__content">
        <h3 className="utrecht-heading-2 denhaag-cta-image-content__title">Title</h3>
        <p className="utrecht-paragraph denhaag-cta-image-content__text">
          Explanational text about the image content link. Atque non nesciunt ducimus voluptas dolor voluptas fugit qui.
        </p>
        <ButtonLink
          appearance="primary-action-button"
          href="https://denhaag.nl"
          className="denhaag-cta-image-content__button"
        >
          Link text
          <ArrowRightIcon />
        </ButtonLink>
      </div>
    </div>
  ),
};

export const Hover: Story = {
  render: () => (
    <div className="denhaag-cta-image-content denhaag-cta-image-content--hover">
      <img
        className="denhaag-cta-image-content__image"
        src="https://images.unsplash.com/photo-1569235186275-626cb53b83ce?w=650&h=350"
        alt=""
        loading="lazy"
      />
      <div className="denhaag-cta-image-content__content">
        <h3 className="utrecht-heading-2 denhaag-cta-image-content__title">Title</h3>
        <p className="utrecht-paragraph denhaag-cta-image-content__text">
          Explanational text about the image content link. Atque non nesciunt ducimus voluptas dolor voluptas fugit qui.
        </p>
        <ButtonLink
          appearance="primary-action-button"
          href="https://denhaag.nl"
          className="denhaag-cta-image-content__button"
        >
          Link text
          <ArrowRightIcon />
        </ButtonLink>
      </div>
    </div>
  ),
};

export const Small: Story = {
  render: () => (
    <div className="denhaag-cta-image-content">
      <img
        className="denhaag-cta-image-content__image"
        src="https://images.unsplash.com/photo-1569235186275-626cb53b83ce?w=650&h=350"
        alt=""
        loading="lazy"
      />
      <div className="denhaag-cta-image-content__content">
        <h3 className="utrecht-heading-2 denhaag-cta-image-content__title denhaag-cta-image-content__title--small">
          Title
        </h3>
        <p className="utrecht-paragraph denhaag-cta-image-content__text denhaag-cta-image-content__text--small">
          Explanational text about the image content link. Atque non nesciunt ducimus voluptas dolor voluptas fugit qui.
        </p>
        <ButtonLink
          appearance="primary-action-button"
          href="https://denhaag.nl"
          className="denhaag-cta-image-content__button"
        >
          Link text
          <ArrowRightIcon />
        </ButtonLink>
      </div>
    </div>
  ),
};
