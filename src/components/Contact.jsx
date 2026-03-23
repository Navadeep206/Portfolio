import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Contact = () => {
  return (
    <section id="contact" className="py-32 w-full relative z-10 bg-dark-bg border-t border-off-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-off-white">
            Get In <span className="text-neon-blue">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center space-y-10"
          >
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight text-off-white leading-tight">Let's build something <br /><span className="text-neon-purple font-black">extraordinary.</span></h3>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md tracking-wide">
                I'm currently available for freelance opportunities and full-time roles. Let's discuss how I can bring value to your team.
              </p>
            </div>

            <div className="space-y-8 mt-4">
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 rounded-2xl bg-[#030305]/60 backdrop-blur-md border border-white/5 group-hover:border-neon-blue/40 group-hover:bg-neon-blue/10 flex items-center justify-center text-neon-blue transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.05)] group-hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-off-white font-semibold tracking-wide text-lg mb-1">Email</h4>
                  <p className="text-gray-400 font-medium">gudurunavadeep12@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 rounded-2xl bg-[#030305]/60 backdrop-blur-md border border-white/5 group-hover:border-neon-purple/40 group-hover:bg-neon-purple/10 flex items-center justify-center text-neon-purple transition-all duration-300 shadow-[0_0_15px_rgba(176,0,255,0.05)] group-hover:shadow-[0_0_20px_rgba(176,0,255,0.2)]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-off-white font-semibold tracking-wide text-lg mb-1">Location</h4>
                  <p className="text-gray-400 font-medium">Warangal,Telangana</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 rounded-2xl bg-[#030305]/60 backdrop-blur-md border border-white/5 group-hover:border-muted-cyan/40 group-hover:bg-muted-cyan/10 flex items-center justify-center text-muted-cyan transition-all duration-300 shadow-[0_0_15px_rgba(112,0,255,0.05)] group-hover:shadow-[0_0_20px_rgba(112,0,255,0.2)]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-off-white font-semibold tracking-wide text-lg mb-1">Phone</h4>
                  <p className="text-gray-400 font-medium">+91 9392785141</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form - Minimalist */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <form className="bg-[#030305]/60 backdrop-blur-md border border-white/5 p-10 lg:p-12 rounded-2xl flex flex-col space-y-8 shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-neon-blue/20 transition-all duration-500">
              <div className="flex flex-col space-y-3">
                <label htmlFor="name" className="text-gray-400 font-semibold text-sm tracking-widest uppercase ml-1">Your Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  className="w-full bg-[#030305]/80 border border-white/5 rounded-2xl px-5 py-4 text-off-white placeholder-gray-600 focus:outline-none focus:border-neon-blue focus:bg-white/5 transition-all duration-300 shadow-inner focus:shadow-[0_0_15px_rgba(0,229,255,0.2)]"
                />
              </div>

              <div className="flex flex-col space-y-3">
                <label htmlFor="email" className="text-gray-400 font-semibold text-sm tracking-widest uppercase ml-1">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email address"
                  className="w-full bg-[#030305]/80 border border-white/5 rounded-2xl px-5 py-4 text-off-white placeholder-gray-600 focus:outline-none focus:border-neon-purple focus:bg-white/5 transition-all duration-300 shadow-inner focus:shadow-[0_0_15px_rgba(176,0,255,0.2)]"
                />
              </div>

              <div className="flex flex-col space-y-3">
                <label htmlFor="message" className="text-gray-400 font-semibold text-sm tracking-widest uppercase ml-1">Your Message</label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Message"
                  className="w-full bg-[#030305]/80 border border-white/5 rounded-2xl px-5 py-4 text-off-white placeholder-gray-600 focus:outline-none focus:border-neon-blue focus:bg-white/5 transition-all duration-300 resize-none shadow-inner focus:shadow-[0_0_15px_rgba(0,229,255,0.2)]"
                ></textarea>
              </div>

              <MagneticButton className="w-full mt-4 !block">
                <button
                  type="button"
                  className="w-full py-5 rounded-2xl bg-neon-blue text-dark-bg font-bold text-lg tracking-wide flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform duration-300 shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] cursor-magnetic"
                >
                  Send Message <Send size={20} className="text-dark-bg ml-1" />
                </button>
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
