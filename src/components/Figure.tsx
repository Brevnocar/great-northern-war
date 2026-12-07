import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { images, imageSet, imageSrc } from '../data/images';
import Lightbox from './Lightbox';

type Props = {
  imageKey: string;
  caption?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  ratio?: string;
  compact?: boolean;
};

export default function Figure({
  imageKey,
  caption,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 900px',
  priority = false,
  className = '',
  imageClassName = '',
  ratio,
  compact = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const image = images[imageKey];
  if (!image) return null;
  const fallbackWidth = image.widths[Math.min(1, image.widths.length - 1)];

  return (
    <>
      <figure className={`group ${className}`}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative block w-full cursor-zoom-in overflow-hidden border border-gold/20 bg-forest text-left"
          aria-label={`Открыть изображение: ${image.title}`}
          style={ratio ? { aspectRatio: ratio } : undefined}
        >
          <img
            src={imageSrc(imageKey, fallbackWidth)}
            srcSet={imageSet(imageKey)}
            sizes={sizes}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            className={`h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.015] ${imageClassName}`}
          />
          <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center border border-paper/30 bg-ink/55 text-paper/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 size={13} />
          </span>
        </button>
        <figcaption
          className={`mt-3 flex flex-col gap-1 text-[12.5px] leading-relaxed text-paper/55 ${
            compact ? 'sm:text-[12px]' : ''
          }`}
        >
          <span className="text-paper/80">
            {caption ? `${caption} · ` : ''}
            <span className="italic">{image.title}</span>, {image.artist}, {image.date}
          </span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[8.5px] tracking-[0.13em] uppercase">
            <span>{image.place}</span>
            <span className="text-gold/40">/</span>
            <span className="text-gold/65">{image.license}</span>
            <span className="text-gold/40">/</span>
            <a
              href={image.source}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-gold/30 underline-offset-2 hover:text-gold-soft"
            >
              Wikimedia Commons
            </a>
          </span>
        </figcaption>
      </figure>
      <Lightbox imageKey={imageKey} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
