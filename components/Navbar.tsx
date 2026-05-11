'use client';

import Link from 'next/link';
import { motion, useScroll, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsub = scrollY.on('change', (v) => setIsScrolled(v > 50));
    return () => unsub();
  }, [scrollY]);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Happy Clients', href: '#stories' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-6 mt-4 ${
          isScrolled ? 'py-0' : 'py-2'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto">
          <div className={`rounded-full flex items-center justify-between px-6 py-4 transition-all duration-500 ${isScrolled ? 'shadow-xl bg-white border border-gray-200' : 'bg-white/80 backdrop-blur-md shadow-sm border border-gray-200'}`}>
            <Link href="#home" className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-black">Ahueiza</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8 font-medium">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href} 
                  className="text-gray-600 hover:text-black transition-colors text-sm font-bold uppercase tracking-wide"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link 
                href="#contact" 
                className="hidden sm:block text-sm font-bold bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors shadow-md shadow-black/20"
              >
                Contact Us
              </Link>
              
              <button 
                className="md:hidden text-black p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 items-center text-center mt-12">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-serif font-bold text-black"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                href="#contact" 
                className="mt-4 text-lg font-bold bg-black text-white px-10 py-4 rounded-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
