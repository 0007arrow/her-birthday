import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera, Heart, Sparkles, ZoomIn } from 'lucide-react';
import { siteConfig } from '../config/siteContent';
import { romanticAudio } from '../utils/audio';
import { resolveAssetUrl } from '../utils/assets';

/**
 * SECTION 2: Her Photo Gallery
 * - Polaroid frames, floating photo cards, elegant layouts
 * - Different romantic captions per photo
 * - Smooth hover effects, lift and subtle zoom
 * - Full-screen Lightbox with zoom, captions, tags, next/prev navigation
 * - Fallback error handling in case user images are missing or broken
 */
export const PhotoGallerySection = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const photos = siteConfig.gallery;

  const handleOpenPhoto = (photo, index) => {
    romanticAudio.playSparkle();
    setSelectedPhoto(photo);
    setCurrentIndex(index);
  };

  const handleClose = () => {
    setSelectedPhoto(null);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    const nextIdx = (currentIndex + 1) % photos.length;
    setCurrentIndex(nextIdx);
    setSelectedPhoto(photos[nextIdx]);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
    setCurrentIndex(prevIdx);
    setSelectedPhoto(photos[prevIdx]);
  };

  // Keyboard navigation inside lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedPhoto) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, currentIndex]);

  return (
    <section id="gallery" className="py-24 px-4 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/70 text-romantic-700 text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <Camera className="w-3.5 h-3.5 text-romantic-500" />
            <span>Memories in Focus</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold text-burgundy-dark mb-4"
          >
            Capturing Your Endless Radiance ✨
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-editorial italic text-lg md:text-2xl text-burgundy-light max-w-2xl mx-auto"
          >
            "Every frame is a gentle reminder of how lucky I am to admire you."
          </motion.p>
        </div>

        {/* Gallery Grid of Polaroid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {photos.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40, rotate: item.rotation || 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: item.rotation || 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                scale: 1.03,
                rotate: 0,
                y: -6,
                transition: { duration: 0.25, ease: "easeOut" }
              }}
              onClick={() => handleOpenPhoto(item, index)}
              className="cursor-pointer group relative bg-white p-4 pb-6 rounded-2xl shadow-polaroid border border-rose-100 flex flex-col justify-between"
            >
              {/* Romantic Washi Tape Accent */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-rose-200/80 backdrop-blur-sm rounded-sm -rotate-1 shadow-sm border border-rose-300/40 z-10 opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Image Frame */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-rose-50 mb-4">
                <img
                  src={resolveAssetUrl(item.image)}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  onError={(e) => {
                    // Aesthetic fallback if local image is not yet placed
                    e.currentTarget.src = "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80";
                  }}
                  loading="lazy"
                />
                
                {/* Tag pill */}
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full glass-romantic text-[11px] font-semibold text-romantic-700 shadow-sm">
                  {item.tag}
                </span>

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-burgundy-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="p-3 rounded-full bg-white/90 text-romantic-600 shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Romantic Polaroid Caption Text */}
              <div className="px-2 pt-1">
                <p className="font-serif text-sm md:text-base text-burgundy-dark leading-snug font-medium mb-1 line-clamp-2">
                  "{item.caption}"
                </p>
                <div className="flex items-center justify-between text-xs text-romantic-500/80 font-cursive text-base">
                  <span>{item.date}</span>
                  <Heart className="w-3.5 h-3.5 fill-romantic-400 text-romantic-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Helpful Tip for the User */}
        <div className="mt-12 text-center">
          <p className="text-xs text-burgundy-light/60 inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-romantic">
            <Sparkles className="w-3.5 h-3.5 text-romantic-400" />
            <span>Customize photos easily anytime in <code className="text-romantic-700 bg-rose-50 px-1 py-0.5 rounded font-mono">public/assets/images/</code> & <code className="text-romantic-700 bg-rose-50 px-1 py-0.5 rounded font-mono">src/config/siteContent.js</code></span>
          </p>
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-burgundy-deep/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
              title="Close (Esc)"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Nav Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer z-50"
              title="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Nav Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer z-50"
              title="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Modal Content Box */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-rose-200"
            >
              {/* Photo View */}
              <div className="relative flex-1 bg-black/90 flex items-center justify-center overflow-hidden max-h-[65vh]">
                <img
                  src={resolveAssetUrl(selectedPhoto.image)}
                  alt={selectedPhoto.caption}
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80";
                  }}
                />
              </div>

              {/* Caption & Details Footer */}
              <div className="p-6 bg-cream-50 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-rose-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-romantic-700 text-xs font-semibold">
                      {selectedPhoto.tag}
                    </span>
                    <span className="text-xs text-burgundy-light font-cursive text-lg">
                      {selectedPhoto.date}
                    </span>
                  </div>
                  <p className="font-serif text-lg md:text-xl text-burgundy-dark font-medium italic">
                    "{selectedPhoto.caption}"
                  </p>
                </div>
                <div className="text-xs text-burgundy-light font-medium self-end md:self-center">
                  Photo {currentIndex + 1} of {photos.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
