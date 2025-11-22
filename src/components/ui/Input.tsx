import React from 'react';
import clsx from 'clsx';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ error, className, ...props }, ref) => (
  <div className="w-full">
    <input
      ref={ref}
      className={clsx(
        'w-full px-3 py-2 rounded-md bg-dark-surface text-dark-text border border-dark-border focus:border-dark-accent focus:ring-1 focus:ring-dark-accent placeholder-dark-muted outline-none transition',
        error && 'border-red-500',
        className
      )}
      {...props}
    />
    {error && <div className="mt-1 text-sm text-red-400">{error}</div>}
  </div>
));

Input.displayName = 'Input';
export default Input;
