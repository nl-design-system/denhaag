import React, { HTMLAttributes, PropsWithChildren } from 'react';
import clsx from 'clsx';

export type CardAsLinkHeaderProps = HTMLAttributes<HTMLDivElement>;

export const CardAsLinkHeader = ({ className, children, ...props }: PropsWithChildren<CardAsLinkHeaderProps>) => {
  const classNames = clsx('denhaag-card-as-link__header', className);
  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};

export default CardAsLinkHeader;
