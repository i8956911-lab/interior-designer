'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Phone, MessageCircle, ArrowRight, Star } from 'lucide-react';
import { services, projects, companyInfo } from '@/lib/data';

export default function Home() {
  const topServices = services.slice(0, 4);
  const featuredProjects = projects.slice(0, 4);

  return (
    <main className="min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury modern living room interior"
            fill
            priority
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-charcoal/60" />
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="mb-6 flex flex-col items-center gap-2">
              <div className="flex gap-1 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-white/90 text-sm font-medium tracking-wider uppercase">
                {companyInfo.rating} Google Rating | {companyInfo.reviewCount} Reviews
              </p>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-bold max-w-4xl leading-tight mb-6">
              Your Dream Space, Beautifully Designed.
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mb-12 font-light">
              We transform homes and commercial spaces into elegant, functional and inspiring interiors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
              <Link
                href="/projects"
                className="px-10 py-5 bg-gold text-white font-medium hover:bg-gold/90 transition-colors text-lg"
              >
                View Our Projects
              </Link>
              <Link
                href="/contact"
                className="px-10 py-5 bg-transparent border-2 border-white text-white font-medium hover:bg-white hover:text-charcoal transition-colors text-lg"
              >
                Get Free Consultation
              </Link>
            </div>

            <p className="text-white/70 text-sm uppercase tracking-widest font-medium">
              Designing Beautiful Spaces Since {companyInfo.established}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. QUICK SERVICES */}
      <section className="py-24 bg-light-taupe">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">What We Design</span>
              <h2 className="text-4xl md:text-5xl font-serif text-charcoal font-bold">Premium Services</h2>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Link href="/services" className="inline-flex items-center text-charcoal font-medium hover:text-gold transition-colors uppercase tracking-wider">
                Explore All Services <ArrowRight size={20} className="ml-2" />
              </Link>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {topServices.map((service, i) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[400px] overflow-hidden"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent flex flex-col justify-end p-10">
                  <h3 className="text-3xl font-serif text-white font-bold mb-3">{service.title}</h3>
                  <p className="text-white/80 font-light mb-6 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    {service.description}
                  </p>
                  <Link href="/services" className="text-gold font-medium uppercase tracking-wider text-sm flex items-center">
                    Read More <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal font-bold">Featured Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {featuredProjects.map((project, i) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-[4/3] overflow-hidden"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/20 transition-colors" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="bg-white p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gold text-xs font-medium tracking-widest uppercase mb-2 block">{project.category}</span>
                    <h3 className="text-2xl font-serif text-charcoal font-bold mb-4">{project.title}</h3>
                    <Link href={`/projects/${project.id}`} className="text-charcoal font-medium text-sm hover:text-gold transition-colors inline-flex items-center">
                      View Project <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/projects" className="inline-flex items-center px-10 py-5 border-2 border-charcoal text-charcoal font-medium hover:bg-charcoal hover:text-white transition-colors text-lg uppercase tracking-wider">
              View All Projects <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SHORT ABOUT / WHY CHOOSE US */}
      <section className="py-24 bg-ivory">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">About {companyInfo.shortName}</span>
              <h2 className="text-4xl md:text-5xl font-serif text-charcoal font-bold mb-8">Designed Around You.</h2>
              <p className="text-lg text-charcoal/80 font-light mb-10 leading-relaxed">
                &quot;Every home and space is different. At Priya Interiors, we combine creativity, functionality and thoughtful planning to transform your ideas into spaces you&apos;ll love.&quot;
              </p>
              
              <div className="space-y-4 mb-10">
                {['Personalized Design', 'Quality-Focused Execution', 'End-to-End Support'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-gold" size={24} />
                    <span className="text-lg font-medium text-charcoal">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="inline-flex items-center text-gold font-medium uppercase tracking-wider hover:text-charcoal transition-colors">
                Know More About Us <ArrowRight size={20} className="ml-2" />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-[600px] w-full">
              <Image
                src="https://images.unsplash.com/photo-1531834685032-c3cb3713f092?auto=format&fit=crop&w=800&q=80"
                alt="Interior design planning"
                fill
                className="object-cover rounded-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 w-2/3 h-2/3 border-l-4 border-b-4 border-gold -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT CTA */}
      <section className="relative py-32 flex items-center justify-center bg-charcoal">
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1920&q=80"
            alt="Beautiful interior space"
            fill
            className="object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-serif text-white font-bold mb-6">
              Let&apos;s Design Your Dream Space.
            </h2>
            <p className="text-xl text-white/80 font-light mb-16">
              Tell us about your project and take the first step toward transforming your space.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Call */}
              <div className="bg-white/10 backdrop-blur-md p-8 border border-white/20 flex flex-col items-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white mb-6">
                  <Phone size={32} />
                </div>
                <h3 className="text-xl font-serif text-white font-bold mb-2">Call Us</h3>
                <p className="text-white/70 mb-6">{companyInfo.phoneDisplay}</p>
                <a href={`tel:${companyInfo.phone}`} className="w-full py-4 bg-white text-charcoal font-medium hover:bg-gold hover:text-white transition-colors">
                  Call Now
                </a>
              </div>

              {/* WhatsApp */}
              <div className="bg-white/10 backdrop-blur-md p-8 border border-white/20 flex flex-col items-center">
                <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white mb-6">
                  <MessageCircle size={32} />
                </div>
                <h3 className="text-xl font-serif text-white font-bold mb-2">WhatsApp Us</h3>
                <p className="text-white/70 mb-6">{companyInfo.phoneDisplay}</p>
                <a href={`https://wa.me/${companyInfo.phone}?text=${encodeURIComponent('Hello, I am interested in your interior design services.')}`} target="_blank" rel="noopener noreferrer" className="w-full py-4 bg-white text-charcoal font-medium hover:bg-[#25D366] hover:text-white transition-colors">
                  Chat on WhatsApp
                </a>
              </div>

              {/* Book */}
              <div className="bg-white/10 backdrop-blur-md p-8 border border-white/20 flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-charcoal mb-6">
                  <Star size={32} />
                </div>
                <h3 className="text-xl font-serif text-white font-bold mb-2">Book a Consultation</h3>
                <p className="text-white/70 mb-6">Free Expert Guidance</p>
                <Link href="/contact" className="w-full py-4 bg-charcoal text-white font-medium border border-white/20 hover:bg-gold hover:border-gold transition-colors block">
                  Send Enquiry
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
