import React from 'react';
import clsx from 'clsx';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ open, onClose, title, children, footer }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black bg-opacity-70" onClick={onClose} />
      <div className="ml-auto bg-dark-surface border-l border-dark-border w-full max-w-md h-full shadow-lg flex flex-col">
        <div className="p-5 flex items-center justify-between border-b border-dark-border">
          {title && <span className="text-lg font-medium text-dark-text">{title}</span>}
          <button className="text-dark-muted hover:text-dark-text" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
        {footer && <div className="border-t border-dark-border p-5">{footer}</div>}
      </div>
    </div>
  );
};

export default Drawer;
