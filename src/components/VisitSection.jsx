import { motion } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';
import { business } from '../data/business.js';
import { ease, fadeUp, stagger, viewOnce } from '../motionPresets.js';

export default function VisitSection() {
  const { address, location, phone, hours } = business;
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null;

  return (
    <section id="visit" className="section visit" aria-labelledby="visit-title">
      <div className="container visit__grid">
        <motion.div className="visit__info" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewOnce}>
          <motion.span className="eyebrow" variants={fadeUp}>
            Visit us
          </motion.span>
          <motion.h2 id="visit-title" variants={fadeUp}>
            Come Hungry. Leave Happy.
          </motion.h2>
          <motion.div variants={fadeUp}>
            <address className="visit__address">
              {address.lines.map((l) => (
                <span key={l} style={{ display: 'block' }}>
                  {l}
                </span>
              ))}
            </address>
          </motion.div>

          {/* Hours block only renders once the owner supplies confirmed hours. */}
          {hours.length > 0 && (
            <motion.div className="visit__block" variants={fadeUp}>
              <h3>Opening hours</h3>
              <ul className="visit__hours">
                {hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          <motion.div className="visit__actions" variants={fadeUp}>
            <motion.a
              className="btn btn--primary"
              href={location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <MapPin size={16} aria-hidden="true" /> Get Directions
            </motion.a>
            {phoneHref && (
              <motion.a className="btn btn--ghost" href={phoneHref} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Phone size={16} aria-hidden="true" /> Call the Shop
              </motion.a>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          className="visit__map"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewOnce}
          transition={{ duration: 0.7, ease }}
        >
          <iframe
            title="Map showing the location of Bhagathram Sweets on Commercial Street, Bengaluru"
            src={location.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
