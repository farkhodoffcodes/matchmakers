import React from 'react';
import { motion } from 'framer-motion';

const services = [
    "Strategy & Ideation",
    "Creator Management",
    "Content Production",
    "Content Distribution",
    "Advanced Measurement"
];

const ServicesSection: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Side: Statement */}
        <div className="flex flex-col justify-center">
            <h3 className="text-3xl md:text-5xl font-light leading-tight">
                A <span className="font-script text-6xl text-purple-400">Talent</span> First approach to full <span className="font-serif-display italic text-6xl text-orange-400">Service</span>.
            </h3>
            <p className="mt-8 text-xl text-gray-400 font-light max-w-md">
                Working with content creators to bring Brand stories to life in the most authentic way possible.
            </p>
            <div className="mt-12">
                <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest group">
                    <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                        →
                    </div>
                    <span>See Our Services</span>
                </button>
            </div>
        </div>

        {/* Right Side: List */}
        <div className="flex flex-col justify-center space-y-2">
            {services.map((service, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="group"
                >
                    <div className="py-6 flex justify-between items-center cursor-pointer border-b border-white/10 group-hover:border-white/40 transition-colors">
                        <span className="text-lg md:text-xl font-light group-hover:pl-4 transition-all duration-300">{service}</span>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-pink-400 text-xl">+</span>
                    </div>
                </motion.div>
            ))}
        </div>

    </section>
  );
};

export default ServicesSection;