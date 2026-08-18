'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/data';

const categories = ['All Projects', 'Residential', 'Kitchens', 'Bedrooms', 'Living Rooms', 'Commercial'];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'All Projects' || project.category === activeCategory
  );

  return (
    <main className="min-h-screen pt-24 pb-20 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 pt-12"
        >
          <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">Portfolio</span>
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal font-bold mb-8">Our Work</h1>
          <p className="text-charcoal/60 text-sm max-w-2xl mx-auto mb-8 font-light italic">
            * Portfolio visuals are currently representative design concepts and will be updated with actual project photographs.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-sm uppercase tracking-wider transition-colors ${
                  activeCategory === cat
                    ? 'bg-charcoal text-white'
                    : 'bg-transparent text-charcoal hover:bg-light-taupe'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden bg-ivory aspect-[4/3] cursor-pointer"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent flex flex-col justify-end p-8">
                  <span className="text-gold text-sm font-medium tracking-widest uppercase mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-3xl font-serif text-white font-bold mb-6">
                    {project.title}
                  </h3>
                  <Link 
                    href={`/projects/${project.id}`}
                    className="self-start px-6 py-2 bg-white text-charcoal text-sm font-medium hover:bg-gold hover:text-white transition-colors"
                  >
                    View Project
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
