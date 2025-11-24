import React from 'react';
import Hero from '../components/Hero';
import IntroSection from '../components/IntroSection';
import WorkSection from '../components/WorkSection';
import ServicesSection from '../components/ServicesSection';
import BrandsSection from '../components/BrandsSection';
import { motion } from 'framer-motion';

const HomePage: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <IntroSection />
      <WorkSection />
      <ServicesSection />
      <BrandsSection />
    </motion.div>
  );
};

export default HomePage;