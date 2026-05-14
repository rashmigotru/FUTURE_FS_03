import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, ShoppingBag, Truck, Users, Calendar, Gift } from 'lucide-react';
import { SERVICES } from '../data';

const iconMap = {
  Utensils,
  ShoppingBag,
  Truck,
  Users,
  Calendar,
  Gift,
};

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background-alt overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-[0.2em] uppercase mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Our Professional <span className="text-primary italic">Services</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-10 rounded-3xl glass border-white/5 group hover:bg-primary transition-all duration-500"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-black transition-colors duration-500">
                  <Icon className="w-8 h-8 text-primary group-hover:text-primary-light" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-black transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-white/60 leading-relaxed group-hover:text-black/80 transition-colors duration-500">
                  {service.description}
                </p>
                <div className="mt-8 flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.2em] group-hover:text-black transition-colors duration-500">
                  Learn More
                  <div className="w-8 h-px bg-primary group-hover:bg-black transition-colors duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
