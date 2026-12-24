'use client';

import React from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  planet: 'sun' | 'planet-blue' | 'planet-purple' | 'moon' | 'planet-gold';
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Portfolio Platform',
    description: 'A modern portfolio website showcasing projects and experiences with interactive animations and celestial theme design.',
    planet: 'sun',
  },
  {
    id: 2,
    title: 'Web Application',
    description: 'Full-stack web application built with Next.js, featuring real-time data updates and responsive design across all devices.',
    planet: 'planet-blue',
  },
  {
    id: 3,
    title: 'Mobile Experience',
    description: 'Progressive web app delivering native-like mobile experience with offline functionality and smooth performance optimization.',
    planet: 'planet-purple',
  },
  {
    id: 4,
    title: 'Data Dashboard',
    description: 'Interactive analytics dashboard with real-time metrics, visualizations, and comprehensive reporting capabilities for insights.',
    planet: 'moon',
  },
  {
    id: 5,
    title: 'AI Integration',
    description: 'Smart AI-powered features leveraging machine learning to enhance user experience and automate complex workflows efficiently.',
    planet: 'planet-gold',
  },
  {
    id: 6,
    title: 'Design System',
    description: 'Comprehensive UI component library and design tokens for consistent branding and accelerated development across projects.',
    planet: 'sun',
  },
];

// Planet and Moon SVG Components
const SunLogo = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16">
    <defs>
      <radialGradient id="sunGradient">
        <stop offset="0%" stopColor="#ffd700" />
        <stop offset="100%" stopColor="#ffb700" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="30" fill="url(#sunGradient)" />
    {/* Sun rays */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 50 + Math.cos(rad) * 35;
      const y1 = 50 + Math.sin(rad) * 35;
      const x2 = 50 + Math.cos(rad) * 45;
      const y2 = 50 + Math.sin(rad) * 45;
      return (
        <line
          key={angle}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#ffd700"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

const BluePlanetLogo = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16">
    <defs>
      <radialGradient id="bluePlanetGradient" cx="35%" cy="35%">
        <stop offset="0%" stopColor="#00d9ff" />
        <stop offset="70%" stopColor="#0099cc" />
        <stop offset="100%" stopColor="#003d7a" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="32" fill="url(#bluePlanetGradient)" />
    {/* Atmospheric bands */}
    <ellipse cx="50" cy="45" rx="32" ry="6" fill="rgba(0, 217, 255, 0.2)" />
    <ellipse cx="50" cy="58" rx="32" ry="5" fill="rgba(0, 153, 204, 0.15)" />
    {/* Ring */}
    <ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#00d9ff" strokeWidth="2" opacity="0.5" />
  </svg>
);

const PurplePlanetLogo = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16">
    <defs>
      <radialGradient id="purplePlanetGradient" cx="35%" cy="35%">
        <stop offset="0%" stopColor="#a855f7" />
        <stop offset="70%" stopColor="#7c3aed" />
        <stop offset="100%" stopColor="#4c1d95" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="32" fill="url(#purplePlanetGradient)" />
    {/* Storm spot */}
    <ellipse cx="62" cy="45" rx="12" ry="10" fill="rgba(168, 85, 247, 0.4)" />
    {/* Rings */}
    <ellipse cx="50" cy="50" rx="42" ry="10" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.4" />
  </svg>
);

const MoonLogo = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16">
    <defs>
      <radialGradient id="moonGradient" cx="40%" cy="40%">
        <stop offset="0%" stopColor="#e0e0e0" />
        <stop offset="100%" stopColor="#808080" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="32" fill="url(#moonGradient)" />
    {/* Craters */}
    <circle cx="55" cy="40" r="4" fill="rgba(100, 100, 100, 0.5)" />
    <circle cx="45" cy="55" r="5" fill="rgba(100, 100, 100, 0.4)" />
    <circle cx="62" cy="62" r="3" fill="rgba(100, 100, 100, 0.5)" />
    {/* Surface texture */}
    <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
  </svg>
);

const GoldPlanetLogo = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16">
    <defs>
      <radialGradient id="goldPlanetGradient" cx="35%" cy="35%">
        <stop offset="0%" stopColor="#ffd700" />
        <stop offset="60%" stopColor="#ccaa00" />
        <stop offset="100%" stopColor="#8B6914" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="32" fill="url(#goldPlanetGradient)" />
    {/* Surface bands */}
    <ellipse cx="50" cy="40" rx="32" ry="4" fill="rgba(255, 215, 0, 0.2)" />
    <ellipse cx="50" cy="60" rx="32" ry="4" fill="rgba(204, 170, 0, 0.15)" />
    {/* Decorative border */}
    <circle cx="50" cy="50" r="32" fill="none" stroke="#ffd700" strokeWidth="1.5" opacity="0.6" />
  </svg>
);

const getPlanetLogo = (planet: string) => {
  switch (planet) {
    case 'sun':
      return <SunLogo />;
    case 'planet-blue':
      return <BluePlanetLogo />;
    case 'planet-purple':
      return <PurplePlanetLogo />;
    case 'moon':
      return <MoonLogo />;
    case 'planet-gold':
      return <GoldPlanetLogo />;
    default:
      return <SunLogo />;
  }
};

export function Projects() {
  return (
    <section className="relative w-full py-20 px-4 md:px-8 lg:px-12">
      {/* Section Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent" />
      </div>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="text-center mb-4">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
            Featured Projects
          </h2>
        </div>
        <div className="flex justify-center gap-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto">
          Explore my journey through innovative projects and digital experiences crafted with passion and precision.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative group h-full"
            >
              {/* Card with celestial border */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />

              <div className="relative h-full p-6 rounded-lg border-2 border-primary/40 bg-card/60 backdrop-blur-sm hover:border-primary/80 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 flex flex-col">
                {/* Corner decorations - top left */}
                <div className="absolute top-3 left-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <div className="w-1 h-1 bg-primary/50 rounded-full" />
                  </div>
                </div>

                {/* Corner decorations - top right */}
                <div className="absolute top-3 right-3 flex gap-1">
                  <div className="w-1 h-1 bg-primary/50 rounded-full" />
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>

                {/* Corner decorations - bottom left */}
                <div className="absolute bottom-3 left-3 flex gap-1">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  <div className="w-1 h-1 bg-secondary/50 rounded-full" />
                </div>

                {/* Corner decorations - bottom right */}
                <div className="absolute bottom-3 right-3 flex gap-1">
                  <div className="w-1 h-1 bg-secondary/50 rounded-full" />
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                </div>

                {/* Planet Logo */}
                <div className="mb-4 flex justify-center">
                  <div className="text-primary drop-shadow-lg">
                    {getPlanetLogo(project.planet)}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-3 text-center">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-center">
                    {project.description}
                  </p>
                </div>

                {/* Decorative dots at bottom */}
                <div className="mt-6 flex justify-center gap-2 pt-4 border-t border-primary/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="max-w-7xl mx-auto mt-16 flex justify-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
          <div className="text-xs text-muted-foreground">More coming soon</div>
          <div className="h-px w-12 bg-gradient-to-l from-primary to-transparent" />
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}
