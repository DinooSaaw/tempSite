import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: never;
  variant?: 'solid' | 'outline' | 'ghost';
}

export function Button({
  children,
  className,
  variant = 'solid',
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={cn(
        'watch-focus-ring inline-flex items-center justify-center border font-display text-[18px] font-bold uppercase tracking-tight transition duration-300',
        variant === 'solid' && 'border-gold-400 bg-gold-400 px-8 py-4 text-white hover:bg-gold-300',
        variant === 'outline' && 'border-gold-400 bg-transparent px-7 py-3 text-white hover:bg-gold-400',
        variant === 'ghost' && 'border-transparent px-3 py-2 text-white hover:text-gold-300',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
