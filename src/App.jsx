import { MotionConfig } from 'motion/react';
import AnnouncementBar from './components/AnnouncementBar.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import SignatureFavourites from './components/SignatureFavourites.jsx';
import MenuSection from './components/MenuSection.jsx';
import StorySection from './components/StorySection.jsx';
import Gallery from './components/Gallery.jsx';
import VisitSection from './components/VisitSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    // reducedMotion="user" makes Motion respect the OS "reduce motion" setting.
    <MotionConfig reducedMotion="user">
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <SignatureFavourites />
        <MenuSection />
        <StorySection />
        <Gallery />
        <VisitSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
