// Gallery items. DEMO imagery only (see images.js for source and licence of each image).
// Do NOT add customer-uploaded Google Maps photos without the photographer's permission.
// Replace with owner-approved photos before launch. `span` controls the asymmetric grid layout.
import { images } from './images.js';

export const galleryItems = [
  { id: 'g1', image: images.ladoo, caption: 'Motichoor laddus', span: 'tall', accent: '#E8801F' },
  { id: 'g2', image: images.chaat, caption: 'Pani puri', span: 'wide', accent: '#8DAE5B' },
  { id: 'g3', image: images.jalebi, caption: 'Fresh jalebi', span: 'normal', accent: '#F4B63A' },
  { id: 'g4', image: images.samosa, caption: 'Crisp samosas', span: 'normal', accent: '#C8456F' },
  { id: 'g5', image: images.rasmalai, caption: 'Saffron rasmalai', span: 'normal', accent: '#12636B' },
  { id: 'g6', image: images.papriChaat, caption: 'Papdi chaat', span: 'normal', accent: '#E8801F' },
  { id: 'g7', image: images.amriti, caption: 'Syrup-soaked amriti', span: 'wide', accent: '#C49A55' },
];
