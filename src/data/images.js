// Central image registry. All images are DEMO imagery, NOT photographs of Bhagathram or its food.
// Replace with owner-approved photos (drop files in /public/images and change `src`) before launch.
//
// Source: Wikimedia Commons, loaded via Special:FilePath at a requested width.
// Licences were read from each file's Commons page. CC BY / CC BY-SA require visible credit,
// which the site shows in the Gallery and Footer (see `credit`). Keep credits if you keep the images.
//
// `src: null` means no verified licensed photo was found. The UI shows a clearly marked
// "photo to be added" slot instead of a wrong picture.

const commons = (file, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=${width}`;

export const images = {
  ladoo: {
    // Hero + gallery. Licence: CC BY 4.0. Author: Eatcha.
    src: commons('Motichoor_ka_Ladoo_-_sweets_of_India.jpg', 1400),
    alt: 'Golden motichoor laddus piled together, a classic Indian sweet',
    credit: 'Motichoor ka Ladoo, by Eatcha, CC BY 4.0, Wikimedia Commons',
    width: 1400,
    height: 1000,
  },
  jalebi: {
    // Licence: CC BY-SA 4.0. Author: Tapas Kumar Halder.
    src: commons('Jalebi-_Kolkata_-_West_Bengal_-_DSC_0011.jpg', 1200),
    alt: 'Freshly fried golden jalebis stacked at a sweet shop',
    credit: 'Jalebi, Kolkata, by Tapas Kumar Halder, CC BY-SA 4.0, Wikimedia Commons',
    width: 1200,
    height: 800,
  },
  chaat: {
    // Licence: CC BY-SA 4.0. Author: Sutapa Pal.
    src: commons('Gol_Guppas-Noida-UP-SP001.jpg', 1200),
    alt: 'A plate of pani puri shells with fillings and tangy water',
    credit: 'Gol Guppas, Noida, by Sutapa Pal, CC BY-SA 4.0, Wikimedia Commons',
    width: 1200,
    height: 800,
  },
  samosa: {
    // Licence: CC BY-SA 4.0. Author: Tapas Kumar Halder.
    src: commons('Samosa_and_Tamoto_Chilli_Ketchup_%E2%80%93_Kolkata.jpg', 1200),
    alt: 'Crisp golden samosas served with chilli ketchup',
    credit: 'Samosa and Tomato Chilli Ketchup, Kolkata, by Tapas Kumar Halder, CC BY-SA 4.0, Wikimedia Commons',
    width: 1200,
    height: 800,
  },
  amriti: {
    // Licence: CC BY-SA 4.0. Author: Tapas Kumar Halder.
    src: commons('Indian_Traditional_Sweet_Amriti_-_kolkata.jpg', 1200),
    alt: 'Amriti, a traditional Bengali syrup-soaked sweet',
    credit: 'Indian Traditional Sweet Amriti, Kolkata, by Tapas Kumar Halder, CC BY-SA 4.0, Wikimedia Commons',
    width: 1200,
    height: 800,
  },
  // No verified licensed photo yet. Add owner photos here.
  gulabJamun: { src: null, alt: 'Gulab jamun (photo to be added)' },
  kajuKatli: { src: null, alt: 'Kaju katli (photo to be added)' },
  mysorePak: { src: null, alt: 'Ghee mysore pak (photo to be added)' },
};

// Unique credits to display on the site.
export const imageCredits = Object.values(images)
  .filter((i) => i.credit)
  .map((i) => i.credit);
