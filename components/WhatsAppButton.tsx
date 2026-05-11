'use client';

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: "spring" }}
      className="fixed bottom-6 right-6 z-50"
    >
      <a 
        href="https://wa.me/2348037678500?text=Hello%20Ahueiza%20Peace%20Consult!%20I%20would%20like%20to%20inquire%20about%20your%20services." 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-black text-white rounded-full shadow-lg shadow-black/20 hover:scale-110 transition-transform group relative"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 border-white/50 group-hover:scale-110 transition-transform" />
        <span className="absolute right-full mr-4 bg-black text-white text-sm font-bold py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          WhatsApp Us
        </span>
      </a>
    </motion.div>
  );
}
