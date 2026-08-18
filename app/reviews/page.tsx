'use client';

import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { reviews, companyInfo } from '@/lib/data';
import Link from 'next/link';

export default function ReviewsPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-ivory">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 pt-12"
        >
          <div className="flex justify-center gap-2 text-gold mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={40} fill="currentColor" />
            ))}
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-charcoal font-bold mb-6">{companyInfo.rating} Google Rating</h1>
          <p className="text-xl text-charcoal/70 font-medium uppercase tracking-wider">
            Based on {companyInfo.reviewCount} Google Reviews
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 shadow-sm relative border border-charcoal/5"
            >
              <Quote size={40} className="absolute top-6 right-6 text-light-taupe opacity-30" />
              <div className="flex gap-1 text-gold mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-lg text-charcoal/90 font-serif italic mb-6 leading-relaxed">
                &quot;{review.text}&quot;
              </p>
              <p className="text-sm font-bold uppercase tracking-widest text-charcoal">
                — {review.author}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/contact" className="inline-block px-10 py-5 bg-charcoal text-white text-lg font-medium hover:bg-gold transition-colors">
            Start Your Project With Us
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
