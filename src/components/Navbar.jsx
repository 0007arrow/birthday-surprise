import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music, Heart, Sparkles } from 'lucide-react';
import { romanticAudio } from '../utils/audio';
import { siteConfig } from '../config/siteContent';

/**
 * Floating Romantic Navbar with Music Controller and Section Links
 */
export const Navbar = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showMusicHint, setShowMusicHint] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleMusic = () => {
    const playing = romanticAudio.toggle();
    setIsPlaying(playing);
    setShowMusicHint(false);
  };

  const navLinks = [
    { label: "Our Story", href: "#gallery" },
    { label: "15 Reasons", href: "#reasons" },
    { label: "Love Letter", href: "#letter" },
    { label: "Memory Lane", href: "#timeline" },
    { label: "Birthday Cake", href: "#cake" },
    { label: "Forever", href: "#final" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-4 py-3 md:py-4 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand / Title Badge */}
        <a
          href="#"
          className="flex items-center gap-2 px-4 py-2 rounded-full glass-romantic shadow-romantic border border-rose-200/60 hover:bg-white/90 transition-all duration-300 group"
        >
          <motion.div
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <Heart className="w-4 h-4 text-romantic-600 fill-romantic-500" />
          </motion.div>
          <span className="font-serif italic text-sm md:text-base font-semibold text-burgundy tracking-wide">
            A Little World Made for You
          </span>
        </a>

        {/* Center Navigation Links (Hidden on small mobile) */}
        <nav className="hidden lg:flex items-center gap-1 px-4 py-1.5 rounded-full glass-romantic shadow-sm border border-rose-100">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1 text-xs md:text-sm font-medium text-burgundy-light hover:text-romantic-600 hover:bg-rose-50/80 rounded-full transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Music Controller Pill */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleToggleMusic}
            className={`flex items-center gap-2.5 px-4 py-2 rounded-full border shadow-romantic transition-all duration-300 ${
              isPlaying
                ? 'bg-romantic-600 text-white border-romantic-400 shadow-glow'
                : 'glass-romantic text-burgundy border-rose-200/80 hover:bg-white/90'
            }`}
            title={isPlaying ? "Pause Romantic Music" : "Play Romantic Music"}
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-4 h-4 animate-pulse" />
                <span className="text-xs md:text-sm font-medium flex items-center gap-1.5">
                  Playing Music
                  <span className="flex gap-0.5 items-end h-3">
                    <span className="w-1 bg-white rounded-full animate-[bounce_1s_infinite_100ms] h-3"></span>
                    <span className="w-1 bg-white rounded-full animate-[bounce_1s_infinite_300ms] h-2"></span>
                    <span className="w-1 bg-white rounded-full animate-[bounce_1s_infinite_200ms] h-2.5"></span>
                  </span>
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-romantic-500" />
                <span className="text-xs md:text-sm font-medium">Play Music</span>
                <Sparkles className="w-3.5 h-3.5 text-romantic-400" />
              </>
            )}
          </motion.button>

          {/* Interactive Tooltip Hint on first visit */}
          <AnimatePresence>
            {showMusicHint && !isPlaying && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.3 }}
                className="absolute top-full mt-2 right-0 w-48 p-2.5 rounded-xl glass-romantic shadow-romantic border border-rose-200 text-center"
              >
                <p className="text-xs text-burgundy font-medium leading-tight">
                  🎶 Tap to play your sweet birthday piano melody
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
};
