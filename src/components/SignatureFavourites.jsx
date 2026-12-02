import { motion } from 'motion/react';
import SectionHeading from './SectionHeading.jsx';
import Photo from './Photo.jsx';
import { images } from '../data/images.js';
import { fadeUp, stagger, viewOnce } from '../motionPresets.js';

// "Signature favourites" is a proposed label, not a bestseller claim. Rename freely.
const favourites = [
  { name: 'Gulab Jamun', category: 'Sweets', image: images.gulabJamun, text: 'Soft, syrup-soaked and made for sharing.', menuQuery: 'Gulab' },
  { name: 'Jalebi', category: 'Sweets', image: images.jalebi, text: 'Golden spirals with a crisp bite and sweet finish.', menuQuery: 'Jalebi' },
  { name: 'Kaju Katli', category: 'Sweets', image: images.kajuKatli, text: 'Smooth, elegant and a gifting classic.', menuQuery: 'Kaju' },
  { name: 'Ghee Mysore Pak', category: 'Sweets', image: images.mysorePak, text: 'A rich South Indian favourite.', menuQuery: 'Mysore' },
  { name: 'Samosa', category: 'Snacks', image: images.samosa, text: 'Crisp, savoury and always welcome with chai.', menuQuery: 'Samosa' },
  { name: 'Pani Puri', category: 'Chaats', image: images.chaat, text: 'Crunch, tang and spice in a single bite.', menuQuery: 'Pani' },
];

export default function SignatureFavourites() {
  return (
    <section className="section favourites" aria-labelledby="fav-title">
      <div className="container">
        <SectionHeading id="fav-title" eyebrow="Signature favourites" title="Made for Every Craving">
          A few familiar names from the counter, from festive mithai to everyday chaat.
        </SectionHeading>
        <motion.div
          className="fav-grid"
          variants={stagger(0.09)}
          initial="hidden"
          whileInView="show"
          viewport={viewOnce}
        >
          {favourites.map((f) => (
            <motion.a
              key={f.name}
              href="#menu"
              className={`fav-tile${f.image.src ? '' : ' fav-tile--empty'}`}
              variants={fadeUp}
              aria-label={`${f.name}, see in menu`}
              onClick={() => window.dispatchEvent(new CustomEvent('menu:search', { detail: f.menuQuery }))}
            >
              <Photo image={f.image} sizes="(min-width: 1000px) 30vw, (min-width: 640px) 45vw, 92vw" />
              <div className="fav-tile__body">
                <span className="fav-tile__cat">{f.category}</span>
                <h3>{f.name}</h3>
                <p>{f.text}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
