import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Ahueiza Peace Consult Services | Premium Travel & Visa Consultation',
  description: 'Ahueiza Peace Consult Services provides expert visa assistance, flight bookings, luxury accommodations, and comprehensive travel consultation globally. Experience stress-free travel planning with Nigeria\'s leading consultants.',
  keywords: ['travel consultation', 'visa assistance', 'flight booking', 'luxury travel', 'Nigeria travel agency', 'global travel experts'],
  authors: [{ name: 'Ahueiza Peace Consult Services' }],
  robots: 'index, follow',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-stone-900 bg-[#FAFAFA]" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
