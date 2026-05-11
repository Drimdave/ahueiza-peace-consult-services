'use client';

import { motion } from 'motion/react';

export default function Stats() {
  return (
    <section className="relative py-24 bg-black text-white">
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-b border-gray-800 py-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <h3 className="font-serif text-6xl lg:text-7xl font-bold mb-4">98<span className="text-4xl text-gray-400">%</span></h3>
            <p className="font-bold text-lg mb-2">
              Visa Success Rate
            </p>
            <p className="text-gray-400 text-sm">For US, UK, Canada & Schengen</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center md:border-l md:border-r border-gray-800"
          >
            <h3 className="font-serif text-6xl lg:text-7xl font-bold mb-4">1k<span className="text-4xl text-gray-400">+</span></h3>
            <p className="font-bold text-lg mb-2">
              Happy Travelers
            </p>
            <p className="text-gray-400 text-sm">We&apos;ve planned amazing trips</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-center"
          >
            <h3 className="font-serif text-6xl lg:text-7xl font-bold mb-4">24<span className="text-4xl text-gray-400">/7</span></h3>
            <p className="font-bold text-lg mb-2">
              WhatsApp Support
            </p>
            <p className="text-gray-400 text-sm">Message us anytime during your trip</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
