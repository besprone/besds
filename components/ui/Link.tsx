import React from 'react';
import NextLink from 'next/link';
import { cn } from '@/lib/utils';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: 'default' | 'primary' | 'underline' | 'ghost';
  external?: boolean;
  children: React.ReactNode;
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ href, variant = 'default', external = false, children, className, ...props }, ref) => {
    const variantClasses = {
      default: 'text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300',
      primary: 'text-primary-600 hover:text-primary-700 font-medium dark:text-primary-400 dark:hover:text-primary-300',
      underline: 'text-primary-600 hover:text-primary-700 underline underline-offset-4 dark:text-primary-400 dark:hover:text-primary-300',
      ghost: 'text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100',
    };

    const classes = cn(
      'transition-colors duration-200',
      variantClasses[variant],
      className
    );

    if (external) {
      return (
        <a
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...props}
        >
          {children}
        </a>
      );
    }

    return (
      <NextLink
        ref={ref}
        href={href}
        className={classes}
        {...props}
      >
        {children}
      </NextLink>
    );
  }
);

Link.displayName = 'Link';

export default Link;

