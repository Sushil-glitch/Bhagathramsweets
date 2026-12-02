import { business, navLinks } from '../data/business.js';
import { imageCredits } from '../data/images.js';

export default function Footer() {
  const { phone, social, address } = business;
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null;
  const socials = [
    { label: 'Instagram', url: social.instagram },
    { label: 'Facebook', url: social.facebook },
  ].filter((s) => s.url);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a href="#home" className="brand" aria-label={`${business.wordmark} home`}>
              <span className="brand__word">{business.wordmark}</span>
              <span className="brand__sub">{business.descriptor}</span>
            </a>
            <p className="footer__about">
              Traditional Indian sweets, fresh snacks and chaats in Shivaji Nagar, Bengaluru.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3>Find us</h3>
            <address>
              {address.lines.map((l) => (
                <span key={l} style={{ display: 'block' }}>
                  {l}
                </span>
              ))}
            </address>
            <ul style={{ marginTop: '1rem' }}>
              <li>
                <a href={business.location.directionsUrl} target="_blank" rel="noopener noreferrer">
                  Get directions
                </a>
              </li>
              {phoneHref && (
                <li>
                  <a href={phoneHref}>{phone}</a>
                </li>
              )}
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <details className="footer__credits">
          <summary>Photo credits (demo imagery)</summary>
          <ul>
            {imageCredits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </details>

        <div className="footer__bottom">
          <span>
            &copy; {new Date().getFullYear()} {business.name}
          </span>
          <span>Website demo for presentation</span>
        </div>
      </div>
    </footer>
  );
}
