import React from 'react';
import clsx from 'clsx';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ open, onClose, title, children, footer }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
      <div className="bg-dark-surface border border-dark-border rounded-lg shadow-lg p-6 w-full max-w-lg relative mx-2">
        <button
          className="absolute top-2 right-3 text-dark-muted hover:text-dark-text focus:outline-none"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        {title && <div className="mb-4 text-lg font-semibold text-dark-text">{title}</div>}
        <div>{children}</div>
        {footer && <div className="mt-6">{footer}</div>}
      </div>
    </div>
  );
};

export default Modal;
