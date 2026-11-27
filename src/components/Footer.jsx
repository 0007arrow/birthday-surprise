import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteContent';

/**
 * Romantic Footer
 */
export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-burgundy-deep text-rose-200/80 border-t border-rose-950/60 text-center relative z-10">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-rose-300 font-cursive text-2xl">
          <span>A Little World Made for {siteConfig.herName}</span>
          <Heart className="w-4 h-4 fill-romantic-500 text-romantic-500 inline" />
        </div>

        <p className="text-xs text-rose-300/60 font-sans max-w-md leading-relaxed">
          Crafted with boundless devotion, countless smiles, and all my love for your special birthday.
        </p>

        <div className="pt-4 border-t border-rose-900/40 w-full flex flex-col sm:flex-row items-center justify-between text-[11px] text-rose-400/50">
          <span>Happy Birthday • Forever & Always</span>
          <span>Made for the most precious person in my world ❤️</span>
        </div>
      </div>
    </footer>
  );
};
