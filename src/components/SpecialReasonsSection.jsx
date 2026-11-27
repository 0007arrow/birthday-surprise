import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Smile, Sparkles, Music, Crown, Home, Eye, Flame, 
  Coffee, Shield, Bookmark, Sun, HandHeart, Feather, Star, Check 
} from 'lucide-react';
import { siteConfig } from '../config/siteContent';
import { romanticAudio } from '../utils/audio';

// Map icon names from siteContent to actual Lucide components
const iconMap = {
  Heart, Smile, Sparkles, Music, Crown, Home, Eye, Flame,
  Coffee, Shield, Bookmark, Sun, HandHeart, Feather, Star
};

/**
 * SECTION 3: 15 Reasons Why You Are Special
 * - 15 interactive cards in a rich grid
 * - Smooth flip/reveal interaction upon click
 * - Sparkle sound effect upon discovering each card
 * - Live tracker: "Reasons Unlocked: X / 15 💕"
 * - Special celebration message when all 15 are revealed!
 */
export const SpecialReasonsSection = () => {
  const [unlockedIds, setUnlockedIds] = useState(new Set([1])); // First one unlocked by default to invite interaction
  const reasons = siteConfig.reasonsWhySpecial;

  const handleCardClick = (id) => {
    romanticAudio.playSparkle();
    setUnlockedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const unlockAll = () => {
    romanticAudio.playSparkle();
    const all = new Set(reasons.map((r) => r.id));
    setUnlockedIds(all);
  };

  const unlockedCount = unlockedIds.size;
  const allUnlocked = unlockedCount === reasons.length;

  return (
    <section id="reasons" className="py-24 px-4 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/70 text-romantic-700 text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-romantic-500" />
            <span>15 Little Reminders</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold text-burgundy-dark mb-4"
          >
            Why You Are So Incredibly Special ❤️
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-editorial italic text-lg md:text-2xl text-burgundy-light max-w-2xl mx-auto mb-6"
          >
            "There are a million reasons to adore you, but here are 15 that make my heart race every single day."
          </motion.p>

          {/* Interactive Progress Counter Pill */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass-romantic border border-rose-200 shadow-sm">
            <span className="text-xs md:text-sm font-medium text-burgundy">
              Discovered: <strong className="text-romantic-600 font-bold">{unlockedCount}</strong> of 15
            </span>
            <div className="w-24 h-2 bg-rose-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-romantic-500 to-rose-600"
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / 15) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            {!allUnlocked ? (
              <button
                onClick={unlockAll}
                className="text-xs text-romantic-600 hover:text-romantic-800 underline font-medium cursor-pointer ml-1"
              >
                Reveal All
              </button>
            ) : (
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> All Revealed!
              </span>
            )}
          </div>
        </div>

        {/* 15 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, index) => {
            const isUnlocked = unlockedIds.has(item.id);
            const IconComponent = iconMap[item.icon] || Heart;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCardClick(item.id)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 relative border flex flex-col justify-between min-h-[190px] select-none ${
                  isUnlocked
                    ? 'glass-card border-rose-200/90 shadow-romantic bg-gradient-to-br from-white/95 to-rose-50/60'
                    : 'glass-romantic border-rose-200/40 hover:border-rose-300/80 shadow-sm bg-white/60'
                }`}
              >
                {/* Card Number Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-100 text-romantic-700">
                    Reason #{item.id}
                  </span>

                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isUnlocked
                        ? 'bg-romantic-600 text-white shadow-glow'
                        : 'bg-rose-50 text-romantic-400 group-hover:bg-rose-100'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Message Body */}
                <div className="flex-1">
                  {isUnlocked ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="font-serif text-lg font-bold text-burgundy-dark mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-burgundy-light leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-6 text-center text-burgundy-light/70">
                      <Heart className="w-7 h-7 text-romantic-400 animate-pulse mb-2 fill-rose-100" />
                      <p className="font-serif italic text-sm text-romantic-600 font-medium">
                        Tap to reveal this secret 💕
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom subtle indicator */}
                <div className="mt-4 pt-3 border-t border-rose-100/60 flex items-center justify-between text-[11px] text-burgundy-light/60">
                  <span>{isUnlocked ? 'Revealed with love' : 'Locked with care'}</span>
                  <span className="text-romantic-500 font-cursive text-sm">
                    {isUnlocked ? 'Forever true' : 'Click me'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Congratulatory Celebration Note when all 15 are opened */}
        <AnimatePresence>
          {allUnlocked && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 p-6 md:p-8 rounded-3xl glass-card border border-rose-300 shadow-romantic-lg text-center max-w-2xl mx-auto"
            >
              <Sparkles className="w-8 h-8 text-gold mx-auto mb-3 animate-spin-slow" />
              <h4 className="font-serif text-2xl font-bold text-burgundy-dark mb-2">
                You've Discovered All 15 Reasons! 🎉
              </h4>
              <p className="text-sm md:text-base text-burgundy-light font-editorial italic">
                "And yet, even all fifteen combined only begin to scratch the surface of how deeply and truly you are loved."
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
