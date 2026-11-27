import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Star, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteContent';
import { romanticAudio } from '../utils/audio';

/**
 * SECTION 7: Final Surprise
 * - Full-screen romantic starry night sky section
 * - Animated constellations, sparkling stars, and floating hearts
 * - Exact required quote:
 *   "Even if I could choose a thousand times, I would still wish for your happiness every single time. Never forget how special you are. Happy Birthday, Beautiful. ❤️"
 * - Interactive: Send virtual hugs & kisses with a heart rain burst
 * - Replay button to return to the beginning
 */
export const FinalSurpriseSection = () => {
  const [hugCount, setHugCount] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const final = siteConfig.finalSurprise;

  const handleSendHug = () => {
    romanticAudio.playSparkle();
    setHugCount((prev) => prev + 1);
    setShowCelebration(true);

    // Heart explosion confetti
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.8 },
      shapes: ['heart', 'circle'],
      colors: ['#ff4d6d', '#ff758f', '#ffb3c6', '#fff', '#e6be68'],
      scalar: 1.3
    });

    setTimeout(() => setShowCelebration(false), 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generate background stars
  const stars = Array.from({ length: 48 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 95}%`,
    left: `${Math.random() * 95}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2
  }));

  return (
    <section
      id="final"
      className="relative min-h-screen py-24 px-4 flex items-center justify-center bg-gradient-to-b from-burgundy-dark via-burgundy-deep to-[#180108] text-white overflow-hidden scroll-mt-20"
    >
      {/* Animated Star Field */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)'
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Ambient celestial nebulas */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-romantic-500/15 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center z-10 relative px-4">
        {/* Constellation Icon Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-rose-500/30 to-burgundy-light/40 border border-rose-300/40 backdrop-blur-md flex items-center justify-center shadow-glow"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <Heart className="w-10 h-10 fill-rose-500 text-rose-400 filter drop-shadow-[0_0_12px_rgba(244,63,110,0.8)]" />
          </motion.div>
        </motion.div>

        {/* Subtitle Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs uppercase tracking-widest font-semibold mb-6"
        >
          <Star className="w-3.5 h-3.5 text-gold-light" />
          <span>My Forever Birthday Vow</span>
          <Star className="w-3.5 h-3.5 text-gold-light" />
        </motion.div>

        {/* The Exact Romantic Message */}
        <motion.blockquote
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-2xl sm:text-3xl md:text-5xl font-semibold leading-relaxed md:leading-snug text-rose-50 max-w-3xl mx-auto mb-10 drop-shadow-md"
        >
          "{final.quote}"
        </motion.blockquote>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-rose-400" />
          <Heart className="w-4 h-4 fill-rose-500 text-rose-400" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-rose-400" />
        </div>

        {/* Interactive Virtual Hug Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendHug}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-romantic-600 to-rose-700 text-white font-medium text-base shadow-romantic-lg border border-rose-400/50 cursor-pointer"
          >
            <Heart className="w-5 h-5 fill-white text-white animate-pulse" />
            <span>{final.interactiveButton}</span>
            {hugCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs font-bold">
                {hugCount}
              </span>
            )}
          </motion.button>

          {/* Replay Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-rose-100 font-medium text-base backdrop-blur-md border border-white/15 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{final.replayButton}</span>
          </motion.button>
        </div>

        {/* Celebration Pop-up toast */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="mt-8 p-4 rounded-2xl glass-romantic bg-white/90 text-burgundy-deep max-w-md mx-auto shadow-2xl border border-rose-200"
            >
              <p className="font-serif italic text-base md:text-lg font-bold">
                {final.hugSentMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
