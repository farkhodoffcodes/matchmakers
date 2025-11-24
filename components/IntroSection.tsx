import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const IntroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Text Side */}
        <div className="order-2 md:order-1">
           <motion.h3 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="text-2xl md:text-4xl font-light leading-snug"
           >
             From <span className="font-serif-display italic text-emerald-400">Athletes</span> + <span className="font-serif-display italic text-pink-400">Celebrities</span> to social media Stars, we select the most authentic voices to partner with your Brand.
           </motion.h3>
           
           <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2, duration: 0.8 }}
             className="mt-8 text-gray-400 leading-relaxed text-lg"
           >
             With more than 100+ direct connections to celebrity talent agencies, premium influencer representation companies, mid-tier, and micro-creator networks, we bring unparalleled access to the best talent in the world, allowing us to utilize every influential voice in the industry.
           </motion.p>

           <motion.div 
             initial={{ scaleX: 0 }}
             whileInView={{ scaleX: 1 }}
             viewport={{ once: true }}
             className="h-[1px] w-32 bg-white/30 mt-12 origin-left"
           />
        </div>

        {/* Image Grid Side */}
        <div className="order-1 md:order-2 relative h-[600px] w-full">
            {/* Image 1 */}
            <motion.div 
                style={{ y: y1 }}
                className="absolute top-0 left-0 w-48 h-64 bg-gray-800 rounded-lg overflow-hidden shadow-2xl z-10 border border-white/10"
            >
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" alt="Fashion" className="w-full h-full object-cover" />
            </motion.div>

            {/* Image 2 */}
            <motion.div 
                style={{ y: y2 }}
                className="absolute top-20 right-0 w-56 h-72 bg-gray-800 rounded-lg overflow-hidden shadow-2xl z-20 border border-white/10"
            >
                 <img src="https://images.unsplash.com/photo-1529139574466-a302c27e3844?q=80&w=1000&auto=format&fit=crop" alt="Duo" className="w-full h-full object-cover" />
            </motion.div>

            {/* Image 3 */}
            <motion.div 
                style={{ y: y3 }}
                className="absolute bottom-0 left-12 w-64 h-48 bg-gray-800 rounded-lg overflow-hidden shadow-2xl z-30 border border-white/10"
            >
                 <img src="https://images.unsplash.com/photo-1611558709796-ca5687958892?q=80&w=1000&auto=format&fit=crop" alt="Lifestyle" className="w-full h-full object-cover" />
            </motion.div>
        </div>

      </div>
    </section>
  );
};

export default IntroSection;