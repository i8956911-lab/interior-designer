'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/lib/data';

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-light-taupe">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 pt-12"
        >
          <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal font-bold mb-6">Professional Services</h1>
          <p className="text-lg text-charcoal/70 font-light max-w-2xl mx-auto">
            From complete home makeovers to specialized room designs and commercial spaces, we offer comprehensive interior solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
              className="bg-ivory flex flex-col h-full shadow-sm"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-serif text-charcoal font-bold mb-3">
                  {service.title}
                </h3>
                <p className="text-charcoal/70 mb-8 font-light leading-relaxed flex-1">
                  {service.description}
                </p>
                <Link
                  href="/contact"
                  className="inline-block px-6 py-3 bg-charcoal text-white text-sm font-medium hover:bg-gold transition-colors text-center mt-auto"
                >
                  Enquire Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
