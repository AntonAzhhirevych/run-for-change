import { Button as KobalteButton } from '@kobalte/core/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { splitProps, type JSXElement } from 'solid-js';
import type { JSX } from 'solid-js/jsx-runtime';

// This button is used for the register button in the register form and the navigation button in the navigation component
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-semibold border-none rounded-2xl  transition-all duration-200 ease-out no-underline outline-none uppercase focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2 disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary-500 text-neutral-700 hover:bg-primary-600 hover:text-neutral-900',
        secondary: 'bg-neutral-800 text-primary-700 hover:bg-neutral-900 hover:text-primary-800',
        outline: 'bg-transparent border-2 border-current hover:bg-neutral-50',
      },
      size: {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
        xl: 'px-10 py-5 text-xl',
      },
      fullWidth: {
        true: 'w-full',
      },
      loading: {
        true: 'relative pointer-events-none after:content-[""] after:absolute after:w-4 after:h-4 after:border-2 after:border-transparent after:border-t-current after:rounded-full after:animate-spin',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

// Button props interface
export interface ButtonProps
  extends VariantProps<typeof buttonVariants>,
    Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  children?: JSXElement;
  disabled?: boolean;
  class?: string;
}

// Reusable Button component
export default function Button(props: ButtonProps) {
  const [local, variants, others] = splitProps(
    props,
    ['children', 'class', 'disabled'],
    ['variant', 'size', 'fullWidth', 'loading']
  );

  return (
    <KobalteButton
      class={clsx(buttonVariants(variants), local.class)}
      disabled={local.disabled || variants.loading || undefined}
      {...others}
    >
      {local.children}
    </KobalteButton>
  );
}

