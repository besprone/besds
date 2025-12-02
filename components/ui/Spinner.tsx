import React from 'react';
import { cn } from '@/lib/utils';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'neutral';
}

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ size = 'md', variant = 'primary', className, ...props }, ref) => {
    const sizeClasses = {
      sm: 'h-4 w-4 border-2',
      md: 'h-8 w-8 border-2',
      lg: 'h-12 w-12 border-4',
    };

    const variantClasses = {
      primary: 'border-primary-600 border-t-transparent dark:border-primary-400',
      secondary: 'border-secondary-600 border-t-transparent dark:border-secondary-400',
      neutral: 'border-neutral-600 border-t-transparent dark:border-neutral-400',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'inline-block animate-spin rounded-full',
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        role="status"
        aria-label="Cargando"
        {...props}
      >
        <span className="sr-only">Cargando...</span>
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';

export default Spinner;

