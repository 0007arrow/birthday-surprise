import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, MailOpen, Mail, Stamp } from 'lucide-react';
import { siteConfig } from '../config/siteContent';
import { romanticAudio } from '../utils/audio';

/**
 * SECTION 4: My Letter to You
 * - Realistic animated 3D envelope with a romantic wax seal
 * - Clicking the seal breaks it with a chime, flap folds open, letter glides out and unfolds
 * - Handwritten/editorial styled birthday letter on vintage textured parchment paper
 * - Letter content is loaded from siteConfig.letter (easily editable)
 */
export const LetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const letter = siteConfig.letter;

  const handleToggleEnvelope = () => {
    if (!isOpen) {
      romanticAudio.playEnvelopeOpen();
    }
    setIsOpen(!isOpen);
  };

  return (
    <section id="letter" className="py-24 px-4 relative scroll-mt-20 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/70 text-romantic-700 text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <Mail className="w-3.5 h-3.5 text-romantic-500" />
            <span>From My Heart to Yours</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold text-burgundy-dark mb-4"
          >
            A Sealed Love Letter For You 💌
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-editorial italic text-lg md:text-2xl text-burgundy-light max-w-xl mx-auto"
          >
            "Some feelings are too precious to leave unsaid. Break the wax seal to read what is inside."
          </motion.p>
        </div>

        {/* Interactive Envelope & Letter Container */}
        <div className="flex flex-col items-center">
          {!isOpen ? (
            /* CLOSED ENVELOPE WITH WAX SEAL */
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              onClick={handleToggleEnvelope}
              className="cursor-pointer relative w-full max-w-lg aspect-[1.5/1] bg-gradient-to-br from-rose-100 via-rose-50 to-pink-100 rounded-2xl envelope-shadow border-2 border-rose-200/80 p-6 flex flex-col justify-between overflow-hidden select-none group"
            >
              {/* Envelope Flap Lines */}
              <div 
                className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-rose-200/40 to-transparent pointer-events-none"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />

              {/* Envelope Stamp Top Right */}
              <div className="self-end p-2.5 rounded-lg border border-dashed border-rose-400/80 bg-white/70 shadow-sm flex flex-col items-center">
                <Stamp className="w-5 h-5 text-romantic-600 mb-0.5" />
                <span className="text-[9px] font-serif font-bold text-burgundy tracking-tighter uppercase">Air Mail</span>
              </div>

              {/* Recipient in Cursive */}
              <div className="text-center my-auto">
                <p className="text-xs uppercase tracking-widest text-burgundy-light/60 font-semibold mb-1">
                  Private & Confidential
                </p>
                <p className="font-cursive text-3xl md:text-4xl text-romantic-700">
                  To {siteConfig.herName} ❤️
                </p>
                <p className="font-serif italic text-xs text-burgundy-light mt-1">
                  {letter.date}
                </p>
              </div>

              {/* WAX SEAL (Centered) */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.94 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-romantic-600 via-rose-700 to-burgundy-dark shadow-romantic-lg flex flex-col items-center justify-center text-white border-2 border-gold-light/40 cursor-pointer z-20 group-hover:shadow-glow"
              >
                <Heart className="w-6 h-6 fill-white text-white mb-0.5" />
                <span className="text-[9px] font-serif uppercase tracking-tight text-gold-light font-bold">
                  Open Me
                </span>
              </motion.div>

              {/* Bottom hint */}
              <div className="text-center">
                <span className="text-xs text-romantic-600 font-medium inline-flex items-center gap-1.5 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" /> Tap the wax seal to break and open
                </span>
              </div>
            </motion.div>
          ) : (
            /* OPENED STATIONERY PARCHMENT LETTER */
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl paper-texture p-8 md:p-12 rounded-3xl shadow-2xl border-2 border-amber-200/60"
            >
              {/* Top Vintage Header */}
              <div className="flex items-center justify-between border-b border-rose-200/80 pb-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-romantic-100 flex items-center justify-center">
                    <Heart className="w-4 h-4 text-romantic-600 fill-romantic-500" />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-sm text-burgundy-dark">Handwritten Birthday Dispatch</p>
                    <p className="text-xs text-burgundy-light font-serif italic">{letter.date}</p>
                  </div>
                </div>

                <button
                  onClick={handleToggleEnvelope}
                  className="text-xs px-3 py-1.5 rounded-full bg-rose-100/80 hover:bg-rose-200 text-romantic-700 font-medium transition-colors cursor-pointer"
                >
                  Fold Letter Back ✉️
                </button>
              </div>

              {/* Salutation */}
              <h3 className="font-cursive text-3xl md:text-4xl text-romantic-700 mb-6">
                {letter.salutation}
              </h3>

              {/* Letter Paragraphs */}
              <div className="space-y-5 text-burgundy-dark font-editorial text-lg md:text-xl leading-relaxed">
                {letter.paragraphs.map((para, i) => (
                  <p key={i} className="first-letter:text-2xl first-letter:font-bold first-letter:text-romantic-700">
                    {para}
                  </p>
                ))}
              </div>

              {/* Closing & Signature */}
              <div className="mt-10 pt-6 border-t border-rose-200/80 flex flex-col items-end">
                <p className="font-serif italic text-sm md:text-base text-burgundy-light mb-2">
                  {letter.closing}
                </p>
                <p className="font-cursive text-3xl md:text-4xl text-romantic-700 font-bold">
                  {letter.signature}
                </p>
              </div>

              {/* Subtle vintage postmark decoration */}
              <div className="absolute bottom-6 left-8 opacity-40 pointer-events-none hidden sm:block">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-rose-400 flex items-center justify-center -rotate-12">
                  <span className="font-mono text-[9px] text-romantic-700 text-center uppercase leading-tight font-bold">
                    PASSED WITH<br />ALL MY LOVE
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
