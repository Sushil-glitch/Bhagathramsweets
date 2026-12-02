import { motion } from 'motion/react';
import Photo from './Photo.jsx';
import { images } from '../data/images.js';
import { business } from '../data/business.js';
import { ease } from '../motionPresets.js';

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <motion.div
          className="hero__copy"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
        >
          <motion.span className="eyebrow" variants={item}>
            The Art of Indian Mithai
          </motion.span>
          <motion.h1 id="hero-title" variants={item}>
            Tradition, Served with <em>Every Bite.</em>
          </motion.h1>
          <motion.p variants={item}>
            From timeless Indian sweets to flavour-packed chaats and comforting favourites, discover a little taste of
            tradition at Bhagathram.
          </motion.p>
          <motion.div className="hero__actions" variants={item}>
            <motion.a href="#menu" className="btn btn--gold" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              Explore Our Menu
            </motion.a>
            <motion.a href="#visit" className="btn btn--ghost" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              Find Our Store
            </motion.a>
          </motion.div>
          <motion.p className="hero__tagline" variants={item}>
            {business.tagline}
          </motion.p>
        </motion.div>

        <motion.div
          className="hero__media"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
        >
          <Photo image={images.ladoo} className="hero__photo" eager sizes="(min-width: 900px) 45vw, 92vw" />
          <div className="hero__badge">
            Sweets, snacks &amp; chaats
            <small>Shivaji Nagar, Bengaluru</small>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
