import { motion } from 'motion/react';
import { fadeUp, stagger, viewOnce } from '../motionPresets.js';

export default function SectionHeading({ eyebrow, title, children, center = false, id }) {
  return (
    <motion.div
      className={`section-heading${center ? ' section-heading--center' : ''}`}
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewOnce}
    >
      <motion.span className="eyebrow" variants={fadeUp}>
        {eyebrow}
      </motion.span>
      <motion.h2 id={id} variants={fadeUp}>
        {title}
      </motion.h2>
      {children && <motion.p variants={fadeUp}>{children}</motion.p>}
    </motion.div>
  );
}
