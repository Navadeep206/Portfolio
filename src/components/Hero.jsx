import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-scroll';
import { Download, ChevronRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} id="home" className="relative h-screen flex items-center justify-center overflow-hidden w-full bg-dark-bg">
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 overflow-hidden opacity-30 pointer-events-none">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[15%] w-[40rem] h-[40rem] bg-neon-blue rounded-full mix-blend-screen filter blur-[150px]"
        />
        <motion.div
          animate={{ x: [0, -60, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[20%] w-[50rem] h-[50rem] bg-neon-purple rounded-full mix-blend-screen filter blur-[180px]"
        />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, 70, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[0%] left-[30%] w-[30rem] h-[30rem] bg-muted-cyan rounded-full mix-blend-screen filter blur-[160px]"
        />
      </motion.div>

      <div className="z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center xl:gap-20">
        
        {/* Left: Text Content */}
        <motion.div style={{ y: yText, opacity: opacityText }} className="text-left select-none order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          <div className="overflow-hidden mb-4">
            <motion.p
              initial={{ y: 30 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="text-gray-400 font-medium tracking-widest text-sm md:text-base uppercase"
            >
              Hello World, I am
            </motion.p>
          </div>
          
          <div className="overflow-hidden mb-6 py-2">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-7xl leading-[1.1] font-black tracking-tight text-off-white whitespace-nowrap drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              Navadeep Guduru
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl lg:text-3xl font-medium mb-12 h-10 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-off-white via-neon-blue to-neon-purple"
          >
            <Typewriter
              words={['Software Developer', 'DSA Enthusiast', 'AI/ML Student']}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={2000}
            />
          </motion.div>

          {/* Buttons: Clean, Soft Glow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto lg:max-w-xl"
          >
            <MagneticButton className="w-full sm:w-auto">
              <Link to="projects" smooth={true} duration={800} className="cursor-magnetic block">
                <button className="w-full px-8 py-4 rounded-xl bg-neon-blue text-dark-bg font-bold tracking-wide hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.7)] flex items-center justify-center gap-2">
                  View Projects <ChevronRight size={20} />
                </button>
              </Link>
            </MagneticButton>
            
            <MagneticButton className="w-full sm:w-auto">
              <a href="/CV1_12310791.pdf" download="Navadeep_Guduru_CV.pdf" className="cursor-magnetic block tracking-wide">
                <button className="w-full px-8 py-4 rounded-xl glass text-off-white font-semibold border border-neon-purple/30 hover:bg-neon-purple/10 hover:border-neon-purple/60 transition-all duration-300 shadow-[0_0_15px_rgba(176,0,255,0.1)] hover:shadow-[0_0_25px_rgba(176,0,255,0.4)] flex items-center justify-center gap-2 group">
                  Download CV <Download size={20} className="group-hover:-translate-y-1 group-hover:text-neon-cyan transition-all" />
                </button>
              </a>
            </MagneticButton>
            
            <MagneticButton className="w-full sm:w-auto">
              <Link to="contact" smooth={true} duration={900} className="cursor-magnetic block tracking-wide">
                <button className="w-full px-8 py-4 rounded-xl glass text-off-white font-semibold border border-white/10 hover:bg-white/5 hover:border-white/30 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] flex items-center justify-center gap-2 group">
                  Contact Me
                </button>
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right: Profile Image */}
        <motion.div style={{ y: yImage, opacity: opacityText }} className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            className="relative w-64 h-80 sm:w-[22rem] sm:h-[28rem] lg:w-[24rem] lg:h-[32rem] group flex items-center justify-center mt-10 lg:mt-0"
          >
            {/* Ambient animated background glow */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-[120%] h-[120%] rounded-full bg-gradient-to-tr from-neon-blue/30 via-transparent to-neon-purple/30 blur-3xl pointer-events-none"
            ></motion.div>

            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full rounded-3xl overflow-hidden bg-[#030305]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] z-10 group-hover:border-neon-blue/40 group-hover:shadow-[0_0_40px_rgba(0,229,255,0.2)] transition-all duration-700 cursor-pointer"
            >
              <img 
                src="/profile.png" 
                alt="Navadeep Guduru"
                className="w-full h-full object-cover object-top grayscale-[20%] contrast-[1.05] brightness-[0.9] scale-[1.02] group-hover:scale-[1.06] transition-transform duration-700 ease-out"
                loading="eager"
              />
              
              {/* Bottom fade overlay for blending */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-[#030305]/40 to-transparent opacity-90 pointer-events-none"></div>
              
              {/* Subtle neon tint overlay to match theme */}
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue to-neon-purple mix-blend-overlay opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-700"></div>

              {/* Inner glass border */}
              <div className="absolute inset-0 rounded-3xl border border-white/10 pointer-events-none"></div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center pointer-events-none"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-off-white/40 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
