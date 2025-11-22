import React from 'react';
import clsx from 'clsx';

export type ChipColor = 'default' | 'blue' | 'green' | 'red' | 'yellow';

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: ChipColor;
  onRemove?: () => void;
}

const colorStyle: Record<ChipColor, string> = {
  default: 'bg-dark-border text-dark-text',
  blue: 'bg-blue-600 text-white',
  green: 'bg-green-600 text-white',
  red: 'bg-red-600 text-white',
  yellow: 'bg-yellow-500 text-black',
};

const Chip: React.FC<ChipProps> = ({ color = 'default', onRemove, children, className, ...props }) => (
  <span className={clsx('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold mr-2', colorStyle[color], className)} {...props}>
    {children}
    {onRemove && (
      <button type="button" onClick={onRemove} className="ml-1 text-dark-muted hover:text-white">×</button>
    )}
  </span>
);

export default Chip;
