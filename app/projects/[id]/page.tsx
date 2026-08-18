'use client';

import { use } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const project = projects.find(p => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter(p => p.id !== project.id).slice(0, 2);

  return (
    <main className="min-h-screen bg-ivory">
      {/* Hero Image */}
      <div className="relative h-[60vh] min-h-[400px] w-full">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-charcoal/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold max-w-4xl">
              {project.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-5xl py-24">
        {/* Project Details */}
        <div className="grid md:grid-cols-3 gap-16 mb-24">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-serif text-charcoal font-bold mb-6">About the Project</h2>
            <p className="text-lg text-charcoal/80 font-light leading-relaxed">
              {project.description}
            </p>
          </div>
          <div className="bg-white p-8 border border-charcoal/10 h-fit">
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-charcoal/50 mb-1">Design Style</h4>
                <p className="font-medium text-charcoal">{project.style}</p>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-charcoal/50 mb-1">Scope of Work</h4>
                <p className="font-medium text-charcoal">{project.scope}</p>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-charcoal/50 mb-1">Materials & Finishes</h4>
                <p className="font-medium text-charcoal">{project.materials}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="space-y-8 mb-24">
          {project.gallery?.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative h-[60vh] min-h-[400px] w-full"
            >
              <Image
                src={img}
                alt={`${project.title} Gallery Image ${i + 1}`}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center py-24 border-t border-charcoal/10">
          <h2 className="text-4xl font-serif text-charcoal font-bold mb-8">Want Something Similar?</h2>
          <Link href="/contact" className="inline-block px-10 py-5 bg-charcoal text-white font-medium hover:bg-gold transition-colors">
            Contact Us
          </Link>
        </div>

        {/* Related Projects */}
        <div className="pt-24 border-t border-charcoal/10">
          <h3 className="text-2xl font-serif text-charcoal font-bold mb-10">More Projects</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedProjects.map((p) => (
              <Link href={`/projects/${p.id}`} key={p.id} className="group relative h-80 overflow-hidden bg-charcoal block">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal/60 group-hover:bg-charcoal/40 transition-colors flex items-center justify-center">
                  <h4 className="text-2xl font-serif text-white font-bold">{p.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
