import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Flame, Gift, Cake } from 'lucide-react';
import { siteConfig } from '../config/siteContent';
import { romanticAudio } from '../utils/audio';

/**
 * SECTION 6: Birthday Cake Surprise
 * - Animated layered birthday cake with flickering candles
 * - Interactive: Blow candles via "Make a Wish" button or click candles directly
 * - Extinguishes flames, plays blow sound, launches vibrant confetti & floating petals
 * - Displays emotional birthday wish card
 */
export const BirthdayCakeSection = () => {
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [hasBlown, setHasBlown] = useState(false);
  const cake = siteConfig.cake;

  const triggerConfettiExplosion = () => {
    // Multi-stage romantic confetti blast
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#e11d48', '#ff7092', '#f43f6e', '#ffd0db', '#e6be68', '#ffffff']
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  const blowAllCandles = () => {
    romanticAudio.playCandleBlow();
    setCandlesLit([false, false, false]);
    setHasBlown(true);

    // Launch celebration confetti
    triggerConfettiExplosion();
    setTimeout(triggerConfettiExplosion, 600);
    setTimeout(triggerConfettiExplosion, 1300);
  };

  const toggleSingleCandle = (index) => {
    romanticAudio.playCandleBlow();
    const updated = [...candlesLit];
    updated[index] = !updated[index];
    setCandlesLit(updated);

    if (updated.every((c) => !c) && !hasBlown) {
      setHasBlown(true);
      triggerConfettiExplosion();
    }
  };

  const relightCandles = () => {
    romanticAudio.playSparkle();
    setCandlesLit([true, true, true]);
    setHasBlown(false);
  };

  const allCandlesOut = candlesLit.every((c) => !c);

  return (
    <section id="cake" className="py-24 px-4 relative scroll-mt-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/70 text-romantic-700 text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <Cake className="w-3.5 h-3.5 text-romantic-500" />
            <span>Birthday Ritual</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold text-burgundy-dark mb-4"
          >
            Time to Make a Wish 🎂✨
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-editorial italic text-lg md:text-2xl text-burgundy-light max-w-xl mx-auto"
          >
            "{cake.instruction}"
          </motion.p>
        </div>

        {/* INTERACTIVE BIRTHDAY CAKE ILLUSTRATION */}
        <div className="relative py-8 flex flex-col items-center justify-center">
          {/* Cake Candles */}
          <div className="flex justify-center items-end gap-8 mb-[-4px] z-20">
            {candlesLit.map((isLit, idx) => (
              <div
                key={idx}
                onClick={() => toggleSingleCandle(idx)}
                className="cursor-pointer group flex flex-col items-center"
                title={isLit ? "Click to extinguish flame" : "Click to relight candle"}
              >
                {/* Flame / Smoke */}
                <div className="h-10 flex items-center justify-center relative">
                  {isLit ? (
                    <motion.div
                      className="w-5 h-8 bg-gradient-to-t from-amber-500 via-yellow-400 to-rose-200 rounded-full flame-active shadow-glow-gold"
                      style={{
                        borderRadius: '50% 50% 35% 35% / 60% 60% 40% 40%',
                        transformOrigin: 'bottom center'
                      }}
                    />
                  ) : (
                    /* Smoke wisps after blowing out */
                    <motion.div
                      initial={{ opacity: 0.8, y: 0, scale: 0.5 }}
                      animate={{ opacity: 0, y: -24, scale: 1.4 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="text-xs text-stone-400 select-none font-bold"
                    >
                      💨
                    </motion.div>
                  )}
                </div>

                {/* Candle Stick */}
                <div className="w-3.5 h-14 bg-gradient-to-r from-rose-200 via-white to-rose-300 rounded-t-sm shadow-sm border border-rose-300/40 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(244,63,110,0.4)_4px,rgba(244,63,110,0.4)_8px)]" />
                </div>
              </div>
            ))}
          </div>

          {/* CAKE TIER 1 (Top Layer) */}
          <div className="relative z-10 w-48 sm:w-56 h-16 bg-gradient-to-b from-rose-100 to-rose-200 rounded-2xl shadow-md border-b-4 border-rose-300 flex items-center justify-around px-3">
            {/* Frosting Drips */}
            <div className="absolute -top-1 left-0 right-0 flex justify-between px-2">
              <span className="w-3 h-3 bg-white rounded-full shadow-sm"></span>
              <span className="w-3 h-4 bg-white rounded-full shadow-sm"></span>
              <span className="w-3 h-3 bg-white rounded-full shadow-sm"></span>
              <span className="w-3 h-5 bg-white rounded-full shadow-sm"></span>
              <span className="w-3 h-3 bg-white rounded-full shadow-sm"></span>
            </div>
            {/* Strawberries / pearls */}
            <span className="text-xl">🍓</span>
            <span className="text-base text-rose-400">✨</span>
            <span className="text-xl">🍓</span>
            <span className="text-base text-rose-400">✨</span>
            <span className="text-xl">🍓</span>
          </div>

          {/* CAKE TIER 2 (Middle Layer) */}
          <div className="relative z-0 w-64 sm:w-72 h-18 bg-gradient-to-b from-rose-200 to-rose-300 rounded-2xl shadow-md border-b-4 border-rose-400 -mt-2 flex items-center justify-around px-4">
            <span className="text-sm font-cursive text-burgundy-light font-bold">Happy Birthday</span>
            <span className="text-rose-600 font-bold">❤️</span>
            <span className="text-sm font-cursive text-burgundy-light font-bold">{siteConfig.nickname ? `${siteConfig.herName} (${siteConfig.nickname})` : siteConfig.herName}</span>
          </div>

          {/* CAKE TIER 3 (Bottom Layer) */}
          <div className="relative -z-10 w-80 sm:w-96 h-20 bg-gradient-to-b from-rose-300 to-rose-400 rounded-2xl shadow-lg border-b-4 border-rose-500 -mt-2 flex items-center justify-around px-6">
            <div className="w-full flex justify-between items-center text-xs text-rose-900/60 font-semibold uppercase tracking-widest">
              <span>🌸 Pure Love</span>
              <span>• Forever •</span>
              <span>Sweetest Girl 🌸</span>
            </div>
          </div>

          {/* Elegant Plate Stand */}
          <div className="w-96 sm:w-[420px] h-4 bg-gradient-to-r from-amber-100 via-white to-amber-100 rounded-full shadow-xl border border-amber-200/60 -mt-1" />
          <div className="w-44 h-6 bg-gradient-to-b from-stone-200 to-stone-300 rounded-b-xl shadow-md -mt-1" />
        </div>

        {/* Action Controls */}
        <div className="mt-8 flex flex-col items-center gap-4">
          {!allCandlesOut ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={blowAllCandles}
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-romantic-600 via-rose-600 to-romantic-700 text-white font-serif text-lg font-bold shadow-romantic-lg border border-rose-300/40 cursor-pointer"
            >
              <Flame className="w-5 h-5 text-gold-light animate-pulse" />
              <span>{cake.buttonText}</span>
              <Sparkles className="w-5 h-5 text-gold-light" />
            </motion.button>
          ) : (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={relightCandles}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full glass-romantic text-romantic-700 font-medium text-sm border border-rose-300 shadow-sm hover:bg-white"
            >
              <Flame className="w-4 h-4 text-amber-500" />
              <span>Relight Candles to Wish Again 🔥</span>
            </motion.button>
          )}

          <p className="text-xs text-burgundy-light/70">
            {allCandlesOut
              ? "All candles extinguished! Your wish has flown into the heavens ✨"
              : "Tip: You can also tap each candle to extinguish them one by one!"}
          </p>
        </div>

        {/* CELEBRATION REVEAL MESSAGE (When Candles are Extinguished) */}
        <AnimatePresence>
          {allCandlesOut && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 p-8 md:p-10 rounded-3xl glass-card border border-rose-300 shadow-romantic-lg max-w-2xl mx-auto relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-200/40 rounded-full blur-2xl pointer-events-none" />

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="inline-block text-4xl mb-4"
              >
                🎉💖🎂
              </motion.div>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-burgundy-dark mb-4">
                A Wish Sent to the Stars!
              </h3>

              <p className="font-editorial italic text-xl md:text-2xl text-romantic-700 leading-relaxed mb-4">
                "{cake.extinguishedMessage}"
              </p>

              <p className="text-xs md:text-sm text-burgundy-light font-sans max-w-md mx-auto">
                {cake.wishesTagline}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
