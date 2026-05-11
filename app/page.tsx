import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Highlight from '@/components/Highlight';
import Stats from '@/components/Stats';
import Destinations from '@/components/Destinations';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import LeadMagnet from '@/components/LeadMagnet';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Highlight />
      <Stats />
      <Destinations />
      <Testimonials />
      <FAQ />
      <LeadMagnet />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
