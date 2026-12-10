import React, { HTMLAttributes, PropsWithChildren } from 'react';
import clsx from 'clsx';
import { CardAsLinkAppearance } from './CardAsLink';

export type CardAsLinkBaseProps = HTMLAttributes<HTMLDivElement> & {
  appearance?: CardAsLinkAppearance;
  archived?: boolean;
};

export const CardAsLinkBase = ({
  appearance = 'default',
  archived = false,
  children,
  className,
  ...props
}: PropsWithChildren<CardAsLinkBaseProps>) => {
  const classNames = clsx(
    'denhaag-card-as-link',
    {
      'denhaag-card-as-link--case': appearance === 'case',
      'denhaag-card-as-link--archived': archived,
      'denhaag-card-as-link--plan': appearance === 'plan',
      'denhaag-card-as-link--product': appearance === 'product',
      'denhaag-card-as-link--task': appearance === 'task',
    },
    className,
  );

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};

export default CardAsLinkBase;
