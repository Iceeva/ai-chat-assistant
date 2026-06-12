import { forwardRef } from 'react';
import { useUIStore } from '@/store/useUIStore';

const variants = {
  primary: 'bg-gpt-green text-white hover:bg-gpt-green-hover',
  secondary: 'bg-gpt-border text-gpt-text hover:bg-gpt-hover',
  danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/20',
  ghost: 'hover:bg-gpt-hover text-gpt-text-secondary hover:text-gpt-text',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className = '', children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={`rounded-xl font-medium transition-all inline-flex items-center gap-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
