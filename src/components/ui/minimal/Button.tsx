import { ButtonHTMLAttributes, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', fullWidth, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2";
    
    const variants = {
      primary: 'bg-black text-white hover:bg-gray-800 shadow-sm',
      outline: 'border border-border-subtle bg-transparent hover:bg-gray-50 text-text-main',
      ghost: 'hover:bg-gray-100 text-text-main',
    };

    return (
      <button
        ref={ref}
        className={twMerge(
          baseStyles,
          variants[variant],
          fullWidth ? 'w-full' : '',
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export default Button;
