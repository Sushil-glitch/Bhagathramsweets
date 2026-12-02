// Business configuration. Everything marked UNVERIFIED must be confirmed by the owner before launch.

const lat = 12.9818128;
const lng = 77.6096459;

export const business = {
  name: 'Bhagathram Sweets, Chaats & Fast Foods',
  wordmark: 'BHAGATHRAM',
  descriptor: 'SWEETS • CHAATS • FAST FOODS',

  // Proposed marketing copy, not an official slogan. Easy to replace.
  tagline: 'A Taste of Tradition. A Legacy of Flavour.',
  announcement: 'Traditional sweets • Fresh snacks • Chaats & more',

  address: {
    lines: ['174/1-14, Commercial Street', 'Tasker Town, Shivaji Nagar', 'Bengaluru, Karnataka 560001, India'],
    oneLine: '174/1-14, Commercial Street, Tasker Town, Shivaji Nagar, Bengaluru, Karnataka 560001, India',
  },

  location: {
    lat,
    lng,
    // Opens directions in Google Maps for the supplied coordinates.
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
    viewUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    embedUrl: `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`,
  },

  // UNVERIFIED: public listings show inconsistent numbers. Leave blank until confirmed.
  // Format example: '+91 98765 43210'
  phone: '',

  // UNVERIFIED: hours vary across listings. Leave blank to hide the hours block.
  // Example: [{ days: 'Mon – Sun', time: '9:00 am – 10:00 pm' }]
  hours: [],

  // Add only confirmed URLs. Empty values are hidden.
  social: {
    instagram: '',
    facebook: '',
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'visit', label: 'Visit Us' },
];
