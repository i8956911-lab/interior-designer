'use client';

import { motion } from 'motion/react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { companyInfo } from '@/lib/data';
import Link from 'next/link';

export default function FloatingContact() {
  const whatsappMsg = encodeURIComponent('Hello, I am interested in your interior design services.');

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Enquiry Button */}
      <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}>
        <Link
          href="/contact"
          className="w-12 h-12 md:w-14 md:h-14 bg-charcoal text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
          aria-label="Book a Consultation"
          title="Book a Consultation"
        >
          <Calendar size={24} />
        </Link>
      </motion.div>
      
      {/* Call Button */}
      <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }}>
        <a
          href={`tel:${companyInfo.phone}`}
          className="w-12 h-12 md:w-14 md:h-14 bg-gold text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
          aria-label="Call Us"
          title="Call Us"
        >
          <Phone size={24} />
        </a>
      </motion.div>

      {/* WhatsApp Button */}
      <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.0 }}>
        <a
          href={`https://wa.me/${companyInfo.phone}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 md:w-14 md:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      </motion.div>
    </div>
  );
}
