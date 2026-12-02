// =====================================================================
// MENU DATA: DEMO CONTENT. THE OWNER MUST VERIFY EVERYTHING BELOW.
// Item names come from public listings and are a starting point only.
// Descriptions are generic category wording, not claims about recipes.
// No prices are assumed. Add `price: 'Rs. 000'` only when confirmed;
// items without a price simply show no price.
// Availability, portion sizes, ingredients and allergens are NOT stated.
// =====================================================================

export const categories = [
  { id: 'sweets', label: 'Sweets & Bengali' },
  { id: 'namkeens', label: 'Namkeens' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'chaats', label: 'Chaats' },
  { id: 'bhature', label: 'Bhature, Pav & Kulcha' },
  { id: 'thalis', label: 'Thalis & Meals' },
  { id: 'combos', label: 'Combos' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'hampers', label: 'Gift Hampers' },
];

export const menuItems = [
  // Sweets & Bengali
  { id: 's1', category: 'sweets', name: 'Gulab Jamoon', description: 'A classic Indian milk sweet in syrup.' },
  { id: 's2', category: 'sweets', name: 'Jalebi', description: 'Crisp spirals soaked in sweet syrup.' },
  { id: 's3', category: 'sweets', name: 'Chandrakala', description: 'A traditional festive sweet.' },
  { id: 's4', category: 'sweets', name: 'Ghee Laddu', description: 'Round laddus, a mithai staple.' },
  { id: 's5', category: 'sweets', name: 'Ghee Mysore Pak', description: 'A South Indian sweet associated with Karnataka.' },
  { id: 's6', category: 'sweets', name: 'Soan Papdi', description: 'Light, flaky sweet strands.' },
  { id: 's7', category: 'sweets', name: 'Kalakand', description: 'A milk-based sweet.' },
  { id: 's8', category: 'sweets', name: 'Kaju Katli', description: 'The familiar diamond-shaped cashew sweet.' },
  { id: 's9', category: 'sweets', name: 'Rasmalai', description: 'A Bengali-style milk dessert.' },

  // Namkeens
  { id: 'n1', category: 'namkeens', name: 'Regular Mixture', description: 'A crunchy savoury snack mix.' },

  // Snacks
  { id: 'k1', category: 'snacks', name: 'Mini Samosa', description: 'A crisp, savoury fried favourite.' },
  { id: 'k2', category: 'snacks', name: 'Kachori', description: 'A flaky, savoury fried snack.' },
  { id: 'k3', category: 'snacks', name: 'Vada Pav', description: 'A popular street-food snack in a pav.' },

  // Chaats
  { id: 'c1', category: 'chaats', name: 'Pani Puri', description: 'Crisp shells served with tangy water.' },
  { id: 'c2', category: 'chaats', name: 'Masala Puri', description: 'A chaat-style plate of puri.' },
  { id: 'c3', category: 'chaats', name: 'Dahi Puri', description: 'Puri topped with curd and chutneys.' },
  { id: 'c4', category: 'chaats', name: 'Papdi Chaat', description: 'Crisp papdi with classic chaat toppings.' },

  // Bhature, Pav & Kulcha
  { id: 'b1', category: 'bhature', name: 'Pav Bhaji', description: 'Spiced vegetable mash served with pav.' },
  { id: 'b2', category: 'bhature', name: 'Chole Kulcha', description: 'Chole served with kulcha.' },
  { id: 'b3', category: 'bhature', name: 'Channa Bhatura', description: 'Chana served with fluffy bhatura.' },

  // Beverages
  { id: 'v1', category: 'beverages', name: 'Lassi', description: 'A chilled yogurt-based drink.' },

  // Thalis & Meals, Combos, Gift Hampers: no items listed yet. Owner to supply.
];
