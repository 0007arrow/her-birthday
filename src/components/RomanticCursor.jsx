import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Romantic Interactive Cursor
 * Follows mouse smoothly on desktop with a glowing pink/rose ring,
 * and leaves gentle fading sparkle trails and mini hearts when moving.
 */
export const RomanticCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [sparkles, setSparkles] = useState([]);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop/fine pointers
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let count = 0;

    const handleMouseMove = (e) => {
      setIsVisible(true);
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check if hovering over clickable element
      const target = e.target;
      const element = target instanceof Element ? target : target?.parentElement;
      const isClickable = element ? (
        element.tagName === 'BUTTON' ||
        element.tagName === 'A' ||
        element.closest?.('button') ||
        element.closest?.('a') ||
        element.getAttribute?.('role') === 'button' ||
        element.classList?.contains('cursor-pointer')
      ) : false;
      
      setIsPointer(!!isClickable);

      // Spawn subtle sparkles every 4 moves
      count++;
      if (count % 4 === 0) {
        const id = Date.now() + Math.random();
        const types = ['✨', '💖', '🌸', '•'];
        const chosenType = types[Math.floor(Math.random() * types.length)];
        
        setSparkles((prev) => [
          ...prev.slice(-12), // keep at most 12 sparkles
          {
            id,
            x: e.clientX + (Math.random() * 16 - 8),
            y: e.clientY + (Math.random() * 16 - 8),
            type: chosenType,
            scale: Math.random() * 0.6 + 0.6
          }
        ]);

        setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 700);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden romantic-cursor-trail">
      {/* Outer Romantic Glowing Halo */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-rose-400/50 pointer-events-none"
        animate={{
          x: mousePosition.x - (isPointer ? 22 : 16),
          y: mousePosition.y - (isPointer ? 22 : 16),
          width: isPointer ? 44 : 32,
          height: isPointer ? 44 : 32,
          backgroundColor: isPointer ? 'rgba(254, 205, 211, 0.25)' : 'rgba(255, 255, 255, 0.05)',
          scale: isPointer ? 1.15 : 1
        }}
        transition={{
          type: "spring",
          stiffness: 450,
          damping: 28,
          mass: 0.4
        }}
      />

      {/* Tiny Core Rose Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-romantic-500 shadow-glow pointer-events-none"
        animate={{
          x: mousePosition.x - 5,
          y: mousePosition.y - 5,
        }}
        transition={{
          type: "spring",
          stiffness: 900,
          damping: 35
        }}
      />

      {/* Sparkles / Floating mini elements */}
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.span
            key={sparkle.id}
            initial={{ opacity: 0.9, scale: 0.3, y: 0 }}
            animate={{ opacity: 0, scale: sparkle.scale, y: -18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            style={{
              position: 'fixed',
              left: sparkle.x,
              top: sparkle.y,
              fontSize: sparkle.type === '•' ? '10px' : '12px',
              color: sparkle.type === '•' ? '#fb7185' : 'inherit',
              userSelect: 'none',
            }}
          >
            {sparkle.type}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};
