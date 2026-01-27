import { InputHTMLAttributes, forwardRef, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  variant?: 'default' | 'flush';
  label?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = 'default', label, prefix, suffix, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wide">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {prefix && (
            <div className="absolute left-3 z-10 text-text-muted pointer-events-none text-sm">
              {prefix}
            </div>
          )}
          <input
            ref={ref}
            className={twMerge(
              'w-full bg-white border border-border-subtle rounded-md px-3 h-9 text-sm text-text-main focus:ring-1 focus:ring-black focus:border-black transition-all outline-none placeholder:text-gray-300',
              variant === 'flush' ? 'border-0 border-b rounded-none px-0 h-8 focus:ring-0' : '',
              prefix ? 'pl-8' : '',
              suffix ? 'pr-8' : '',
              className
            )}
            {...props}
          />
          {suffix && (
            <div className="absolute right-3 z-10 text-text-muted pointer-events-none text-sm">
              {suffix}
            </div>
          )}
        </div>
      </div>
    );
  }
);
Input.displayName = 'Input';

export default Input;
