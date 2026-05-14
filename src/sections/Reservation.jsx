import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, Send, CheckCircle } from 'lucide-react';

const Reservation = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="reservation" className="section-padding bg-background-alt relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
             <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-medium tracking-[0.2em] uppercase mb-4"
            >
              Reserve A Table
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-8"
            >
              Book Your <span className="text-primary italic">Dining</span> Experience
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 mb-10 leading-relaxed"
            >
              Planning a special occasion or just want to enjoy a great meal? 
              Secure your spot by making a reservation today. We look forward to serving you!
            </motion.p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <p className="text-white/80">Instant confirmation via Email</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <p className="text-white/80">Complimentary welcome drink</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <p className="text-white/80">Special table requests accepted</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 glass p-8 md:p-12 rounded-[2.5rem] border-white/5 relative"
          >
            {isSubmitted ? (
              <div className="text-center py-20 animate-fade-in">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                   <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Reservation Successful!</h3>
                <p className="text-white/60">We've sent a confirmation to your email.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 ml-2">Name</label>
                    <input 
                      type="text" required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-colors text-white"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 ml-2">Email</label>
                    <input 
                      type="email" required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-colors text-white"
                      placeholder="Your Email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 ml-2">Date</label>
                    <div className="relative">
                      <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                      <input 
                        type="date" required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-colors text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 ml-2">Time</label>
                    <div className="relative">
                      <Clock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                      <input 
                        type="time" required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-colors text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 ml-2">Guests</label>
                    <div className="relative">
                      <Users className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                      <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-colors text-white appearance-none cursor-pointer">
                        <option className="bg-background">2 Guests</option>
                        <option className="bg-background">4 Guests</option>
                        <option className="bg-background">6 Guests</option>
                        <option className="bg-background">Large Group</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 ml-2">Special Request</label>
                  <textarea 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-colors text-white h-32 resize-none"
                    placeholder="Any special requirements?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full btn-primary py-5 flex items-center justify-center gap-3 uppercase tracking-[0.2em] font-bold text-sm"
                >
                  <Send className="w-4 h-4" />
                  Confirm Reservation
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
