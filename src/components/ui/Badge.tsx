import React from 'react';
import clsx from 'clsx';

export type BadgeVariant = 'gray' | 'blue' | 'green' | 'red' | 'yellow';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const colorClass: Record<BadgeVariant, string> = {
  gray: 'bg-dark-border text-dark-text',
  blue: 'bg-blue-600 text-white',
  green: 'bg-green-600 text-white',
  red: 'bg-red-600 text-white',
  yellow: 'bg-yellow-500 text-black',
};

const Badge: React.FC<BadgeProps> = ({ variant = 'gray', className, children, ...props }) => (
  <span
    className={clsx(
      'inline-block text-xs px-2 py-0.5 rounded font-medium',
      colorClass[variant],
      className
    )}
    {...props}
  >
    {children}
  </span>
);

export default Badge;
