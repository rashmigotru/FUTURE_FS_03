import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../data';

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Images */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" 
                alt="Restaurant Interior" 
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-10 -right-10 hidden md:block w-72 rounded-2xl overflow-hidden border-8 border-background shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400" 
                alt="Chef at work" 
                className="w-full h-48 object-cover"
              />
            </motion.div>

            {/* Experience Badge */}
            <div className="absolute -top-6 -left-6 bg-primary text-black p-6 rounded-2xl shadow-xl">
              <p className="text-4xl font-bold font-serif">15+</p>
              <p className="text-xs font-bold uppercase tracking-widest leading-tight">Years Of<br />Excellence</p>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col justify-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Discover Our <span className="text-primary italic">Story</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/70 mb-6 leading-relaxed"
            >
              Founded in 2008, Royal Spice has been a cornerstone of authentic flavors and premium dining. 
              Our journey started with a simple passion: to bring the finest global spices to your table 
              in a sophisticated, modern setting.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/70 mb-10 leading-relaxed"
            >
              Every ingredient is handpicked, and every recipe is a result of meticulous experimentation by 
              our world-class chefs. We believe that dining is not just about food; it's about creating 
              memories that last a lifetime.
            </motion.p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-6 rounded-2xl glass border-white/5"
                >
                  <h3 className="text-3xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className="text-sm text-white/50 uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
