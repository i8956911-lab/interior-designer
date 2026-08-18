import type {Metadata} from 'next';
import {Playfair_Display, Plus_Jakarta_Sans} from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Priya Interiors | Interior Designer in Mohali, Chandigarh & Tricity',
  description: 'Transform your home or commercial space with Priya Interiors, a trusted interior design studio in Mohali. Explore residential interiors, modular kitchens, bedrooms, living rooms and commercial design solutions.',
  openGraph: {
    title: 'Priya Interiors | Interior Designer in Mohali, Chandigarh & Tricity',
    description: 'Transform your home or commercial space with Priya Interiors, a trusted interior design studio in Mohali.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Priya Interiors | Interior Designer in Mohali',
    description: 'Transform your home or commercial space with Priya Interiors.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`scroll-smooth ${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans text-charcoal bg-ivory antialiased" suppressHydrationWarning>
        <Navbar />
        {children}
        <FloatingContact />
        <Footer />
      </body>
    </html>
  );
}
