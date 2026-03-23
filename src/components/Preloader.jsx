import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Elegant, slightly longer wait for a premium entry feeling
    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(onComplete, 1200); // Wait for fade out
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[99999] bg-dark-bg flex justify-center items-center"
        >
          <div className="flex flex-col items-center">
            {/* Elegant Minimal Pulsing Ring */}
            <motion.div
              animate={{ 
                scale: [0.9, 1.1, 0.9],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 rounded-full border border-off-white/20 mb-8 flex items-center justify-center relative shadow-[0_0_30px_rgba(230,234,242,0.05)]"
            >
              <div className="w-2 h-2 rounded-full bg-off-white/80" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-gray-400 font-mono tracking-[0.3em] uppercase text-xs"
            >
              Initializing
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
