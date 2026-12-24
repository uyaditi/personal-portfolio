'use client';

export function About() {
  return (
    <section id="about" className="relative py-20 px-6 bg-background cosmic-bg">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-l from-primary/20 to-transparent rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-1/2 left-1/4 w-96 h-96 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-3xl opacity-20" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary" />
            <h2 className="text-xs uppercase tracking-widest font-bold text-primary">About Me</h2>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            who am <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">i?</span>
          </h3>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left content */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.1)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lg font-bold text-background">01</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Passionate Developer</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    I&apos;m a creative problem-solver who loves building innovative digital experiences that push boundaries.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-secondary/30 bg-card/50 backdrop-blur-sm hover:border-secondary/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.1)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lg font-bold text-background">02</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Tech Explorer</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Always learning and experimenting with new technologies to stay at the forefront of development.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.1)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lg font-bold text-background">03</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Cosmic Thinker</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    I approach challenges with curiosity and wonder, seeing the universe in every line of code I write.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-secondary/30 bg-card/50 backdrop-blur-sm hover:border-secondary/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.1)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lg font-bold text-background">04</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Collaborative Builder</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    I thrive on teamwork and turning ideas into reality with clear communication and dedication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main about text */}
        <div className="mt-16 p-8 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 backdrop-blur-sm">
          <p className="text-lg text-foreground leading-relaxed text-center max-w-3xl mx-auto">
            I&apos;m a passionate developer with a cosmic vision, combining creativity and technical expertise to build extraordinary digital experiences. My journey is defined by continuous learning, bold ideas, and a commitment to pushing the boundaries of what&apos;s possible in web and app development. Whether exploring cutting-edge frameworks or crafting intuitive interfaces, I bring curiosity and dedication to every project. Let&apos;s create something amazing together.
          </p>
        </div>
      </div>
    </section>
  );
}
