'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    title: 'Senior Developer',
    company: 'Tech Company A',
    period: '2022 - Present',
    description: 'Leading the frontend team in building scalable web applications. Focused on performance optimization and user experience.',
    current: true,
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'Startup B',
    period: '2020 - 2022',
    description: 'Developed and maintained multiple web applications. Collaborated with cross-functional teams to deliver features.',
  },
  {
    id: 3,
    title: 'Junior Developer',
    company: 'Design Studio C',
    period: '2019 - 2020',
    description: 'Started my journey in web development, learned React and Node.js. Built responsive websites for clients.',
  },
];

export function Experience() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? experiences.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === experiences.length - 1 ? 0 : prev + 1));
  };

  const getVisibleIndices = () => {
    const indices = [];
    for (let i = -1; i <= 1; i++) {
      indices.push((currentIndex + i + experiences.length) % experiences.length);
    }
    return indices;
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section className="relative min-h-screen py-24 px-4 md:px-8 bg-background overflow-hidden">
      {/* Background gradient overlays */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl" />

      {/* Celestial decorative elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400/60 rounded-full" />
      <div className="absolute top-40 right-20 w-1.5 h-1.5 bg-purple-300/40 rounded-full" />
      <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-cyan-300/50 rounded-full" />

      <div className="relative max-w-6xl mx-auto z-10">
        {/* Section title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            My Experience
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Experience carousel container */}
        <div className="relative h-96 mb-8 flex items-center justify-center">
          {/* Floating boat */}
          <div
            className="absolute top-0 z-20 transition-all duration-700 ease-out"
            style={{
              left: `calc(${50 + (visibleIndices.indexOf(currentIndex) - 1) * 35}% - 40px)`,
            }}
          >
            <div className="animate-float">
              <svg
                width="80"
                height="60"
                viewBox="0 0 80 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-lg"
              >
                {/* Boat hull */}
                <path
                  d="M 15 40 L 20 35 L 60 35 L 65 40 Z"
                  fill="#d4af37"
                  stroke="#b8860b"
                  strokeWidth="1.5"
                />
                {/* Boat bottom */}
                <path
                  d="M 15 40 L 18 50 L 62 50 L 65 40"
                  fill="#c9a227"
                  stroke="#b8860b"
                  strokeWidth="1.5"
                />
                {/* Sail */}
                <path
                  d="M 40 35 L 42 10 L 50 30"
                  fill="#00d9ff"
                  fillOpacity="0.7"
                  stroke="#00d9ff"
                  strokeWidth="1"
                />
                {/* Sail post */}
                <line
                  x1="40"
                  y1="35"
                  x2="40"
                  y2="10"
                  stroke="#d4af37"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>

          {/* Experience cards */}
          <div className="relative w-full h-full flex items-center justify-center">
            {visibleIndices.map((index, position) => {
              const experience = experiences[index];
              const isCurrent = index === currentIndex;

              return (
                <div
                  key={experience.id}
                  className={`absolute transition-all duration-700 ease-out ${
                    isCurrent ? 'z-30 scale-100' : 'z-20 scale-75 opacity-60'
                  }`}
                  style={{
                    left: `${position === 0 ? '-25%' : position === 1 ? '50%' : '125%'}`,
                    transform: `translateX(-50%) ${
                      isCurrent ? 'scale(1)' : 'scale(0.75)'
                    }`,
                  }}
                >
                  <div className="w-80 h-80">
                    {/* Card with celestial border */}
                    <div className="relative w-full h-full p-8 rounded-lg bg-gradient-to-br from-slate-900/60 to-slate-950/60 border border-cyan-500/30 overflow-hidden group hover:border-cyan-400/60 transition-all duration-300">
                      {/* Celestial corner decorations */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-yellow-400/50" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-yellow-400/50" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-yellow-400/50" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-yellow-400/50" />

                      {/* Glow effect */}
                      <div
                        className={`absolute inset-0 rounded-lg ${
                          isCurrent
                            ? 'bg-gradient-to-br from-cyan-500/20 to-transparent opacity-100'
                            : 'opacity-0'
                        } transition-opacity duration-700 pointer-events-none`}
                      />

                      {/* Content */}
                      <div className="relative h-full flex flex-col justify-between">
                        {/* Current badge */}
                        {experience.current && (
                          <div className="mb-2">
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/50">
                              Current
                            </span>
                          </div>
                        )}

                        {/* Title and company */}
                        <div>
                          <h3 className="text-2xl font-bold text-cyan-400 mb-1">
                            {experience.title}
                          </h3>
                          <p className="text-yellow-400/80 font-semibold mb-2">
                            {experience.company}
                          </p>
                          <p className="text-sm text-purple-300/70 mb-4">
                            {experience.period}
                          </p>

                          {/* Decorative line */}
                          <div className="h-px bg-gradient-to-r from-yellow-400/50 via-cyan-400/50 to-transparent mb-4" />
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-300/80 leading-relaxed flex-grow">
                          {experience.description}
                        </p>

                        {/* Bottom decorative dots */}
                        <div className="flex gap-2 mt-4 justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400/60" />
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-400/60" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation controls */}
        <div className="flex items-center justify-center gap-6 mt-16">
          <button
            onClick={goToPrevious}
            className="p-3 rounded-full border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400/80 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30"
            aria-label="Previous experience"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Indicator dots */}
          <div className="flex gap-3">
            {experiences.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-cyan-400 w-8 shadow-lg shadow-cyan-500/50'
                    : 'bg-purple-500/50 hover:bg-purple-400/70'
                }`}
                aria-label={`Go to experience ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="p-3 rounded-full border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400/80 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30"
            aria-label="Next experience"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
