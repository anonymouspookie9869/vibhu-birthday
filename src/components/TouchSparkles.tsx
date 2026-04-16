import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Sparkle {
  id: number;
  x: number;
  y: number;
}

const TouchSparkles = () => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const handleTouch = (e: TouchEvent | MouseEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      
      const newSparkle = { id: Date.now(), x, y };
      setSparkles((prev) => [...prev.slice(-15), newSparkle]);
      
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
      }, 800);
    };

    window.addEventListener('mousemove', handleTouch);
    window.addEventListener('touchstart', handleTouch);

    return () => {
      window.removeEventListener('mousemove', handleTouch);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1000]">
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: 0, scale: 1.5, rotate: 45 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              left: sparkle.x,
              top: sparkle.y,
              width: 10,
              height: 10,
              backgroundColor: 'var(--color-accent-primary)',
              borderRadius: '2px',
              boxShadow: '0 0 10px var(--color-accent-primary)',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TouchSparkles;
