import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ease } from '../motionPresets.js';

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const item = items[index];
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onNavigate(-1);
      else if (e.key === 'ArrowRight') onNavigate(1);
      else if (e.key === 'Tab') {
        const f = dialogRef.current?.querySelectorAll('button');
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose, onNavigate]);

  return (
    <motion.div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.caption}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease }}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" className="lightbox__btn lightbox__close" aria-label="Close image" onClick={onClose}>
        <X size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="lightbox__btn lightbox__prev"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(-1);
        }}
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="lightbox__btn lightbox__next"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(1);
        }}
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>

      <motion.figure
        key={item.id}
        className="lightbox__figure"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={item.image.src} alt={item.image.alt} />
        <figcaption>
          {item.caption}
          <small>{item.image.credit}</small>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}
