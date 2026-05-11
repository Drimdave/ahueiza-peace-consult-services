'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqCategories = [
  {
    title: "Visa & Travel Basics",
    questions: [
      {
        q: "Which countries do you help get visas for?",
        a: "We help with visas for the US, UK, Canada, Schengen European countries, Dubai, China, African countries, and anywhere else in the world you want to go. Just let us know!"
      },
      {
        q: "Can you promise I will get the visa?",
        a: "No honest agency can promise a visa, because the embassy makes the final decision. But we check your documents properly and use our strong experience so your chances of approval are very high."
      },
      {
        q: "How long does the visa process take?",
        a: "It depends on the embassy and the country. Some take a few days, others take months. We will always tell you the truthful timeline before we start."
      }
    ]
  },
  {
    title: "Booking & Setup",
    questions: [
      {
        q: "Do you only book expensive flights?",
        a: "Not at all! We book economy, business, and first-class flights depending on your budget. We just make sure you get a safe route and good price without the stress."
      },
      {
        q: "Do you help with hotels and airport pick-up?",
        a: "Yes! We can book your hotels, short-let apartments, and arrange for someone to pick you up from the airport when you land."
      },
      {
        q: "How does the travel support work?",
        a: "We give you a direct WhatsApp number. You can chat with us anytime while you travel if your flight is delayed or you need quick help. We won't abandon you."
      }
    ]
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white border-b border-gray-200">
      <div className="max-w-screen-xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-black tracking-tight leading-tight">Frequently<br/>asked questions</h2>
          <p className="text-xl text-gray-500 mt-6 max-w-lg">We&apos;re here to help with any questions you have about our services, travel, and visas.</p>
        </motion.div>
        
        <div className="flex flex-col gap-16">
          {faqCategories.map((cat, catIndex) => (
             <div key={catIndex} className="flex flex-col border-t border-gray-200 md:flex-row pt-12 gap-8 md:gap-16">
                <div className="md:w-1/3">
                  <h3 className="text-3xl font-medium text-black tracking-tight sticky top-28">{cat.title}</h3>
                </div>
                
                <div className="md:w-2/3 flex flex-col">
                  {cat.questions.map((faq, qIndex) => {
                    const id = `${catIndex}-${qIndex}`;
                    const isOpen = openId === id;
                    
                    return (
                      <div key={qIndex} className="border-b border-gray-200 last:border-0">
                        <button 
                          onClick={() => toggleFAQ(id)}
                          className="w-full flex items-center justify-between py-6 text-left group hover:text-gray-600 transition-colors"
                        >
                          <span className="text-lg md:text-xl font-medium pr-8">{faq.q}</span>
                          <span className="text-gray-400 group-hover:text-black transition-colors shrink-0">
                            {isOpen ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                          </span>
                        </button>
                        
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pb-8 text-gray-600 leading-relaxed text-lg">
                                {faq.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}
