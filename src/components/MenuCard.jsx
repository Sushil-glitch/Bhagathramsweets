import { motion } from 'motion/react';
import { ease } from '../motionPresets.js';

// Price is shown only when the owner has supplied one in menu.js.
export default function MenuCard({ item, categoryLabel, showCategory }) {
  return (
    <motion.li
      className="menu-item"
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease }}
    >
      <h3>{item.name}</h3>
      {item.price && <span className="menu-item__price">{item.price}</span>}
      {showCategory && <span className="menu-item__cat">{categoryLabel}</span>}
      {item.description && <p>{item.description}</p>}
    </motion.li>
  );
}
