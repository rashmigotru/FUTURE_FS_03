import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920")',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-primary font-medium tracking-[0.3em] uppercase mb-4"
          >
            Welcome to Royal Spice
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Experience the <span className="text-primary italic">Taste</span> of Perfection
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed"
          >
            Indulge in a culinary journey where traditional spices meet modern innovation. 
            Every dish is a masterpiece crafted with passion and excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#menu" className="btn-primary flex items-center gap-2 group">
              Explore Menu
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#reservation" className="btn-outline flex items-center gap-2 group">
              Book a Table
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative Element */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="hidden lg:block absolute right-0 bottom-0 w-1/3 h-2/3 bg-primary/10 backdrop-blur-3xl rounded-tl-[200px] -z-0"
      />

      {/* Floating Badge */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 hidden xl:flex items-center gap-4 bg-white/5 backdrop-blur-lg p-4 rounded-2xl border border-white/10"
      >
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
          <Play className="text-black fill-current w-5 h-5 ml-1" />
        </div>
        <div>
          <p className="text-xs text-white/50 uppercase tracking-widest">Watch Our Story</p>
          <p className="text-sm font-semibold text-white">Culinary Artistry</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
