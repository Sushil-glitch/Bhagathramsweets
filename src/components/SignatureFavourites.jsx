import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Photo from './Photo.jsx';
import { images } from '../data/images.js';
import { fadeUp, stagger, viewOnce } from '../motionPresets.js';

const favourites = [
  {
    id: 'fav-gulab',
    name: 'Gulab Jamun',
    searchQuery: 'Gulab Jamoon',
    category: 'Sweets & Bengali',
    description: 'Soft milk-solid dumplings steeped in fragrant sugar syrup.',
    image: images.gulabJamun,
    accent: '#C8456F',
    chipText: '#FFFFFF',
  },
  {
    id: 'fav-jalebi',
    name: 'Jalebi',
    searchQuery: 'Jalebi',
    category: 'Sweets & Bengali',
    description: 'Crisp golden spirals soaked in warm, sweet syrup.',
    image: images.jalebi,
    accent: '#E8801F',
    chipText: '#FFFFFF',
  },
  {
    id: 'fav-kaju',
    name: 'Kaju Katli',
    searchQuery: 'Kaju Katli',
    category: 'Sweets & Bengali',
    description: 'Smooth, diamond-cut cashew fudge with delicate richness.',
    image: images.kajuKatli,
    accent: '#C49A55',
    chipText: '#292321',
  },
  {
    id: 'fav-mysore',
    name: 'Ghee Mysore Pak',
    searchQuery: 'Ghee Mysore Pak',
    category: 'Sweets & Bengali',
    description: 'A classic South Indian gram-flour sweet associated with Karnataka.',
    image: images.mysorePak,
    accent: '#F4B63A',
    chipText: '#292321',
  },
  {
    id: 'fav-samosa',
    name: 'Samosa',
    searchQuery: 'Mini Samosa',
    category: 'Snacks',
    description: 'Flaky, golden pastry triangles with a spiced savoury filling.',
    image: images.samosa,
    accent: '#12636B',
    chipText: '#FFFFFF',
  },
  {
    id: 'fav-panipuri',
    name: 'Pani Puri',
    searchQuery: 'Pani Puri',
    category: 'Chaats',
    description: 'Crisp hollow puris served with spiced potato and tangy water.',
    image: images.chaat,
    accent: '#6E913D',
    chipText: '#FFFFFF',
  },
];

export default function SignatureFavourites({ onSelectFavourite }) {
  return (
    <section id="favourites" className="section favourites-section" data-nav-theme="light">
      <div
        className="blob"
        style={{
          width: 340,
          height: 340,
          background: 'rgba(244, 182, 58, 0.35)',
          top: '-60px',
          right: '-80px',
        }}
        aria-hidden="true"
      />
      <div className="container">
        <SectionHeading
          eyebrow="Signature Favourites"
          title="Made for Every Craving"
          subtitle="A proposed selection from our sweets, snacks and chaat counters. Click any tile to jump straight to it in the menu."
        />

        <motion.div
          className="fav-grid"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewOnce}
        >
          {favourites.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              className="fav-card"
              variants={fadeUp}
              style={{
                '--fav-accent': item.accent,
                '--fav-chip-text': item.chipText,
              }}
              onClick={() => onSelectFavourite(item.searchQuery)}
            >
              <div className="fav-media">
                <span className="fav-chip">{item.category}</span>
                <Photo image={item.image} label={item.name} />
              </div>
              <div className="fav-body">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="fav-cue">
                  Find in menu <ArrowRight size={14} />
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
