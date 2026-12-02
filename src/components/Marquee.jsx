import { menuItems } from '../data/menu.js';

const names = menuItems.map((item) => item.name);

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true" data-nav-theme="light">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group">
            {names.map((name, idx) => (
              <span key={`${dup}-${idx}`} className="marquee-group-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '1.75rem' }}>
                <span className="marquee-item">{name}</span>
                <span className="marquee-dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
