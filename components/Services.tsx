'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

const services = [
  {
    id: '01',
    title: 'Visa Application',
    description: 'We guide you through the process of getting visas for the US, UK, Canada, and Schengen countries with high success rates.',
    image: 'https://picsum.photos/seed/visapassport/800/1000',
    color: 'text-black'
  },
  {
    id: '02',
    title: 'Flight Booking',
    description: 'We find the best flight routes and prices for you, whether you want economy, business, or first-class travel.',
    image: 'https://picsum.photos/seed/flightcolored/800/1000',
    color: 'text-black'
  },
  {
    id: '03',
    title: 'Hotel Reservations',
    description: 'We book comfortable, safe, and beautiful hotels or apartments around the world to match your budget and taste.',
    image: 'https://picsum.photos/seed/hotelcolored/800/1000',
    color: 'text-black'
  },
  {
    id: '04',
    title: 'Travel Guidance',
    description: 'We provide one-on-one advice and chat with you on WhatsApp anytime during your trip to make sure you are safe and happy.',
    image: 'https://picsum.photos/seed/guidancecolored/800/1000',
    color: 'text-black'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white text-black border-t border-gray-200">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-20 flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8"
        >
          <p className="small-caps text-black font-bold bg-gray-100 px-4 py-2 rounded-full">Our Main Services</p>
          <h2 className="font-serif text-5xl md:text-6xl font-medium">What We Do.</h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className="flex flex-col md:flex-row pb-12 group last:pb-0"
            >
              <div className="md:w-1/4 flex flex-row md:flex-col justify-between mb-4 md:mb-0">
                <span className={`font-serif text-4xl font-bold ${service.color}`}>{service.id}</span>
              </div>
              
              <div className="md:w-1/3 pr-8 mb-6 md:mb-0">
                <h3 className="font-serif text-3xl font-medium mb-4 text-black">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {service.description}
                </p>
              </div>
              
              <div className="md:w-5/12 overflow-hidden aspect-[16/9] md:aspect-auto md:h-72 relative ml-auto rounded-3xl border-4 border-white shadow-xl shadow-gray-200/50">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
