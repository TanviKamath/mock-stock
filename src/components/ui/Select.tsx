import React from 'react';
import clsx from 'clsx';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ error, className, children, ...props }, ref) => (
  <div className="w-full">
    <select
      ref={ref}
      className={clsx(
        'w-full px-3 py-2 rounded-md bg-dark-surface text-dark-text border border-dark-border focus:border-dark-accent focus:ring-1 focus:ring-dark-accent outline-none transition',
        error && 'border-red-500',
        className
      )}
      {...props}
    >
      {children}
    </select>
    {error && <div className="mt-1 text-sm text-red-400">{error}</div>}
  </div>
));

Select.displayName = 'Select';
export default Select;
