import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import ScrollProgress from './components/ScrollProgress.jsx';
import AnnouncementBar from './components/AnnouncementBar.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import SignatureFavourites from './components/SignatureFavourites.jsx';
import MenuSection from './components/MenuSection.jsx';
import StorySection from './components/StorySection.jsx';
import Gallery from './components/Gallery.jsx';
import VisitSection from './components/VisitSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [menuSearch, setMenuSearch] = useState('');

  const handleSelectFavourite = (query) => {
    setMenuSearch(query);
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    // reducedMotion="user" makes Motion respect the OS "reduce motion" setting.
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <SignatureFavourites onSelectFavourite={handleSelectFavourite} />
        <MenuSection searchQuery={menuSearch} onSearchChange={setMenuSearch} />
        <StorySection />
        <Gallery />
        <VisitSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
