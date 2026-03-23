import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-10 border-t border-off-white/[0.05] relative z-10 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-500 text-sm tracking-wide">
          &copy; {currentYear} <span className="text-off-white font-medium">Guduru Navadeep</span>. All rights reserved.
        </div>
        
        <div className="flex space-x-8">
          <motion.a whileHover={{ scale: 1.1, color: '#E6EAF2' }} href="https://github.com/Navadeep206" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-off-white transition-colors duration-300">
            <Github size={20} />
          </motion.a>
          <motion.a whileHover={{ scale: 1.1, color: '#00E5FF' }} href="https://www.linkedin.com/in/navadeep-guduru/" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-neon-blue transition-colors duration-300">
            <Linkedin size={20} />
          </motion.a>
          <motion.a whileHover={{ scale: 1.1, color: '#B000FF' }} href="mailto:contact@example.com" className="text-gray-500 hover:text-neon-purple transition-colors duration-300">
            <Mail size={20} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
