// =====================================================================
// MENU DATA: DEMO CONTENT. THE OWNER MUST VERIFY EVERYTHING BELOW.
// Item names come from public listings and are a starting point only.
// Descriptions are generic category wording, not claims about recipes.
// No prices are assumed. Add `price: 'Rs. 000'` only when confirmed;
// items without a price simply show no price.
// Availability, portion sizes, ingredients and allergens are NOT stated.
// =====================================================================
import { images } from './images.js';

export const categories = [
  { id: 'sweets', label: 'Sweets & Bengali', color: '#E8801F', textOnColor: '#FFFFFF' },
  { id: 'namkeens', label: 'Namkeens', color: '#F4B63A', textOnColor: '#292321' },
  { id: 'snacks', label: 'Snacks', color: '#C8456F', textOnColor: '#FFFFFF' },
  { id: 'chaats', label: 'Chaats', color: '#6E913D', textOnColor: '#FFFFFF' },
  { id: 'bhature', label: 'Bhature, Pav & Kulcha', color: '#12636B', textOnColor: '#FFFFFF' },
  { id: 'thalis', label: 'Thalis & Meals', color: '#5B1725', textOnColor: '#F8F2E8' },
  { id: 'combos', label: 'Combos', color: '#C96114', textOnColor: '#FFFFFF' },
  { id: 'beverages', label: 'Beverages', color: '#0C4A50', textOnColor: '#FFFFFF' },
  { id: 'hampers', label: 'Gift Hampers', color: '#B5893E', textOnColor: '#FFFFFF' },
];

export const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));

export const menuItems = [
  // Sweets & Bengali
  { id: 's1', category: 'sweets', name: 'Gulab Jamoon', description: 'A classic Indian milk sweet in syrup.', image: null },
  { id: 's2', category: 'sweets', name: 'Jalebi', description: 'Crisp spirals soaked in sweet syrup.', image: images.jalebi },
  { id: 's3', category: 'sweets', name: 'Chandrakala', description: 'A traditional festive sweet.', image: null },
  { id: 's4', category: 'sweets', name: 'Ghee Laddu', description: 'Round laddus, a mithai staple.', image: images.ladoo },
  { id: 's5', category: 'sweets', name: 'Ghee Mysore Pak', description: 'A South Indian sweet associated with Karnataka.', image: null },
  { id: 's6', category: 'sweets', name: 'Soan Papdi', description: 'Light, flaky sweet strands.', image: null },
  { id: 's7', category: 'sweets', name: 'Kalakand', description: 'A milk-based sweet.', image: null },
  { id: 's8', category: 'sweets', name: 'Kaju Katli', description: 'The familiar diamond-shaped cashew sweet.', image: null },
  { id: 's9', category: 'sweets', name: 'Rasmalai', description: 'A Bengali-style milk dessert.', image: images.rasmalai },

  // Namkeens
  { id: 'n1', category: 'namkeens', name: 'Regular Mixture', description: 'A crunchy savoury snack mix.', image: null },

  // Snacks
  { id: 'k1', category: 'snacks', name: 'Mini Samosa', description: 'A crisp, savoury fried favourite.', image: images.samosa },
  { id: 'k2', category: 'snacks', name: 'Kachori', description: 'A flaky, savoury fried snack.', image: null },
  { id: 'k3', category: 'snacks', name: 'Vada Pav', description: 'A popular street-food snack in a pav.', image: null },

  // Chaats
  { id: 'c1', category: 'chaats', name: 'Pani Puri', description: 'Crisp shells served with tangy water.', image: images.chaat },
  { id: 'c2', category: 'chaats', name: 'Masala Puri', description: 'A chaat-style plate of puri.', image: null },
  { id: 'c3', category: 'chaats', name: 'Dahi Puri', description: 'Puri topped with curd and chutneys.', image: null },
  { id: 'c4', category: 'chaats', name: 'Papdi Chaat', description: 'Crisp papdi with classic chaat toppings.', image: images.papriChaat },

  // Bhature, Pav & Kulcha
  { id: 'b1', category: 'bhature', name: 'Pav Bhaji', description: 'Spiced vegetable mash served with pav.', image: images.pavBhaji },
  { id: 'b2', category: 'bhature', name: 'Chole Kulcha', description: 'Chole served with kulcha.', image: null },
  { id: 'b3', category: 'bhature', name: 'Channa Bhatura', description: 'Chana served with fluffy bhatura.', image: null },

  // Beverages
  { id: 'v1', category: 'beverages', name: 'Lassi', description: 'A chilled yogurt-based drink.', image: null },

  // Thalis & Meals, Combos, Gift Hampers: no items listed yet. Owner to supply.
];
