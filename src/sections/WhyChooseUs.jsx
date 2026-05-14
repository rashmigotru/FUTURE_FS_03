import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, UserCheck, ShieldCheck, Zap, Crown, DollarSign } from 'lucide-react';
import { REASONS } from '../data';

const iconMap = {
  Leaf,
  UserCheck,
  ShieldCheck,
  Zap,
  Crown,
  DollarSign,
};

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-[0.2em] uppercase mb-4"
            >
              Our Philosophy
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-8"
            >
              Why People <span className="text-primary italic">Choose</span> Royal Spice
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 mb-12 leading-relaxed max-w-lg"
            >
              We don't just serve food; we serve an experience. From the farm-fresh ingredients 
              to the exquisite presentation, every detail is designed to delight your senses.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {REASONS.map((reason, index) => {
                const Icon = iconMap[reason.icon];
                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-2 uppercase tracking-widest text-sm">{reason.title}</h4>
                      <p className="text-white/50 text-xs leading-relaxed">{reason.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
             <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800" 
                alt="Exquisite Dish" 
                className="w-full h-[600px] object-cover"
              />
            </motion.div>
            
            {/* Decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/20 rounded-full -z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-full -z-0" />
            
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 z-20 glass p-8 rounded-3xl border-white/10 shadow-2xl hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center">
                   <Crown className="text-black w-8 h-8" />
                </div>
                <div>
                  <p className="text-primary font-bold text-2xl">Premium</p>
                  <p className="text-white/50 uppercase tracking-widest text-[10px]">Quality Guaranteed</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
