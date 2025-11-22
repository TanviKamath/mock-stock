import React from 'react';
import clsx from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ header, footer, className, children, ...props }) => (
  <div
    className={clsx(
      'bg-dark-card border border-dark-border rounded-lg shadow-md p-5',
      className
    )}
    {...props}
  >
    {header && <div className="mb-3 font-semibold text-lg text-dark-text">{header}</div>}
    <div className="mb-2">{children}</div>
    {footer && <div className="mt-4">{footer}</div>}
  </div>
);

export default Card;
