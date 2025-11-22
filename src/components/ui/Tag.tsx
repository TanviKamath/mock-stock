import React from 'react';
import clsx from 'clsx';

export type TagColor = 'default' | 'blue' | 'green' | 'red' | 'yellow';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: TagColor;
  onClose?: () => void;
}

const colorStyle: Record<TagColor, string> = {
  default: 'bg-dark-border text-dark-text',
  blue: 'bg-blue-600 text-white',
  green: 'bg-green-600 text-white',
  red: 'bg-red-600 text-white',
  yellow: 'bg-yellow-500 text-black',
};

const Tag: React.FC<TagProps> = ({ color = 'default', onClose, children, className, ...props }) => (
  <span className={clsx('inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium', colorStyle[color], className)} {...props}>
    {children}
    {onClose && (
      <button type="button" onClick={onClose} className="ml-2 focus:outline-none text-dark-muted hover:text-white">×</button>
    )}
  </span>
);

export default Tag;
