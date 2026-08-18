'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';
import { companyInfo } from '@/lib/data';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <main className="min-h-screen pt-24 pb-20 bg-white">
      <div className="container mx-auto px-6 max-w-7xl pt-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal font-bold mb-6">Contact Us</h1>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-serif text-charcoal font-bold mb-8">
              Contact Information
            </h2>
            
            <div className="space-y-10 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-light-taupe flex items-center justify-center text-charcoal flex-shrink-0">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-charcoal text-xl mb-2">Phone</h3>
                  <a href={`tel:${companyInfo.phone}`} className="text-charcoal/80 text-lg hover:text-gold transition-colors">
                    {companyInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-light-taupe flex items-center justify-center text-charcoal flex-shrink-0">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-charcoal text-xl mb-2">Address</h3>
                  <p className="text-charcoal/80 text-lg leading-relaxed max-w-xs">
                    {companyInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-light-taupe flex items-center justify-center text-charcoal flex-shrink-0">
                  <span className="font-bold font-serif text-xl">SA</span>
                </div>
                <div>
                  <h3 className="font-bold font-serif text-charcoal text-xl mb-2">Service Areas</h3>
                  <p className="text-charcoal/80 text-lg">
                    {companyInfo.serviceAreas}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-ivory p-8 md:p-12 shadow-sm border border-charcoal/5"
          >
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif text-charcoal font-bold mb-4">Request Received</h3>
                <p className="text-charcoal/70">Thank you for contacting Priya Interiors. Our team will get back to you shortly to discuss your dream space.</p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 px-8 py-3 bg-charcoal text-white hover:bg-gold transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">Full Name *</label>
                    <input type="text" id="name" required className="w-full px-4 py-3 bg-white border border-charcoal/10 focus:border-gold outline-none" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">Phone Number *</label>
                    <input type="tel" id="phone" required className="w-full px-4 py-3 bg-white border border-charcoal/10 focus:border-gold outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">Email</label>
                    <input type="email" id="email" className="w-full px-4 py-3 bg-white border border-charcoal/10 focus:border-gold outline-none" />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-charcoal mb-2">City *</label>
                    <input type="text" id="city" required className="w-full px-4 py-3 bg-white border border-charcoal/10 focus:border-gold outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-charcoal mb-2">Project Type</label>
                    <select id="projectType" className="w-full px-4 py-3 bg-white border border-charcoal/10 focus:border-gold outline-none">
                      <option value="">Select Option</option>
                      <option value="residential">Residential Interior</option>
                      <option value="kitchen">Modular Kitchen</option>
                      <option value="commercial">Commercial Interior</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-charcoal mb-2">Approximate Budget</label>
                    <input type="text" id="budget" className="w-full px-4 py-3 bg-white border border-charcoal/10 focus:border-gold outline-none" />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">Message *</label>
                  <textarea id="message" required rows={4} className="w-full px-4 py-3 bg-white border border-charcoal/10 focus:border-gold outline-none resize-none"></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-charcoal text-white font-medium text-lg hover:bg-gold transition-colors flex justify-center"
                >
                  {isSubmitting ? 'Sending...' : 'Request a Free Consultation'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
