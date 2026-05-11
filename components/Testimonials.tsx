'use client';

import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: "Oluwaseun Teniola",
    text: "Ahueiza Peace Consult transformed my US visa application. They checked all my documents perfectly, and I got my visa without any issues. They are really the best.",
    avatar: "https://picsum.photos/seed/user1/100/100"
  },
  {
    name: "Chioma Adebayo",
    text: "Booking my honeymoon through them was the best decision. They got us a beautiful apartment in Santorini and handled all our flights. We felt very relaxed.",
    avatar: "https://picsum.photos/seed/user2/100/100"
  },
  {
    name: "Chinedu Okafor",
    text: "Having them on WhatsApp while I was traveling was amazing. My flight out of Lagos got delayed, and they quickly helped me fix my connections. Highly recommended!",
    avatar: "https://picsum.photos/seed/user3/100/100"
  },
  {
    name: "Aisha Mohammed",
    text: "I wanted to study in Canada but the paperwork was too much. They took over everything, from school application to visa processing. Now I am in Toronto!",
    avatar: "https://picsum.photos/seed/user4/100/100"
  },
  {
    name: "Femi Peters",
    text: "Very honest and straight to the point. They won't promise you lies. They gave me the right advice and my UK business visa was approved in 2 weeks.",
    avatar: "https://picsum.photos/seed/user5/100/100"
  },
  {
    name: "Grace Nwachukwu",
    text: "I go to Dubai every month to buy goods. Ahueiza handles my visas and tickets. It's like having a personal travel assistant. Very reliable team.",
    avatar: "https://picsum.photos/seed/user6/100/100"
  }
];

export default function Testimonials() {
  return (
    <section id="stories" className="py-24 bg-white border-b border-gray-200">
      <div className="max-w-screen-xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-black mt-2 mb-10">Trusted by travelers everywhere.</h2>
          
          {/* Stats row like the design inspiration */}
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 mb-16">
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl font-bold text-black mb-2">98%</p>
              <p className="text-gray-500 font-medium">Visa Success</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center gap-1 mb-2 mt-2">
                 {[1,2,3,4,5].map(star => <Star key={star} className="w-8 h-8 fill-black text-black" />)}
              </div>
              <p className="text-gray-500 font-medium">5-Star Ratings</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl font-bold text-black mb-2">1,000+</p>
              <p className="text-gray-500 font-medium">Happy Clients</p>
            </div>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: i * 0.1 }}
               className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col"
             >
               <div className="flex items-center gap-4 mb-4">
                 <Image 
                   src={t.avatar} 
                   alt={t.name} 
                   width={48} 
                   height={48} 
                   className="rounded-full object-cover" 
                   referrerPolicy="no-referrer" 
                 />
                 <div>
                    <h4 className="font-bold text-black">{t.name}</h4>
                    <div className="flex gap-0.5 mt-1">
                      {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-black text-black" />)}
                    </div>
                 </div>
               </div>
               <p className="text-gray-700 leading-relaxed">
                 &quot;{t.text}&quot;
               </p>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
