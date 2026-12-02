import { useEffect } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ease } from '../motionPresets.js';

const CARD_W = 240;
const CARD_H = 235;
const OFFSET = 20;

export default function HoverPreview({ item, color, pointer }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!pointer) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Flip left if near right edge
    let nextX = pointer.x + OFFSET;
    if (nextX + CARD_W > vw - 16) {
      nextX = pointer.x - CARD_W - OFFSET;
    }
    nextX = Math.max(12, Math.min(nextX, vw - CARD_W - 12));

    let nextY = pointer.y - CARD_H * 0.45;
    nextY = Math.max(12, Math.min(nextY, vh - CARD_H - 12));

    rawX.set(nextX);
    rawY.set(nextY);
  }, [pointer, rawX, rawY]);

  return (
    <AnimatePresence>
      {item && pointer && (
        <motion.div
          key={item.id}
          className="hover-preview"
          style={{
            x,
            y,
            '--preview-color': color,
          }}
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.2, ease }}
          aria-hidden="true"
        >
          {item.image?.src ? (
            <div className="hover-preview-media">
              <img src={item.image.src} alt="" width={item.image.width} height={item.image.height} />
            </div>
          ) : (
            <div className="hover-preview-soon">
              <strong>{item.name}</strong>
              <span>Photo coming soon</span>
            </div>
          )}
          <div className="hover-preview-caption">{item.name}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
