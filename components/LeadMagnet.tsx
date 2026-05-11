'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function LeadMagnet() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-200 flex flex-col lg:flex-row">
          
          {/* Left Side: Colorful, minimal, bold */}
          <div className="lg:w-5/12 bg-black text-white p-10 md:p-16 flex flex-col justify-between relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-gray-900 rounded-full blur-3xl opacity-50 mix-blend-screen pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gray-800 rounded-full blur-3xl opacity-30 mix-blend-screen pointer-events-none"></div>

            <div className="relative z-10">
              <span className="small-caps text-gray-300 font-bold tracking-widest uppercase text-sm">Start Your Journey</span>
              <h2 className="font-serif text-4xl md:text-5xl font-medium mt-6 mb-6 leading-tight">
                Let&apos;s talk about your trip.
              </h2>
              <p className="text-gray-200 text-lg md:text-xl font-light">
                Fill out the short form, and our team will contact you quickly to help you start planning.
              </p>
            </div>

            <div className="relative z-10 mt-16 lg:mt-0">
               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mt-[15px] border border-white/20">
                 <p className="font-bold text-lg mb-2">Why talk to us?</p>
                 <ul className="space-y-3">
                   <li className="flex items-center gap-3 text-white">
                     <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                     <span>Free first review of your travel plans</span>
                   </li>
                   <li className="flex items-center gap-3 text-white">
                     <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                     <span>Honest advice on your visa chances</span>
                   </li>
                   <li className="flex items-center gap-3 text-white">
                     <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                     <span>Access to private flight & hotel deals</span>
                   </li>
                 </ul>
               </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-7/12 p-10 md:p-16 bg-white relative">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-24 h-24 bg-gray-100 text-black rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="font-serif text-4xl font-bold text-black mb-4">Message Sent!</h3>
                  <p className="text-gray-600 text-xl max-w-sm mx-auto">
                    Thank you. Someone from Ahueiza Peace Consult will contact you very soon.
                  </p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-12 text-black font-medium hover:text-gray-600 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handleSubmit} 
                  className="flex flex-col h-full justify-center"
                >
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Your Name</label>
                        <input 
                          required
                          type="text" 
                          className="w-full bg-gray-50 border-b-2 border-gray-200 px-0 py-3 focus:outline-none focus:border-black focus:bg-transparent transition-all placeholder:text-gray-400 rounded-none"
                          placeholder="e.g. John Doe"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Phone or Email</label>
                        <input 
                          required
                          type="text" 
                          className="w-full bg-gray-50 border-b-2 border-gray-200 px-0 py-3 focus:outline-none focus:border-black focus:bg-transparent transition-all placeholder:text-gray-400 rounded-none"
                          placeholder="080..."
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">What do you want us to do?</label>
                      <select 
                        required
                        className="w-full bg-gray-50 border-b-2 border-gray-200 px-0 py-3 focus:outline-none focus:border-black focus:bg-transparent transition-all text-black rounded-none cursor-pointer"
                      >
                        <option value="">Select a service...</option>
                        <option value="visa">Help me with my Visa</option>
                        <option value="flights">Book Flights for me</option>
                        <option value="accommodation">Book Hotels or Apartments</option>
                        <option value="consultation">I need full trip planning</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Where are you going? (Optional)</label>
                      <input 
                        type="text" 
                        className="w-full bg-gray-50 border-b-2 border-gray-200 px-0 py-3 focus:outline-none focus:border-black focus:bg-transparent transition-all placeholder:text-gray-400 rounded-none"
                        placeholder="e.g. London, UK or Canada"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-12">
                    <button 
                      type="submit" 
                      disabled={status === 'submitting'}
                      className="group inline-flex items-center justify-center gap-3 bg-black text-white rounded-full px-8 py-5 font-bold text-lg hover:bg-gray-800 transition-colors disabled:opacity-70 w-full md:w-auto"
                    >
                      {status === 'submitting' ? 'Please wait...' : 'Send Message'}
                      {status !== 'submitting' && (
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
