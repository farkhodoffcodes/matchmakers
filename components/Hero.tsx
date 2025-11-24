import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={ref} className="relative min-h-[110vh] flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      >
        <div className="absolute top-0 left-0 w-full h-[80%] bg-gradient-to-b from-[#ff8f70] via-[#c96287] to-[#0a0a0a] opacity-80" />
        <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-emerald-400 rounded-full blur-[120px] mix-blend-screen opacity-40 animate-pulse" />
        <div className="absolute top-[10%] left-[-10%] w-[60vw] h-[60vw] bg-orange-400 rounded-full blur-[120px] mix-blend-overlay opacity-30" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
        
        {/* Left/Main Text Layer */}
        <div className="col-span-1 lg:col-span-12 flex flex-col items-center text-center relative">
          
          <motion.h1 
            style={{ y: textY }}
            className="text-[15vw] md:text-[12vw] leading-[0.8] font-bold tracking-tighter mix-blend-overlay opacity-50 absolute top-[-5vw] left-0 right-0 z-0 select-none"
          >
            CONNECT
          </motion.h1>

          <div className="relative z-20 mt-20 md:mt-0">
             <motion.div 
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               className="relative"
             >
                <div className="font-script text-white text-6xl md:text-9xl absolute -top-16 md:-top-24 -left-4 md:-left-20 transform -rotate-12 z-20 drop-shadow-lg">
                  We
                </div>
                <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tight relative z-10 leading-none drop-shadow-2xl">
                  Match <br/> Makers
                </h2>
                <div className="font-serif-display italic text-4xl md:text-6xl absolute top-12 right-0 md:-right-24 z-20 text-emerald-200">
                  are
                </div>
             </motion.div>

             <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 max-w-lg mx-auto text-sm md:text-lg text-white/90 font-medium leading-relaxed drop-shadow-md text-center"
             >
               The #1 most trusted partner in influencer marketing, connecting the world's leading brands with the best-suited top talent.
             </motion.p>
          </div>
        </div>

        {/* Central Hero Image */}
        <motion.div 
            style={{ y: imageY }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-[80vw] max-w-[400px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 rotate-3 md:rotate-6 mt-12 md:mt-0"
        >
             <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=988&auto=format&fit=crop" 
              alt="Influencer" 
              className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>

         {/* Decorative Floating Elements */}
         <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[10%] hidden md:block z-20"
         >
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 w-48">
              <div className="h-2 w-20 bg-white/40 rounded mb-2"></div>
              <div className="h-2 w-32 bg-white/20 rounded"></div>
            </div>
         </motion.div>

      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50 z-20"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white to-transparent mx-auto"></div>
        <span className="text-[10px] uppercase tracking-widest mt-2 block">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;