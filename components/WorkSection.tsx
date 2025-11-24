import React from 'react';
import { motion } from 'framer-motion';

const cases = [
    {
        id: 1,
        title: "Jalen Allen",
        brand: "Starbucks",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop",
        desc: "to create content for"
    },
    {
        id: 2,
        title: "Sarah Lee",
        brand: "Nike",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop",
        desc: "launched campaign for"
    },
    {
        id: 3,
        title: "David Kim",
        brand: "Sony",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
        desc: "tech review series for"
    },
    {
        id: 4,
        title: "Mara & Co",
        brand: "Sephora",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop",
        desc: "beauty tutorial for"
    }
];

const WorkSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Previous Work</h2>
            <p className="hidden md:block text-gray-400 text-sm max-w-xs text-right">Discover how we bring brand stories to life through authentic connections.</p>
        </div>

        <div className="w-full overflow-x-auto no-scrollbar pb-12 pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2))]">
            <div className="flex gap-8 w-max">
                {cases.map((item) => (
                    <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: item.id * 0.1 }}
                        className="relative group w-[300px] md:w-[400px] cursor-pointer"
                    >
                        <div className="aspect-[4/5] overflow-hidden rounded-xl bg-gray-800 border border-white/10 relative">
                            <img 
                                src={item.image} 
                                alt={item.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
                            
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">We partnered with</p>
                                <div className="text-2xl font-serif-display italic mb-1 text-white">{item.title}</div>
                                <div className="text-sm text-gray-300 leading-snug mb-1">{item.desc}</div>
                                <div className="text-3xl font-bold text-white">{item.brand}</div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default WorkSection;