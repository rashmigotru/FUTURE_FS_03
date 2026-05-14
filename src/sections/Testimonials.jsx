import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding bg-background-alt overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-[0.2em] uppercase mb-4"
          >
            Guest Reviews
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            What Our <span className="text-primary italic">Customers</span> Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-10 rounded-3xl glass border-white/5 flex flex-col"
            >
              <div className="absolute top-8 right-8 text-primary/20">
                <Quote className="w-16 h-16 fill-current" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < testimonial.rating ? 'text-primary fill-current' : 'text-white/20'}`} 
                  />
                ))}
              </div>

              <p className="text-lg text-white/80 italic mb-8 flex-grow leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30 p-0.5">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-widest text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-primary/70">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand Bar */}
        <div className="mt-24 pt-12 border-t border-white/5">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             <span className="text-2xl font-bold font-serif italic">CulinaryTimes</span>
             <span className="text-2xl font-bold font-serif italic">Gourmet</span>
             <span className="text-2xl font-bold font-serif italic">ChefChoice</span>
             <span className="text-2xl font-bold font-serif italic">TastyNetwork</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
