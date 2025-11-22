import React from 'react';
import clsx from 'clsx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const base =
  'inline-flex items-center justify-center transition font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-dark-accent disabled:opacity-50 disabled:cursor-not-allowed';
const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-dark-accent text-white hover:bg-blue-600',
  secondary: 'bg-dark-surface text-dark-text border border-dark-border hover:bg-dark-border',
  ghost: 'bg-transparent text-dark-text hover:bg-dark-surface',
};
const sizeStyles: Record<ButtonSize, string> = {
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  ...props
}) => (
  <button
    className={clsx(
      base,
      variantStyles[variant],
      sizeStyles[size],
      loading && 'opacity-60 cursor-wait'
    )}
    disabled={disabled || loading}
    {...props}
  >
    {loading ? (
      <span className="w-4 h-4 mr-2 border-2 border-t-dark-text border-l-transparent rounded-full animate-spin inline-block" />
    ) : null}
    {children}
  </button>
);

export default Button;