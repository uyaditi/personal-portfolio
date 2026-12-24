'use client';

import { useEffect, useState } from 'react';

export function Hero() {
  const [stars, setStars] = useState<Array<{ x: number; y: number; size: number }>>([]);

  useEffect(() => {
    // Generate random stars
    const generatedStars = Array.from({ length: 100 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 cosmic-bg">
      {/* Animated background gradients */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Stars field */}
        <div className="absolute inset-0">
          {stars.map((star, i) => (
            <div
              key={i}
              className="star absolute rounded-full bg-white opacity-70"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animation: `twinkle ${3 + Math.random() * 2}s infinite`,
              }}
            />
          ))}
        </div>

        {/* Gradient orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/30 to-secondary/20 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary/30 to-primary/10 rounded-full blur-3xl opacity-20 animate-pulse" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Top label */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            A Message From Earth
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-pretty">
          <span className="block">Hello fellow</span>
          <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
            galaxy member
          </span>
        </h1>

        {/* Subheading with lines */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
          <div className="hidden md:block h-px w-12 bg-gradient-to-r from-transparent to-primary" />
          <h2 className="text-primary font-bold text-xl uppercase tracking-widest">I am Jay</h2>
          <div className="hidden md:block h-px w-12 bg-gradient-to-l from-transparent to-primary" />
        </div>

        {/* CTA Button */}
        <button className="relative px-8 py-3 font-semibold text-lg rounded-lg bg-primary text-background hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all duration-300 hover:scale-105 group overflow-hidden">
          <span className="relative z-10">Click to Open</span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
              <div className="w-1 h-2 bg-primary rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating shapes for cosmic effect */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-full opacity-30 float" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-secondary/20 rounded-full opacity-20 float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 border border-primary/10 rounded-full opacity-20 float" style={{ animationDelay: '4s' }} />
    </section>
  );
}
