import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        id: 1,
        title: "Urban Explorers",
        category: "Fashion",
        brand: "Adidas Originals",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200",
        size: "large"
    },
    {
        id: 2,
        title: "Future Tech",
        category: "Technology",
        brand: "Samsung",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800",
        size: "small"
    },
    {
        id: 3,
        title: "Summer Glow",
        category: "Beauty",
        brand: "Glossier",
        image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800",
        size: "small"
    },
    {
        id: 4,
        title: "Taste of Italy",
        category: "Food",
        brand: "Barilla",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200",
        size: "wide"
    },
    {
        id: 5,
        title: "Morning Routine",
        category: "Lifestyle",
        brand: "Nespresso",
        image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=800",
        size: "small"
    },
    {
        id: 6,
        title: "Active Life",
        category: "Fitness",
        brand: "Lululemon",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800",
        size: "medium"
    }
];

const WorkPage: React.FC = () => {
  return (
    <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="pt-32 pb-24 px-6 min-h-screen"
    >
        <div className="max-w-7xl mx-auto">
            <div className="mb-20 text-center">
                <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-6xl md:text-8xl font-black tracking-tighter mb-6"
                >
                    SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">WORKS</span>
                </motion.h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Curated campaigns that drove real engagement and defined culture.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px]">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`group relative overflow-hidden rounded-2xl bg-gray-900 border border-white/10 ${
                            project.size === 'large' ? 'md:col-span-1 md:row-span-2' : 
                            project.size === 'wide' ? 'md:col-span-2' : ''
                        }`}
                    >
                        <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                        
                        <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2 block">
                                {project.category}
                            </span>
                            <h3 className="text-3xl font-serif-display italic text-white mb-1">
                                {project.brand}
                            </h3>
                            <p className="text-gray-300 text-sm">{project.title}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
            
            <div className="mt-24 text-center">
                 <button className="border border-white/20 hover:bg-white hover:text-black transition-all px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest">
                     View Archive
                 </button>
            </div>
        </div>
    </motion.div>
  );
};

export default WorkPage;