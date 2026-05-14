import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, ArrowUp, Send } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background-alt pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center space-x-2 mb-8">
              <UtensilsCrossed className="w-8 h-8 text-primary" />
              <span className="text-2xl font-serif font-bold text-white tracking-wider">
                ROYAL <span className="text-primary">SPICE</span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Excellence in every bite. Experience the finest dining in the heart of the city with our curated global menu and luxury ambiance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Menu', 'Services', 'Reservation'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/50 hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-white/50 text-sm mb-6">
              Subscribe to get latest updates and exclusive offers.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-primary transition-colors text-white text-sm"
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black hover:bg-primary-light transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-xs">
            © 2026 Royal Spice Restaurant. All Rights Reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-white/50 hover:text-primary transition-colors text-xs uppercase tracking-widest font-bold group"
          >
            Back To Top
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
