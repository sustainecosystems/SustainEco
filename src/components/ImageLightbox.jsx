import React, { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Centred, full-view image overlay.
 *
 * Rendered through a portal on document.body so it is never clipped by a
 * parent's `overflow:hidden` (the project slider relies on that).
 * Closes on backdrop click, the close button, or Escape. Page scrolling is
 * locked while open, and the whole image is shown with `object-contain`
 * so nothing is cropped.
 */
const ImageLightbox = ({ src, alt, caption, onClose }) => {
  const open = Boolean(src);

  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return undefined;

    document.addEventListener('keydown', handleKey);
    // lock scroll without the page jumping as the scrollbar disappears
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open, handleKey]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={alt || 'Image preview'}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 rounded-full bg-white/10 hover:bg-white/25 text-white p-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
          >
            <X className="w-6 h-6" />
          </button>

          <motion.figure
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            // stop clicks on the image itself from closing the overlay
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-full max-w-5xl flex-col items-center cursor-default"
          >
            <img
              src={src}
              alt={alt}
              className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
            {caption && (
              <figcaption className="mt-4 max-w-2xl text-center text-sm sm:text-base text-gray-200">
                {caption}
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default ImageLightbox;
