import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Users, Video, BarChart3, Globe } from 'lucide-react';

const servicesList = [
    {
        icon: <Lightbulb size={32} />,
        title: "Strategy & Ideation",
        description: "We don't just find influencers; we craft campaigns. From initial concept to creative briefs, we align creator content with your brand goals."
    },
    {
        icon: <Users size={32} />,
        title: "Creator Management",
        description: "End-to-end relationship management. Negotiations, contracts, and briefings are handled by our expert team so you don't have to."
    },
    {
        icon: <Video size={32} />,
        title: "Content Production",
        description: "High-quality assets produced at scale. Whether it's TikTok trends or cinematic YouTube integrations, we ensure premium quality."
    },
    {
        icon: <BarChart3 size={32} />,
        title: "Advanced Measurement",
        description: "Real-time reporting dashboards. We track ROI, engagement rates, and conversion data to optimize campaigns on the fly."
    },
    {
        icon: <Globe size={32} />,
        title: "Global Distribution",
        description: "Amplify organic content with paid media whitelisting. We help your best performing content reach millions more."
    }
];

const ServicesPage: React.FC = () => {
  return (
    <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="pt-32 pb-24 px-6 min-h-screen"
    >
         <div className="max-w-5xl mx-auto">
            <div className="text-center mb-24">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">Our <span className="text-blue-500 font-serif-display italic">Expertise</span></h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    A full-service approach to influencer marketing, designed for the modern digital landscape.
                </p>
            </div>

            <div className="space-y-4">
                {servicesList.map((service, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative p-8 md:p-12 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-default"
                    >
                        <div className="flex flex-col md:flex-row gap-8 md:items-center">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center text-emerald-400 shadow-lg group-hover:scale-110 transition-transform duration-300 shrink-0">
                                {service.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-3xl font-bold mb-3">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-lg">{service.description}</p>
                            </div>
                            <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity -mr-4">
                                <span className="text-2xl text-emerald-400">→</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-24 p-12 rounded-3xl bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-white/10 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <h3 className="text-3xl font-bold mb-6 relative z-10">Ready to start your campaign?</h3>
                <button className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-emerald-400 transition-colors relative z-10">
                    Get a Proposal
                </button>
            </div>
         </div>
    </motion.div>
  );
};

export default ServicesPage;