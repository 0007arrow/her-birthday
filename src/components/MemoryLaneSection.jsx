import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, Sparkles, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteContent';
import { resolveAssetUrl } from '../utils/assets';

/**
 * SECTION 5: Our Memory Lane
 * - Romantic vertical timeline
 * - Includes photographs, dates, personal stories, and memory tags
 * - Alternating left/right timeline cards on desktop, clean responsive stack on mobile
 * - Placeholder memories editable through src/config/siteContent.js
 */
export const MemoryLaneSection = () => {
  const timeline = siteConfig.timeline;

  return (
    <section id="timeline" className="py-24 px-4 relative scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/70 text-romantic-700 text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <Calendar className="w-3.5 h-3.5 text-romantic-500" />
            <span>Our Journey Together</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold text-burgundy-dark mb-4"
          >
            Our Memory Lane 🛤️
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-editorial italic text-lg md:text-2xl text-burgundy-light max-w-2xl mx-auto"
          >
            "Every step with you has been my greatest adventure. Here are some of the milestones forever etched in my heart."
          </motion.p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative">
          {/* Central Glowing Line (visible on desktop in center, on mobile left aligned) */}
          <div className="absolute top-0 bottom-0 left-6 md:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-rose-300 via-romantic-500 to-rose-300/40" />

          <div className="space-y-12 md:space-y-16">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Icon */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-4 border-romantic-500 shadow-glow flex items-center justify-center z-10">
                    <Heart className="w-4 h-4 fill-romantic-500 text-romantic-500" />
                  </div>

                  {/* Spacer for other side on desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className={`ml-14 md:ml-0 md:w-1/2 ${
                      isEven ? 'md:pr-12' : 'md:pl-12'
                    } w-[calc(100%-3.5rem)]`}
                  >
                    <div className="glass-card rounded-3xl p-6 md:p-8 shadow-polaroid border border-rose-200/80 relative overflow-hidden group">
                      {/* Chapter Badge */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-rose-100 text-romantic-700">
                          {item.date}
                        </span>
                        <span className="font-cursive text-sm text-romantic-500">
                          {item.memoryNote}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-xl md:text-2xl font-bold text-burgundy-dark mb-3">
                        {item.title}
                      </h3>

                      {/* Memory Story */}
                      <p className="text-sm md:text-base text-burgundy-light leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Polaroid Snapshot inside card */}
                      {item.image && (
                        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-rose-50 shadow-inner">
                          <img
                            src={resolveAssetUrl(item.image)}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                              e.currentTarget.src = "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=700&q=80";
                            }}
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
