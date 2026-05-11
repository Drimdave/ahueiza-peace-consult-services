import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 overflow-hidden relative">
      <div className="max-w-screen-xl mx-auto px-6 relative z-20">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12 border-b border-white/10 pb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium max-w-3xl tracking-tight text-white/90 leading-tight">
            Discover how Ahueiza can help <span className="text-white">you travel the world without stress.</span>
          </h2>
          
          <Link href="#contact" className="group flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors shrink-0 shadow-lg shadow-white/20">
            <span className="bg-black text-white rounded-full p-1 group-hover:bg-black/90 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </span>
            Start Your Trip
          </Link>
        </div>
        
        {/* Middle Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-16">
          <div className="md:col-span-5 lg:col-span-5">
             <div className="font-serif text-2xl font-bold tracking-widest text-white mb-6 uppercase">Ahueiza</div>
             <p className="text-white text-lg max-w-sm mb-12">
               Handling the heavy lifting of visas, flights, and hotels so you can just pack your bags and go.
             </p>
          </div>
          
          <div className="md:col-span-7 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-white font-bold mb-6 tracking-widest text-xs uppercase">Links</h4>
              <ul className="space-y-4 text-white text-sm">
                <li><Link href="#home" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link href="#destinations" className="hover:text-white transition-colors">Destinations</Link></li>
                <li><Link href="#contact" className="hover:text-white transition-colors">Contact us</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 tracking-widest text-xs uppercase">Services</h4>
              <ul className="space-y-4 text-white text-sm">
                <li><Link href="#services" className="hover:text-white transition-colors">Visa Application</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors">Flight Booking</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors">Hotel Reservation</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors">Travel Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 tracking-widest text-xs uppercase">Socials</h4>
              <ul className="space-y-4 text-white text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter (X)</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                <li><a href="https://wa.me/2348037678500?text=Hello%20Ahueiza%20Peace%20Consult!%20I%20would%20like%20to%20inquire%20about%20your%20services." target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Bottom Small Text */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs font-mono text-white mb-8 z-20 relative">
          <p>&copy; COPYRIGHT {new Date().getFullYear()} AHUEIZA PEACE CONSULT</p>
          <div className="flex gap-4 uppercase mt-4 md:mt-0 tracking-widest">
             <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
             <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
      
      {/* Massive Background Text */}
      <div className="w-full relative z-0 flex justify-center pointer-events-none select-none translate-y-24 md:translate-y-36 lg:translate-y-48">
        <h1 className="font-serif font-bold text-[22vw] leading-none text-[#181818] tracking-tighter m-0 p-0 text-center w-full">
          AHUEIZA
        </h1>
      </div>
    </footer>
  );
}
