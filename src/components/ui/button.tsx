'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { appleSpring } from '@/lib/motion';

export interface ButtonProps
  extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'navy' | 'secondary' | 'destructive' | 'ghost' | 'emergency';
  size?: 'default' | 'sm' | 'lg' | 'emergency';
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'default',
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 ' +
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action focus-visible:ring-offset-2 ' +
      'disabled:pointer-events-none disabled:opacity-50 select-none';

    const variants = {
      primary:
        'bg-[#0D9488] text-white shadow-sm hover:bg-[#0F766E] active:bg-[#115E59]',
      navy:
        'bg-[#0F172A] text-white shadow-sm hover:bg-slate-800 active:bg-slate-950',
      secondary:
        'bg-white text-[#0F172A] border border-slate-200 shadow-xs hover:border-[#0D9488]/40 hover:text-[#0F766E] active:bg-slate-50',
      destructive:
        'bg-[#F43F5E] text-white shadow-sm hover:bg-[#E11D48] active:bg-[#BE123C]',
      ghost:
        'bg-transparent text-[#0F172A] hover:bg-slate-900/5 active:bg-slate-900/10',
      emergency:
        'bg-[#F43F5E] text-white font-extrabold text-lg shadow-sm hover:bg-[#E11D48] active:bg-[#BE123C]',
    };

    const sizes = {
      default: 'h-[44px] min-h-[44px] px-5 py-2 text-sm',
      sm: 'h-[44px] min-h-[44px] px-3.5 py-1 text-xs',
      lg: 'h-[50px] min-h-[50px] px-6 py-3 text-base',
      emergency: 'h-[56px] min-h-[56px] px-8 py-3.5 text-lg w-full',
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        whileHover={disabled || isLoading ? undefined : { scale: 1.015 }}
        whileTap={disabled || isLoading ? undefined : { scale: 0.98 }}
        transition={appleSpring}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
        )}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
