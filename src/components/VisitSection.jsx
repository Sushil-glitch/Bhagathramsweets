import { motion } from 'motion/react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { business } from '../data/business.js';
import { fadeUp, viewOnce } from '../motionPresets.js';

export default function VisitSection() {
  const hasPhone = Boolean(business.phone?.trim());
  const hasHours = Array.isArray(business.hours) && business.hours.length > 0;

  return (
    <section id="visit" className="section visit-section" data-nav-theme="light">
      <div
        className="blob"
        style={{
          width: 360,
          height: 360,
          background: 'rgba(141, 174, 91, 0.28)',
          top: '-80px',
          left: '-80px',
        }}
        aria-hidden="true"
      />
      <div className="container">
        <SectionHeading
          eyebrow="Visit Us"
          title="Find Us on Commercial Street"
          subtitle="Drop in at our Shivaji Nagar store in Bengaluru for sweets, snacks and chaats."
        />

        <div className="visit-grid">
          <motion.div
            className="visit-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewOnce}
          >
            <div className="visit-block">
              <MapPin size={22} className="visit-icon" aria-hidden="true" />
              <div>
                <h3>Address</h3>
                {business.address.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>

            {hasHours && (
              <div className="visit-block">
                <Clock size={22} className="visit-icon" aria-hidden="true" />
                <div>
                  <h3>Opening Hours</h3>
                  {business.hours.map((row, i) => (
                    <p key={i}>
                      <strong>{row.days}:</strong> {row.time}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {hasPhone && (
              <div className="visit-block">
                <Phone size={22} className="visit-icon" aria-hidden="true" />
                <div>
                  <h3>Phone</h3>
                  <p>{business.phone}</p>
                </div>
              </div>
            )}

            <div className="visit-actions">
              <a
                href={business.location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-maroon"
              >
                Get Directions
                <ExternalLink size={16} />
              </a>

              {hasPhone && (
                <a href={`tel:${business.phone.replace(/\s+/g, '')}`} className="btn btn-outline-dark">
                  <Phone size={16} />
                  Call Store
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            className="visit-map-wrap"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewOnce}
          >
            <div className="visit-map-frame-offset" aria-hidden="true" />
            <iframe
              title="Map showing Bhagathram Sweets, Chaats & Fast Foods on Commercial Street, Bengaluru"
              className="visit-map"
              src={business.location.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
