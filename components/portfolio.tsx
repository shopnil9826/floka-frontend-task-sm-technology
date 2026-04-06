'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'branding', 'ui/ux', 'web design', 'development'];

  const projects = [
    {
      id: 1,
      title: 'Modern E-commerce Platform',
      category: 'web design',
      image: '/images/portfolio-1.jpg',
      tags: ['web design', 'development'],
    },
    {
      id: 2,
      title: 'Brand Identity System',
      category: 'branding',
      image: '/images/portfolio-2.jpg',
      tags: ['branding'],
    },
    {
      id: 3,
      title: 'Mobile App Interface',
      category: 'ui/ux',
      image: '/images/portfolio-3.jpg',
      tags: ['ui/ux', 'mobile'],
    },
    {
      id: 4,
      title: 'Corporate Website Redesign',
      category: 'web design',
      image: '/images/portfolio-4.jpg',
      tags: ['web design', 'branding'],
    },
    {
      id: 5,
      title: 'SaaS Product Design',
      category: 'ui/ux',
      image: '/images/portfolio-5.jpg',
      tags: ['ui/ux', 'web design'],
    },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.tags.includes(selectedCategory));

  return (
    <section id="portfolio" className="w-full bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">Our Work</h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map((cat) => (
            <Button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              className={`capitalize text-sm ${
                selectedCategory === cat
                  ? 'bg-foreground text-background'
                  : 'border-foreground text-foreground hover:bg-foreground/10'
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg bg-muted h-64 mb-4">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground group-hover:opacity-60 transition-opacity">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-2 capitalize">
                {project.tags.join(' • ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
