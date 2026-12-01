import React from 'react';
import { Button, ButtonProps } from '@gemeente-denhaag/button';

export type ModalAction = ButtonProps;

export interface ModalFooterProps {
  actions?: ModalAction[];
}

export const ModalFooter = ({ actions }: ModalFooterProps) => {
  if (!actions) return null;

  return (
    <footer className="denhaag-modal__footer">
      {actions.map((action, index) => (
        <Button key={`modal-footer-action-${index}`} purpose="primary" {...action} />
      ))}
    </footer>
  );
};

export default ModalFooter;
