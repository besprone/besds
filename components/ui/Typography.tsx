import React from 'react';
import { cn } from '@/lib/utils';
import { textStyles, type TextStyle } from '@/tokens/typography';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextStyle;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  children: React.ReactNode;
  className?: string;
}

const variantToElement: Record<TextStyle, string> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body: 'p',
  bodySmall: 'p',
  caption: 'span',
  label: 'label',
};

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ variant = 'body', as, children, className, ...props }, ref) => {
    const Component = (as || variantToElement[variant]) as React.ElementType;
    const style = textStyles[variant];
    
    // Mapeo de estilos a clases de Tailwind
    const fontSizeMap: Record<string, string> = {
      '0.75rem': 'text-xs',
      '0.875rem': 'text-sm',
      '1rem': 'text-base',
      '1.125rem': 'text-lg',
      '1.25rem': 'text-xl',
      '1.5rem': 'text-2xl',
      '1.875rem': 'text-3xl',
      '2.25rem': 'text-4xl',
      '3rem': 'text-5xl',
      '3.75rem': 'text-6xl',
    };

    const fontWeightMap: Record<number, string> = {
      300: 'font-light',
      400: 'font-normal',
      500: 'font-medium',
      600: 'font-semibold',
      700: 'font-bold',
      800: 'font-extrabold',
    };

    return (
      <Component
        ref={ref as any}
        className={cn(
          fontSizeMap[style.fontSize[0]] || 'text-base',
          fontWeightMap[style.fontWeight] || 'font-normal',
          className
        )}
        style={{
          lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing,
        }}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Typography.displayName = 'Typography';

export default Typography;

