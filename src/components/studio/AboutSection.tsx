import React from 'react';
import { motion } from 'framer-motion';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-28 bg-obsidian-200 border-t border-gold/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Studio Image Gallery Frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-2xl h-[480px]">
              <img
                src="/assets/about-behind-the-frames.jpg"
                alt="KD CREATION Studio Team"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
            </div>

            {/* Overlapping Badge */}
            <div className="absolute -bottom-6 -right-6 sm:right-6 border border-gold/40 bg-obsidian-100/95 backdrop-blur-xl p-6 rounded-2xl shadow-2xl max-w-xs border-l-4 border-l-gold">
              <span className="text-3xl font-serif-luxury font-bold text-gold-gradient block mb-1">
                SINCE 2018
              </span>
              <span className="text-xs text-champagne/80 uppercase font-serif-luxury tracking-widest font-semibold block">
                CRAFTING TIMELESS VISUAL LEGACIES
              </span>
            </div>
          </motion.div>

          {/* Right Text Editorial */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <span className="text-xs tracking-[0.3em] font-serif-luxury text-gold uppercase block mb-3">
                OUR PHILOSOPHY
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif-luxury font-bold text-champagne uppercase leading-tight">
                THE PEOPLE <br />
                <span className="text-gold-gradient italic font-normal">BEHIND THE</span> FRAMES.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-champagne/80 font-light leading-relaxed">
              At <strong className="text-gold font-semibold">KD CREATION PHOTOGRAPHY</strong> (also known as <strong className="text-gold font-semibold">KD Creations</strong>), we believe a wedding or milestone celebration is not merely an event to record—it is an emotional story deserving of cinema-grade preservation.
            </p>

            <p className="text-sm sm:text-base text-champagne/70 font-light leading-relaxed">
              Based in Bapunagar, Ahmedabad, Gujarat, our studio delivers end-to-end visual arts: wedding photography, 4K cinematography, pre-wedding shoots, event &amp; delivery reels, magazine-grade photo editing, DaVinci Resolve video editing &amp; color grading, and handcrafted heirloom albums across Ahmedabad, Gujarat, and India.
            </p>

            <div className="pt-6 border-t border-gold/15 grid grid-cols-2 gap-6 text-center sm:text-left">
              <div>
                <span className="text-3xl font-serif-luxury font-bold text-gold block">36+ 4K EDITS</span>
                <span className="text-xs text-champagne/60 tracking-widest uppercase font-semibold">CURATED VIDEO PORTFOLIO</span>
              </div>
              <div>
                <span className="text-3xl font-serif-luxury font-bold text-gold block">PAN INDIA</span>
                <span className="text-xs text-champagne/60 tracking-widest uppercase font-semibold">DESTINATION &amp; REMOTE EDITING</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
