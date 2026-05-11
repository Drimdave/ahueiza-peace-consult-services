'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div id="home" className="relative min-h-[100svh] flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-12 pt-32 overflow-hidden bg-white">
      <div className="absolute inset-0 z-0 opacity-20">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="w-full h-full relative"
        >
          <Image 
            src="https://picsum.photos/seed/nigeriantravel/2000/1200"
            alt="Beautiful travel destination"
            fill
            priority
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />
      </div>

      <div className="relative z-20 w-full max-w-screen-2xl mx-auto flex flex-col items-start text-black">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
           <span className="small-caps mb-6 block text-black font-bold bg-gray-100 px-4 py-2 rounded-full shadow-sm">Trusted Travel & Visa Experts in Nigeria</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[12vw] sm:text-[9vw] md:text-8xl lg:text-9xl title-text mb-8 max-w-5xl font-medium text-black"
        >
          Global Access. <br/><span className="text-black font-bold">Absolute Peace.</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full border-t border-gray-200 pt-8 mt-12 gap-8"
        >
          <p className="text-base md:text-xl text-gray-600 max-w-2xl leading-relaxed">
            We handle the heavy lifting. From stress-free visas and flight bookings to the best hotel accommodations, so you can travel with zero worries.
          </p>
          
          <Link 
            href="#contact" 
            className="group flex items-center justify-center px-10 py-5 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-colors shadow-lg shadow-black/20 md:text-lg whitespace-nowrap"
          >
            Start Your Trip
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
