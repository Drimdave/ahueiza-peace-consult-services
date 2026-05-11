'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-white border-b border-gray-200">
      <div className="max-w-screen-xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16 text-center"
        >
          <span className="small-caps text-black font-bold mb-4 inline-block bg-gray-100 px-4 py-2 rounded-full">Global Reach</span>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-medium text-black mt-2">Where Can We Take You?</h2>
          <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">We help you travel to any country in the world without the usual stress.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[280px]">
          {/* Box 1: North America & Europe (Wide) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 rounded-3xl p-8 flex flex-col justify-end hover:shadow-lg transition-shadow relative overflow-hidden group min-h-[300px]"
          >
            <Image
              src="https://picsum.photos/seed/europeantravel/1200/800"
              alt="Europe and Americas"
              fill
              referrerPolicy="no-referrer"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
            <div className="relative z-10">
              <h3 className="font-serif text-3xl font-bold mb-3 text-white">US, Canada, UK & Europe</h3>
              <p className="text-white text-lg max-w-md">Get your visas sorted easily. We handle the paperwork so you don&apos;t have to worry about rejections.</p>
            </div>
          </motion.div>

          {/* Box 2: Middle East & Asia (Tall) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-1 md:row-span-2 rounded-3xl p-8 flex flex-col hover:shadow-lg transition-shadow relative overflow-hidden group min-h-[400px]"
          >
            <Image
              src="https://picsum.photos/seed/dubaitravel/800/1200"
              alt="Middle East and Asia"
              fill
              referrerPolicy="no-referrer"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/80" />
            <div className="relative z-10 flex flex-col h-full">
              <div>
                <h3 className="font-serif text-3xl font-bold mb-3 text-white">Middle East & Asia</h3>
                <p className="text-white text-lg mb-8">Dubai, Qatar, China, Japan. Whether for business or holiday, we make the process smooth.</p>
              </div>
              <div className="mt-auto bg-white/10 p-6 rounded-2xl border border-white/20 shadow-sm backdrop-blur-md">
                <span className="block text-xs font-bold text-white uppercase tracking-widest mb-1">Popular</span>
                <span className="block text-xl font-bold text-white leading-tight">Dubai Visas in 48hrs</span>
              </div>
            </div>
          </motion.div>

          {/* Box 3: African Countries (Standard) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-1 rounded-3xl p-8 flex flex-col justify-end hover:shadow-lg transition-shadow relative overflow-hidden group min-h-[280px]"
          >
            <Image
              src="https://picsum.photos/seed/africasafari/800/800"
              alt="African Safaris"
              fill
              referrerPolicy="no-referrer"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
            <div className="relative z-10">
              <h3 className="font-serif text-2xl font-bold mb-3 text-white">African Safaris & Tours</h3>
              <p className="text-white text-lg">Kenya, South Africa, Egypt, Rwanda and more top spots in Africa.</p>
            </div>
          </motion.div>

          {/* Box 4: Anywhere Else (Standard) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-1 rounded-3xl p-8 flex flex-col justify-end hover:shadow-lg transition-shadow relative overflow-hidden group min-h-[280px]"
          >
            <Image
              src="https://picsum.photos/seed/tropicalisland/800/800"
              alt="Anywhere Else"
              fill
              referrerPolicy="no-referrer"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
            <div className="relative z-10">
              <h3 className="font-serif text-2xl font-bold mb-3 text-white">Anywhere Else</h3>
              <p className="text-white text-lg">Caribbean islands, Australia, South America? Just tell us where you want to go.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
