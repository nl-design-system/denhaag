import React, { HTMLAttributes, PropsWithChildren } from 'react';
import clsx from 'clsx';

export type CardAsLinkFooterProps = HTMLAttributes<HTMLDivElement>;

export const CardAsLinkFooter = ({ className, children, ...props }: PropsWithChildren<CardAsLinkFooterProps>) => {
  const classNames = clsx('denhaag-card-as-link__footer', className);
  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};

export default CardAsLinkFooter;
