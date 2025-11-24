import React from 'react';
import { motion } from 'framer-motion';

// Using simple text/icons for brands to avoid complex SVG imports for this demo, 
// maintaining the clean aesthetic.
const brands = [
    { name: "Toyota", color: "hover:text-red-500" },
    { name: "Wendy's", color: "hover:text-blue-400" },
    { name: "Logitech", color: "hover:text-cyan-400" },
    { name: "Campbell's", color: "hover:text-red-600" },
    { name: "Ford", color: "hover:text-blue-600" },
];

const BrandsSection: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">Partnering</p>
            <h3 className="text-3xl md:text-4xl font-light mb-16">
                With the world's Leading <span className="font-script text-5xl">Brands</span>
            </h3>

            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60">
                {brands.map((brand, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ scale: 1.1, opacity: 1 }}
                        className={`text-2xl md:text-4xl font-bold font-serif-display cursor-pointer transition-colors duration-300 ${brand.color}`}
                    >
                        {brand.name}
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default BrandsSection;