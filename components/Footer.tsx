import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 relative bg-black border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[50vh]">
            
            <div className="relative z-10 text-center">
                <motion.div 
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8"
                >
                    <span className="text-[15vw] md:text-[12vw] font-black leading-none tracking-tighter">SAY</span>
                    
                    <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white rotate-12 mx-4 group cursor-pointer">
                        <img 
                            src="https://images.unsplash.com/photo-1542206395-9feb3edaa68d?q=80&w=600&auto=format&fit=crop" 
                            alt="Hello" 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <button className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                             <span className="bg-emerald-400 text-black text-xs font-bold px-3 py-1 rounded-full transform -rotate-12">Click Me</span>
                        </button>
                    </div>

                    <span className="text-[15vw] md:text-[12vw] font-black leading-none tracking-tighter">ELLO</span>
                </motion.div>
                
                <p className="mt-8 text-gray-400 text-lg">Let's find your perfect match.</p>
            </div>

            <div className="mt-32 w-full grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-500 border-t border-white/10 pt-12">
                <div>
                    <h4 className="text-white font-bold mb-4">Our Work</h4>
                    <ul className="space-y-2">
                        <li><Link to="/work" className="hover:text-white transition-colors">Case Studies</Link></li>
                        <li><Link to="/work" className="hover:text-white transition-colors">Creators</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Company</h4>
                    <ul className="space-y-2">
                        <li><Link to="/company" className="hover:text-white transition-colors">About Us</Link></li>
                        <li><Link to="/company" className="hover:text-white transition-colors">Careers</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Socials</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                    </ul>
                </div>
                <div className="flex flex-col justify-between">
                   <span>© 2024 MatchMakers</span>
                   <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;