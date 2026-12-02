import { motion } from 'motion/react';
import SectionHeading from './SectionHeading.jsx';
import Photo from './Photo.jsx';
import { images } from '../data/images.js';
import { fadeUp, stagger, viewOnce } from '../motionPresets.js';

const notes = [
  {
    title: 'Sweets',
    text: 'Classic Indian mithai, Bengali-style milk sweets and festive boxes.',
    color: '#E8801F',
  },
  {
    title: 'Snacks',
    text: 'Crisp savoury favourites, namkeens and warm counter bites.',
    color: '#C8456F',
  },
  {
    title: 'Chaats',
    text: 'Tangy, crunchy street-style plates made for quick stops and gatherings.',
    color: '#6E913D',
  },
];

export default function StorySection() {
  return (
    <section id="story" className="section story-section" data-nav-theme="light">
      <div
        className="blob"
        style={{
          width: 380,
          height: 380,
          background: 'rgba(232, 128, 31, 0.22)',
          bottom: '-100px',
          left: '-90px',
        }}
        aria-hidden="true"
      />
      <div className="container">
        <div className="story-grid">
          <motion.div
            className="story-media-wrap"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewOnce}
          >
            <div className="story-media-offset" aria-hidden="true" />
            <div className="photo-frame story-media">
              <Photo image={images.amriti} />
            </div>
          </motion.div>

          <motion.div
            className="story-copy"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewOnce}
          >
            <SectionHeading
              eyebrow="Our Story"
              title="Good Food. Familiar Flavours. Moments Worth Sharing."
            />

            <motion.p variants={fadeUp}>
              Located on Commercial Street in Shivaji Nagar, Bengaluru, Bhagathram Sweets, Chaats &amp; Fast Foods brings together traditional Indian mithai, savoury snacks and street-style chaats under one roof.
            </motion.p>
            <motion.p variants={fadeUp}>
              Whether you are stopping by for a quick plate of chaat during a shopping walk or picking up a box of sweets for a family celebration, the focus stays on familiar flavours and welcoming counter service.
            </motion.p>

            <motion.div className="story-notes" variants={fadeUp}>
              {notes.map((note) => (
                <div
                  key={note.title}
                  className="story-note"
                  style={{ '--note-color': note.color }}
                >
                  <strong>{note.title}</strong>
                  <span>{note.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
