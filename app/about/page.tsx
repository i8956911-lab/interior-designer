'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { companyInfo } from '@/lib/data';

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-ivory">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 pt-12"
        >
          <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">About Us</span>
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal font-bold mb-6">Designing Spaces Since 2019</h1>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6 text-lg text-charcoal/80 font-light leading-relaxed"
          >
            <p>
              At Priya Interiors, we believe every space has a story waiting to be told. Since 2019, we have been helping homeowners and businesses transform their ideas into beautifully designed interiors.
            </p>
            <p>
              From modern homes and modular kitchens to luxury bedrooms, offices and commercial spaces, we combine creativity, functionality and attention to detail to create spaces that feel uniquely yours.
            </p>
            
            <div className="pt-8 space-y-4">
              <h3 className="text-2xl font-serif text-charcoal font-bold mb-4">Why Choose Priya Interiors</h3>
              {[
                'Personalized design tailored to your lifestyle',
                'Thoughtful planning and material selection',
                'Quality-focused execution with attention to detail',
                'Transparent communication throughout the process'
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold" size={24} />
                  <span className="font-medium text-charcoal/90">{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <h4 className="font-bold text-charcoal mb-2">Areas Served:</h4>
              <p>{companyInfo.serviceAreas}</p>
            </div>

            <div className="pt-8">
              <Link href="/contact" className="inline-block px-8 py-4 bg-charcoal text-white font-medium hover:bg-gold transition-colors">
                Contact Us Today
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative h-[600px] w-full"
          >
            <Image
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?auto=format&fit=crop&w=800&q=80"
              alt="Designer working on interior plans"
              fill
              className="object-cover rounded-none shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-light-taupe -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-gold/30 -z-10" />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
