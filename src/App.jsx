import React from 'react';
import { Navbar } from './components/Navbar';
import { FloatingPetals } from './components/FloatingPetals';
import { RomanticCursor } from './components/RomanticCursor';
import { HeroSection } from './components/HeroSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { SpecialReasonsSection } from './components/SpecialReasonsSection';
import { LetterSection } from './components/LetterSection';
import { MemoryLaneSection } from './components/MemoryLaneSection';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { Footer } from './components/Footer';

function App() {
  const handleOpenSurprise = () => {
    const gallery = document.getElementById('gallery');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-cream-50 text-burgundy-dark font-sans selection:bg-rose-200 selection:text-burgundy-deep">
      {/* Interactive Custom Cursor */}
      <RomanticCursor />

      {/* Fluttering Rose Petals Canvas Background */}
      <FloatingPetals />

      {/* Floating Header with Music Controller */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        {/* 1. Introduction Screen */}
        <HeroSection onOpenSurprise={handleOpenSurprise} />

        {/* 2. Her Photo Gallery with Lightbox */}
        <PhotoGallerySection />

        {/* 3. 15 Reasons Why You Are Special */}
        <SpecialReasonsSection />

        {/* 4. My Letter to You in Animated Wax Envelope */}
        <LetterSection />

        {/* 5. Our Memory Lane Vertical Timeline */}
        <MemoryLaneSection />

        {/* 6. Birthday Cake Surprise with Interactive Candles & Confetti */}
        <BirthdayCakeSection />

        {/* 7. Final Surprise with Starry Sky & Birthday Vow */}
        <FinalSurpriseSection />
      </main>

      {/* Romantic Footer */}
      <Footer />
    </div>
  );
}

export default App;
