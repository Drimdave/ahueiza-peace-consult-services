'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function Highlight() {
  return (
    <section className="relative py-32 md:py-48 bg-white border-t border-gray-200">
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="small-caps mb-8 text-black font-bold bg-gray-100 inline-block px-4 py-2 rounded-full"
        >
          Why Choose Ahueiza?
        </motion.p>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-black mb-16 max-w-4xl mx-auto"
        >
          &quot;Your only focus should be the trip. We handle all the stressful paperwork and bookings for you.&quot;
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 bg-white sm:inline-flex px-6 sm:px-8 py-6 rounded-3xl sm:rounded-full border border-gray-200 shadow-sm mx-auto"
        >
          <div className="flex -space-x-4">
            {[1,2,3].map(i => (
              <div key={i} className="w-12 h-12 rounded-full border-2 border-white relative overflow-hidden bg-gray-200">
                <Image 
                  src={`https://picsum.photos/seed/coloravatar${i}/100/100`} 
                  alt="Team Member" 
                  fill 
                  referrerPolicy="no-referrer"
                  className="object-cover" 
                />
              </div>
            ))}
          </div>
          <div className="text-center sm:text-left sm:pl-4">
            <p className="font-bold text-black">Proudly Nigerian</p>
            <p className="text-sm text-gray-500 font-medium">Helping Nigerians travel the world easily.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
