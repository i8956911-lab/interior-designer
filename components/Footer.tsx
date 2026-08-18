'use client';

import Link from 'next/link';
import { Facebook, Linkedin } from 'lucide-react';
import { companyInfo } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-24 mb-16">
          
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-serif font-bold tracking-tight mb-4 block">
              <span className="text-white">PRIYA</span>
              <span className="text-gold"> INTERIORS</span>
              <span className="text-white/60 text-sm ml-2 font-sans font-normal hidden sm:inline">(MOHALI)</span>
            </Link>
            <p className="text-white/70 font-serif italic text-lg mb-6">
              Interior Design | Home Interiors | Commercial Interiors
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-white/90">Quick Links</h4>
            <ul className="flex flex-wrap gap-4">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => {
                const href = item === 'Home' ? '/' : `/${item.toLowerCase()}`;
                return (
                  <li key={item} className="w-1/3">
                    <Link
                      href={href}
                      className="text-white/70 hover:text-gold transition-colors text-sm uppercase tracking-wider"
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-white/90">Contact</h4>
            <div className="space-y-4 text-white/70 font-light text-sm mb-8">
              <p>Phone: <a href={`tel:${companyInfo.phone}`} className="hover:text-gold transition-colors font-medium text-white">{companyInfo.phoneDisplay}</a></p>
              <p>Address: <br/>{companyInfo.address}</p>
            </div>
            <div className="flex gap-4">
              <a
                href={companyInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-colors text-white"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={companyInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-colors text-white"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Priya Interiors. All Rights Reserved.</p>
          <p className="font-serif italic tracking-wide text-white/70">Designed with creativity. Built around your lifestyle.</p>
        </div>
      </div>
    </footer>
  );
}
