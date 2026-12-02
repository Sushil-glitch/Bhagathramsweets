import { motion } from 'motion/react';
import Photo from './Photo.jsx';
import { images } from '../data/images.js';
import { ease, fadeUp, stagger, viewOnce } from '../motionPresets.js';

// Copy is deliberately timeless. No founding year, family history or recipe claims
// until the owner confirms them.
export default function StorySection() {
  return (
    <section id="story" className="section story" aria-labelledby="story-title">
      <div className="container story__grid">
        <motion.div
          className="story__media"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewOnce}
          transition={{ duration: 0.7, ease }}
        >
          <Photo image={images.amriti} className="story__photo" sizes="(min-width: 900px) 45vw, 92vw" />
        </motion.div>

        <motion.div className="story__copy" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewOnce}>
          <motion.span className="eyebrow" variants={fadeUp}>
            Our story
          </motion.span>
          <motion.h2 id="story-title" variants={fadeUp}>
            Good Food. Familiar Flavours. Moments Worth Sharing.
          </motion.h2>
          <motion.p variants={fadeUp}>
            A visit to a traditional sweets and snacks shop is a small ritual. There is the glass counter of mithai, the
            smell of something fresh from the kitchen, and the choice between something sweet, something crisp, or
            both.
          </motion.p>
          <motion.p variants={fadeUp}>
            Bhagathram brings that familiar experience to Shivaji Nagar, with sweets for celebrations, chaats for the
            evening, and comforting favourites for any time you are hungry.
          </motion.p>
          <motion.div className="story__values" variants={fadeUp}>
            <div>
              <strong>Sweets</strong>
              <span>For every occasion</span>
            </div>
            <div>
              <strong>Snacks</strong>
              <span>Crisp and savoury</span>
            </div>
            <div>
              <strong>Chaats</strong>
              <span>Tangy and fresh</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
