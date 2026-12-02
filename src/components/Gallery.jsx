import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import SectionHeading from './SectionHeading.jsx';
import Photo from './Photo.jsx';
import Lightbox from './Lightbox.jsx';
import { galleryItems } from '../data/gallery.js';
import { fadeUp, stagger, viewOnce } from '../motionPresets.js';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const triggerRef = useRef(null);

  const openAt = (idx, e) => {
    triggerRef.current = e.currentTarget;
    setActiveIndex(idx);
  };

  const close = () => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <section id="gallery" className="section section-dark gallery-section" data-nav-theme="dark">
      <div
        className="blob"
        style={{
          width: 400,
          height: 400,
          background: 'rgba(244, 182, 58, 0.16)',
          top: '-80px',
          right: '-100px',
        }}
        aria-hidden="true"
      />
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title="A Taste in Colour"
          subtitle="Illustrative demo imagery of classic Indian sweets, snacks and chaats. Click any photo to open the full view."
        />

        <motion.div
          className="gallery-grid"
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={viewOnce}
        >
          {galleryItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              className={`gallery-item span-${item.span}`}
              style={{ '--tile-accent': item.accent }}
              variants={fadeUp}
              onClick={(e) => openAt(idx, e)}
              aria-label={`View ${item.caption} in lightbox`}
            >
              <Photo image={item.image} label={item.caption} />
              <div className="gallery-overlay">
                <span>{item.caption}</span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        <p className="gallery-note">
          Demo imagery via Wikimedia Commons (CC BY / CC BY-SA). Replace with owner-approved shop photography before launch.
        </p>
      </div>

      <Lightbox
        items={galleryItems}
        activeIndex={activeIndex}
        onClose={close}
        onChange={setActiveIndex}
      />
    </section>
  );
}
