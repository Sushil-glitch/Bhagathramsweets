import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Photo from './Photo.jsx';
import Lightbox from './Lightbox.jsx';
import { galleryItems } from '../data/gallery.js';
import { fadeUp, stagger, viewOnce } from '../motionPresets.js';

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? i : (i + dir + galleryItems.length) % galleryItems.length)),
    [],
  );

  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading id="gallery-title" eyebrow="Food gallery" title="A Feast for the Eyes">
          Sweets, snacks and chaats, in close-up.
        </SectionHeading>

        <motion.div className="gallery__grid" variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewOnce}>
          {galleryItems.map((g, i) => (
            <motion.button
              key={g.id}
              type="button"
              variants={fadeUp}
              className={`gallery__item${g.span === 'tall' ? ' gallery__item--tall' : ''}${
                g.span === 'wide' ? ' gallery__item--wide' : ''
              }`}
              aria-label={`Open image: ${g.caption}`}
              onClick={() => setOpenIndex(i)}
            >
              <Photo image={g.image} sizes="(min-width: 760px) 25vw, 50vw" />
              <span className="gallery__overlay" aria-hidden="true">
                <span>{g.caption}</span>
                <Maximize2 size={18} />
              </span>
            </motion.button>
          ))}
        </motion.div>

        <p className="gallery__note">
          Illustrative demo photography, not images of the shop or its food. Photo credits are listed in the footer.
        </p>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox items={galleryItems} index={openIndex} onClose={close} onNavigate={navigate} />
        )}
      </AnimatePresence>
    </section>
  );
}
