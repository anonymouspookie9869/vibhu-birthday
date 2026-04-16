import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

interface HeartInstance {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<HeartInstance[]>([]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newHeart: HeartInstance = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 20 + 15,
        color: ['#ff2d55', '#ff758f', '#ffb3c1', '#ff4d6d'][Math.floor(Math.random() * 4)],
      };
      
      setHearts((prev) => [...prev, newHeart]);
      
      // Remove heart after animation
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, 2000);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 0, scale: 0, x: heart.x - heart.size / 2, y: heart.y - heart.size / 2 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0.5, 1.5, 1],
              y: heart.y - 150 - Math.random() * 100,
              x: heart.x - heart.size / 2 + (Math.random() - 0.5) * 100
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute"
            style={{ color: heart.color }}
          >
            <Heart size={heart.size} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingHearts;
