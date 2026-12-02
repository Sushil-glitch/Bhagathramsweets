import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { business } from '../data/business.js';
import { images } from '../data/images.js';
import { ease } from '../motionPresets.js';

const headlineWords = [
  { text: 'Tradition,', accent: false },
  { text: 'Served', accent: false },
  { text: 'with', accent: false },
  { text: 'Every', accent: true },
  { text: 'Bite.', accent: true },
];

const polaroids = [
  {
    id: 'p1',
    image: images.jalebi,
    label: 'Jalebi',
    className: 'polaroid-tl',
    depth: 22,
    rotate: -5,
    bobDuration: 6.2,
  },
  {
    id: 'p2',
    image: images.samosa,
    label: 'Samosa',
    className: 'polaroid-bl',
    depth: 32,
    rotate: 4,
    bobDuration: 7.4,
  },
  {
    id: 'p3',
    image: images.chaat,
    label: 'Pani Puri',
    className: 'polaroid-tr',
    depth: 26,
    rotate: 5,
    bobDuration: 6.8,
  },
  {
    id: 'p4',
    image: images.papriChaat,
    label: 'Papdi Chaat',
    className: 'polaroid-br',
    depth: 36,
    rotate: -4,
    bobDuration: 7.8,
  },
];

function PolaroidCard({ item, mouseX, mouseY }) {
  const x = useTransform(mouseX, [-0.5, 0.5], [-item.depth, item.depth]);
  const y = useTransform(mouseY, [-0.5, 0.5], [-item.depth * 0.8, item.depth * 0.8]);

  return (
    <motion.div
      className={`polaroid-card ${item.className}`}
      style={{ x, y, rotate: item.rotate }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.35, ease }}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: item.bobDuration,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          loading="eager"
        />
        <span className="polaroid-caption">{item.label}</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 90, damping: 20, mass: 0.6 });
  const mouseY = useSpring(rawY, { stiffness: 90, damping: 20, mass: 0.6 });

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      data-nav-theme="dark"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Full-bleed background photo with slow settle-zoom */}
      <motion.div
        className="hero-bg"
        initial={{ scale: 1.09 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease }}
      >
        <img
          src={images.ladoo.src}
          alt={images.ladoo.alt}
          width={images.ladoo.width}
          height={images.ladoo.height}
          loading="eager"
          decoding="sync"
        />
      </motion.div>

      <div className="hero-veil" aria-hidden="true" />

      {/* Slowly rotating rangoli SVG behind headline */}
      <div className="hero-rangoli" aria-hidden="true">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.6">
          <circle cx="100" cy="100" r="88" strokeDasharray="3 4" />
          <circle cx="100" cy="100" r="68" />
          <circle cx="100" cy="100" r="44" strokeDasharray="2 3" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 100 100)`}>
              <ellipse cx="100" cy="100" rx="84" ry="26" />
              <line x1="12" y1="100" x2="188" y2="100" strokeOpacity="0.5" />
            </g>
          ))}
        </svg>
      </div>

      {/* Centred Hero Content */}
      <div className="hero-content">
        <motion.span
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease }}
        >
          THE ART OF INDIAN MITHAI
        </motion.span>

        <h1 className="hero-title">
          {headlineWords.map((word, idx) => (
            <span key={idx} className="hero-word-mask">
              <motion.span
                className={`hero-word ${word.accent ? 'hero-word-accent' : ''}`}
                initial={{ y: '115%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.65, delay: 0.16 + idx * 0.08, ease }}
              >
                {word.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52, ease }}
        >
          Traditional Indian sweets, crisp savoury snacks and street-style chaats in the heart of Commercial Street, Shivaji Nagar, Bengaluru.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.62, ease }}
        >
          <a href="#menu" className="btn btn-primary">
            Explore Our Menu
            <ArrowRight size={17} />
          </a>
          <a href="#visit" className="btn btn-outline-light">
            <MapPin size={17} />
            Find Our Store
          </a>
        </motion.div>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.75, ease }}
        >
          {business.tagline}
        </motion.p>
      </div>

      {/* 4 floating polaroid-style photo cards */}
      <div className="hero-polaroids" aria-hidden="true">
        {polaroids.map((item) => (
          <PolaroidCard key={item.id} item={item} mouseX={mouseX} mouseY={mouseY} />
        ))}
      </div>

      {/* Rotating circular seal (desktop only) */}
      <div className="hero-seal" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs>
            <path
              id="sealCircle"
              d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            />
          </defs>
          <text fill="currentColor" fontSize="9.2" fontWeight="600" letterSpacing="2.6">
            <textPath href="#sealCircle">SWEETS • CHAATS • FAST FOODS • </textPath>
          </text>
          <circle cx="60" cy="60" r="6" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
}
