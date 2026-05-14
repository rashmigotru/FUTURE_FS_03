import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiZoomIn } from 'react-icons/fi';
import { GALLERY_IMAGES } from '../data';

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding bg-background relative">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div className="text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-[0.2em] uppercase mb-4"
            >
              Visual Journey
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold"
            >
              Our Instagram <span className="text-primary italic">Gallery</span>
            </motion.h2>
          </div>
          <motion.a
            href="#"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform"
          >
            <FiInstagram className="w-5 h-5" />
            Follow @RoyalSpice
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-2xl ${
                index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img 
                src={img} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover aspect-square hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <FiZoomIn className="text-black w-6 h-6" />
                </div>
                <p className="text-white font-serif italic text-lg mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Signature Dish
                </p>
                <p className="text-white/60 text-xs uppercase tracking-widest">Royal Spice Specials</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
