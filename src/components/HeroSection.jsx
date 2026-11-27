import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowDown, Gift } from 'lucide-react';
import { siteConfig } from '../config/siteContent';
import { romanticAudio } from '../utils/audio';

/**
 * SECTION 1: Introduction Screen
 * - Full-screen romantic landing page
 * - Her name with typing animation cycling romantic titles
 * - Animated flowers and floating hearts
 * - Heading: "Happy Birthday, My Favourite Person ❤️"
 * - Subtitle: "Today, the world became more beautiful because you were born."
 * - Button: "Open Your Surprise" smoothly scrolls to Section 2
 */
export const HeroSection = ({ onOpenSurprise }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [nicknameIndex, setNicknameIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const nicknames = [siteConfig.herName, ...siteConfig.nicknames];

  // Typing effect for her name / sweet nicknames
  useEffect(() => {
    const currentWord = nicknames[nicknameIndex % nicknames.length];
    let timer;

    if (!isDeleting) {
      if (displayedText.length < currentWord.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, displayedText.length + 1));
        }, 110);
      } else {
        // Pause at full word
        timer = setTimeout(() => setIsDeleting(true), 2400);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50);
      } else {
        setIsDeleting(false);
        setNicknameIndex((prev) => (prev + 1) % nicknames.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, nicknameIndex, nicknames]);

  const handleOpenSurprise = () => {
    romanticAudio.playSparkle();
    if (onOpenSurprise) {
      onOpenSurprise();
    } else {
      const gallery = document.getElementById('gallery');
      if (gallery) gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-16 overflow-hidden">
      {/* Soft romantic ambient background gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-rose-200/50 via-romantic-200/40 to-amber-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Special Day Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-romantic border border-rose-200/80 shadow-sm mb-6"
        >
          <Sparkles className="w-4 h-4 text-romantic-500 animate-spin-slow" />
          <span className="text-xs uppercase tracking-widest font-semibold text-romantic-700">
            {siteConfig.hero.badge}
          </span>
          <span className="text-xs font-semibold text-gold-dark">
            • {siteConfig.birthdayDate}
          </span>
        </motion.div>

        {/* Dynamic Name Typing Tagline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-10 md:h-12 flex items-center justify-center mb-3"
        >
          <span className="font-cursive text-2xl md:text-4xl text-romantic-600 font-medium tracking-wide">
            For {displayedText}
            <span className="inline-block w-0.5 h-6 md:h-8 ml-1 bg-romantic-500 animate-pulse align-middle" />
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-burgundy-dark leading-tight mb-6"
        >
          {siteConfig.hero.titlePrefix}{" "}
          <span className="text-gradient-rose inline-block drop-shadow-sm">
            {siteConfig.hero.titleHighlight}
          </span>{" "}
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="inline-block"
          >
            ❤️
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-editorial italic text-xl md:text-3xl text-burgundy-light max-w-2xl mb-4 font-normal"
        >
          "{siteConfig.hero.subtitle}"
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-sm md:text-base text-burgundy-dark/80 max-w-xl mb-10 leading-relaxed font-sans"
        >
          {siteConfig.hero.description}
        </motion.p>

        {/* Primary CTA Button: "Open Your Surprise" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="relative group"
        >
          {/* Ambient glow behind button */}
          <div className="absolute -inset-1 bg-gradient-to-r from-romantic-400 to-rose-600 rounded-full blur-lg opacity-40 group-hover:opacity-80 transition duration-500 group-hover:scale-105" />

          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleOpenSurprise}
            className="relative flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-romantic-600 via-rose-600 to-romantic-700 text-white font-medium text-base md:text-lg rounded-full shadow-romantic-lg border border-rose-300/40 cursor-pointer"
          >
            <Gift className="w-5 h-5 text-gold-light animate-bounce" />
            <span>{siteConfig.hero.ctaButton}</span>
            <Sparkles className="w-4 h-4 text-gold-light" />
          </motion.button>
        </motion.div>

        {/* Floating Scroll Indicator */}
        <motion.a
          href="#gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1.2, duration: 0.8 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
          className="mt-16 flex flex-col items-center gap-1.5 text-xs text-burgundy-light/70 hover:text-romantic-600 transition-colors"
        >
          <span className="font-serif italic">{siteConfig.hero.scrollHint}</span>
          <ArrowDown className="w-4 h-4" />
        </motion.a>
      </div>
    </section>
  );
};
