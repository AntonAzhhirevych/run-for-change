import { Image as KobalteImage } from '@kobalte/core/image';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { splitProps, type JSXElement } from 'solid-js';

const imageVariants = cva('block overflow-hidden relative [&_img]:w-full [&_img]:h-full [&_img]:block', {
  variants: {
    fit: {
      cover: '[&_img]:object-cover',
      contain: '[&_img]:object-contain',
      fill: '[&_img]:object-fill',
      none: '[&_img]:object-none',
    },
    rounded: {
      none: 'rounded-none',
      sm: 'rounded',
      md: 'rounded-lg',
      lg: 'rounded-xl',
      full: 'rounded-full',
    },
    aspectRatio: {
      square: 'aspect-square',
      video: 'aspect-video',
      wide: 'aspect-[21/9]',
      portrait: 'aspect-[3/4]',
      auto: 'aspect-auto',
    },
  },
  defaultVariants: {
    fit: 'cover',
    rounded: 'none',
    aspectRatio: 'auto',
  },
});

export interface ImageProps extends VariantProps<typeof imageVariants> {
  src: string;
  alt: string;
  fallback?: JSXElement;
  class?: string;
  loading?: 'lazy' | 'eager';
}

export default function Image(props: ImageProps) {
  const [local, variants] = splitProps(
    props,
    ['src', 'alt', 'fallback', 'class', 'loading']
  );

  return (
    <KobalteImage class={clsx(imageVariants(variants), local.class)}>
      <KobalteImage.Img 
        src={local.src} 
        alt={local.alt}
        loading={local.loading || 'lazy'}
      />
      {local.fallback && (
        <KobalteImage.Fallback>
          {local.fallback}
        </KobalteImage.Fallback>
      )}
    </KobalteImage>
  );
}


