import { HTMLAttributes, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, hover = false, onClick, ...props }, ref) => {
    const isInteractive = hover || !!onClick;
    
    return (
      <div
        ref={ref}
        onClick={onClick}
        className={twMerge(
          'card-minimal',
          isInteractive ? 'cursor-pointer hover:shadow-float hover:-translate-y-0.5' : '',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export default Card;
