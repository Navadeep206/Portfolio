import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'Contact', to: 'contact' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#030305]/70 backdrop-blur-2xl py-4 shadow-[0_4px_30px_rgba(0,229,255,0.08)] border-b border-white/5' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-xl md:text-2xl font-black tracking-tighter text-off-white cursor-pointer select-none">
          <Link to="home" smooth={true} duration={800}>
            GUDURU NAVADEEP<span className="text-neon-blue">.</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={800}
              spy={true}
              activeClass="text-neon-blue opacity-100 font-semibold drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]"
              className="text-off-white opacity-60 hover:opacity-100 hover:text-neon-blue hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.6)] cursor-pointer transition-all duration-300 relative group font-medium text-sm tracking-wide"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-neon-blue shadow-[0_0_8px_rgba(0,229,255,0.8)] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          <a
            href="/CV1_12310791.pdf"
            download="Navadeep_Guduru_CV.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-neon-blue/30 text-neon-blue text-sm font-semibold tracking-wide hover:bg-neon-blue/10 hover:border-neon-blue/60 hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300 group"
          >
            <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" /> CV
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-off-white opacity-80 hover:opacity-100 transition-opacity">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-dark-bg border-b border-off-white/[0.05] overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth={true}
                  duration={800}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-neon-blue hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.6)] cursor-pointer text-xl font-medium tracking-wide transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="/CV1_12310791.pdf"
                download="Navadeep_Guduru_CV.pdf"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-neon-blue/30 text-neon-blue text-lg font-medium tracking-wide hover:bg-neon-blue/10 hover:border-neon-blue/60 hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300"
              >
                <Download size={20} /> Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
