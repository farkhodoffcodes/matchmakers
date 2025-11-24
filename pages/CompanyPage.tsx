import React from 'react';
import { motion } from 'framer-motion';

const values = [
    { title: "Authenticity", desc: "We believe in real stories told by real people. No scripts, just genuine connection." },
    { title: "Data Driven", desc: "Creativity meets analytics. Every campaign is backed by deep audience insights." },
    { title: "Global Reach", desc: "From Tokyo to Toronto, our network spans across borders and cultures." }
];

const team = [
    { name: "Elena Rostova", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400" },
    { name: "Marcus Chen", role: "Head of Talent", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400" },
    { name: "Sarah Jenkins", role: "Creative Director", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400" },
    { name: "David Okafor", role: "Strategy Lead", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400" }
];

const CompanyPage: React.FC = () => {
  return (
    <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="pt-32 pb-24 px-6 min-h-screen"
    >
        <div className="max-w-7xl mx-auto">
            {/* Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                <div>
                    <motion.h1 
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
                    >
                        We connect <br/>
                        <span className="font-serif-display italic text-emerald-400">Culture</span> & 
                        <span className="font-serif-display italic text-purple-400"> Commerce</span>
                    </motion.h1>
                    <p className="text-lg text-gray-400 leading-relaxed mb-8">
                        MatchMakers was founded on a simple premise: Influencer marketing shouldn't feel like marketing. It should feel like a recommendation from a friend.
                        We've built a platform that bridges the gap between the world's most innovative brands and the creators who shape our digital reality.
                    </p>
                </div>
                <div className="relative">
                    <img 
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200" 
                        alt="Office" 
                        className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                    />
                    <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-pulse"></div>
                </div>
            </div>

            {/* Values */}
            <div className="mb-32">
                <div className="h-[1px] w-full bg-white/10 mb-16"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {values.map((v, i) => (
                        <motion.div 
                            key={i}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-white/5 p-8 rounded-xl border border-white/5 hover:border-white/20 transition-colors"
                        >
                            <h3 className="text-2xl font-bold mb-4">{v.title}</h3>
                            <p className="text-gray-400">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Team */}
            <div>
                <h2 className="text-4xl font-light mb-12 text-center">Meet the <span className="font-script text-5xl text-pink-500">Makers</span></h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {team.map((member, i) => (
                        <motion.div 
                            key={i}
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="group text-center"
                        >
                            <div className="relative w-full aspect-square rounded-full overflow-hidden mb-6 border-2 border-transparent group-hover:border-white/20 transition-all mx-auto max-w-[200px]">
                                <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <h4 className="text-xl font-bold">{member.name}</h4>
                            <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">{member.role}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

        </div>
    </motion.div>
  );
};

export default CompanyPage;