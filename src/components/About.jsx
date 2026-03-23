import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 w-full relative z-10 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-off-white">
            About <span className="text-neon-blue">Me</span>
          </h2>
          <div className="w-16 h-1 bg-neon-purple/60 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-8 flex flex-col sm:flex-row gap-8 items-center sm:items-start"
          >
            {/* Secondary Image Variant */}
            <div className="w-48 h-48 sm:w-56 sm:h-56 shrink-0 rounded-2xl overflow-hidden bg-dark-bg/50 border border-white/5 relative group cursor-pointer shadow-[0_0_20px_rgba(176,0,255,0.15)] transition-all duration-500 hover:border-neon-purple/40 hover:shadow-[0_0_30px_rgba(176,0,255,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <img 
                src="/profile.png" 
                alt="Navadeep Guduru" 
                className="w-full h-full object-cover rounded-2xl filter grayscale-[40%] group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 ease-out" 
                loading="lazy"
              />
            </div>

            <div className="text-gray-400 space-y-6 text-base tracking-wide leading-relaxed">
              <p>
                I am a passionate <strong className="text-off-white font-medium">Software Developer</strong> with profound problem-solving abilities and an unwavering curiosity for the bleeding edge of tech. I specialize in merging robust backend architectures with beautiful, interactive frontends.
              </p>
              <p>
                Currently, I am heavily focused on expanding my expertise in <strong className="text-off-white">Full-Stack Development</strong> and integrating <strong className="text-off-white">Artificial Intelligence / Machine Learning</strong> pipelines to engineer smarter, data-driven systems.
              </p>
            </div>
          </motion.div>

          {/* Quick Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="bg-[#030305]/60 backdrop-blur-md border border-white/5 p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex items-center justify-between group hover:border-neon-blue/30 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-all duration-300">
              <div className="text-gray-400 font-medium">Focus Area</div>
              <div className="text-xl font-bold text-neon-purple text-right leading-tight group-hover:text-off-white transition-colors duration-300">AI / ML<br/>Full-Stack</div>
            </div>

            <div className="bg-[#030305]/60 backdrop-blur-md border border-white/5 p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex items-center justify-between group hover:border-neon-purple/30 hover:shadow-[0_0_20px_rgba(176,0,255,0.1)] transition-all duration-300">
              <div className="text-gray-400 font-medium">Availability</div>
              <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 font-semibold rounded-lg text-sm">Opportunities</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
