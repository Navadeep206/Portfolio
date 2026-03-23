import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorState, setCursorState] = useState('default'); 

  const springConfig = { damping: 30, stiffness: 200, mass: 0.2 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.closest('a') ||
        target.classList.contains('cursor-magnetic') ||
        target.closest('.cursor-magnetic') ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setCursorState('hover');
      } else {
        setCursorState('default');
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  const variants = {
    default: {
      height: 24,
      width: 24,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'transparent',
      border: '1.5px solid rgba(230, 234, 242, 0.3)',
      boxShadow: '0 0 0px rgba(0,0,0,0)'
    },
    hover: {
      height: 48,
      width: 48,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'transparent',
      border: '1.5px solid rgba(230, 234, 242, 0.1)',
      boxShadow: '0 0 20px rgba(230, 234, 242, 0.15)',
      scale: 1.1
    }
  };

  return (
    <>
      {/* Outer Circle Springed - Elegant Soft Glow */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none hidden md:block"
        style={{ x: cursorX, y: cursorY }}
        variants={variants}
        animate={cursorState}
        transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.1 }}
      />
      {/* Exact Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none hidden md:block"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          opacity: cursorState === 'hover' ? 0 : 1
        }}
        transition={{ type: 'tween', duration: 0 }}
        style={{ height: 6, width: 6, backgroundColor: 'rgba(230, 234, 242, 0.8)' }}
      />
    </>
  );
};

export default CustomCursor;
