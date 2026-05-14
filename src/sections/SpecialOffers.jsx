import React from 'react';
import { motion } from 'framer-motion';
import { Tag, ArrowRight } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data';

const SpecialOffers = () => {
  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-[0.2em] uppercase mb-4"
            >
              Exclusive Deals
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold"
            >
              Special <span className="text-primary italic">Offers</span> For You
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm group"
          >
            View All Offers
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SPECIAL_OFFERS.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative group rounded-[2rem] overflow-hidden flex flex-col md:flex-row h-full lg:h-[350px] glass border-white/5"
            >
              {/* Image */}
              <div className="w-full md:w-1/2 h-64 md:h-full overflow-hidden">
                <img 
                  src={offer.image} 
                  alt={offer.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Tag className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-widest text-xs">{offer.discount}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{offer.title}</h3>
                <p className="text-white/60 text-sm mb-6 leading-relaxed">
                  {offer.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                  <div>
                    <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-1">Use Code</p>
                    <p className="text-lg font-mono font-bold text-white tracking-widest">{offer.code}</p>
                  </div>
                  <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-black hover:bg-primary-light transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
