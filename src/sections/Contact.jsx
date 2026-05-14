import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-background relative">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-[0.2em] uppercase mb-4"
            >
              Get In Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-12"
            >
              Find Us In The <span className="text-primary italic">Heart</span> Of London
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2 uppercase tracking-widest text-xs">Our Address</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      123 Spice Garden Street,<br />Mayfair, London, UK
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2 uppercase tracking-widest text-xs">Call Us</h4>
                    <p className="text-white/60 text-sm">+44 20 7946 0000</p>
                    <p className="text-white/60 text-sm">+44 20 7946 0001</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2 uppercase tracking-widest text-xs">Email Us</h4>
                    <p className="text-white/60 text-sm">hello@royalspice.com</p>
                    <p className="text-white/60 text-sm">events@royalspice.com</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2 uppercase tracking-widest text-xs">Opening Hours</h4>
                    <div className="space-y-2 text-sm text-white/60">
                      <p className="flex justify-between gap-4">
                        <span>Mon - Fri</span>
                        <span className="text-white font-bold">11AM - 11PM</span>
                      </p>
                      <p className="flex justify-between gap-4">
                        <span>Sat - Sun</span>
                        <span className="text-white font-bold">10AM - 12AM</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Follow Us</h4>
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                      <FiInstagram className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                      <FiFacebook className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                      <FiTwitter className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[400px] lg:h-auto rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl relative grayscale"
          >
            {/* Real Map Integration would go here */}
            <div className="absolute inset-0 bg-[#1a1a1a] flex items-center justify-center flex-col text-center p-12">
               <MapPin className="w-16 h-16 text-primary mb-6 animate-bounce" />
               <h3 className="text-2xl font-bold mb-4 italic font-serif text-white">Royal Spice Mayfair</h3>
               <p className="text-white/50 text-sm max-w-xs">
                 Click to view interactive map and get directions to our restaurant.
               </p>
               <button className="btn-primary mt-8 py-3 text-xs">Get Directions</button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
