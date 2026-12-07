import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { images, imageSet, imageSrc } from '../data/images';

type Props = {
  imageKey: string;
  open: boolean;
  onClose: () => void;
};

export default function Lightbox({ imageKey, open, onClose }: Props) {
  const image = images[imageKey];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!image) return null;
  const largest = image.widths[image.widths.length - 1];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col bg-ink/97 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
          onClick={onClose}
        >
          <div className="flex items-center justify-between border-b border-gold/20 px-4 py-3 md:px-8">
            <div className="min-w-0">
              <p className="truncate font-display text-lg text-paper">{image.title}</p>
              <p className="truncate font-mono text-[9px] tracking-[0.16em] text-gold/70 uppercase">
                {image.artist} · {image.date}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="ml-4 flex h-10 w-10 flex-none items-center justify-center border border-gold/30 text-gold-soft transition-colors hover:bg-gold/10"
              aria-label="Закрыть изображение"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="flex flex-1 items-center justify-center overflow-auto p-3 md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <motion.img
              key={imageKey}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={imageSrc(imageKey, largest)}
              srcSet={imageSet(imageKey)}
              sizes="96vw"
              alt={image.alt}
              className="max-h-[76vh] w-auto max-w-full object-contain shadow-2xl"
            />
          </div>

          <div className="border-t border-gold/20 px-4 py-3 md:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl text-sm leading-relaxed text-paper/70">
                {image.place}. {image.note ?? ''}
              </p>
              <a
                href={image.source}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex flex-none items-center gap-2 font-mono text-[9px] tracking-[0.15em] text-gold-soft uppercase hover:text-paper"
              >
                Wikimedia Commons
                <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
