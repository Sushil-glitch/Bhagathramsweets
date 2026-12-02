import { business, navLinks } from '../data/business.js';
import { imageCredits } from '../data/images.js';

export default function Footer() {
  const year = new Date().getFullYear();
  const hasPhone = Boolean(business.phone?.trim());
  const hasInsta = Boolean(business.social?.instagram?.trim());
  const hasFb = Boolean(business.social?.facebook?.trim());

  return (
    <footer className="footer section-dark" data-nav-theme="dark">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-wordmark">{business.wordmark}</div>
            <p className="footer-desc">
              {business.name} — traditional Indian sweets, savoury snacks and chaats on Commercial Street, Bengaluru.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Visit &amp; Contact</h3>
            <p className="footer-address">{business.address.oneLine}</p>
            <ul className="footer-links">
              <li>
                <a href={business.location.directionsUrl} target="_blank" rel="noopener noreferrer">
                  Get Directions on Google Maps
                </a>
              </li>
              {hasPhone && (
                <li>
                  <a href={`tel:${business.phone.replace(/\s+/g, '')}`}>{business.phone}</a>
                </li>
              )}
              {hasInsta && (
                <li>
                  <a href={business.social.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </li>
              )}
              {hasFb && (
                <li>
                  <a href={business.social.facebook} target="_blank" rel="noopener noreferrer">
                    Facebook
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <details className="footer-credits">
          <summary>Photo credits (demo imagery)</summary>
          <ul>
            {imageCredits.map((credit, idx) => (
              <li key={idx}>{credit}</li>
            ))}
          </ul>
        </details>

        <div className="footer-bottom">
          <span>
            &copy; {year} {business.name}. All rights reserved.
          </span>
          <span>Frontend demonstration site.</span>
        </div>
      </div>
    </footer>
  );
}
