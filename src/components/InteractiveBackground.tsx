import React, { useEffect } from 'react';
import { motion, useSpring, useTransform, useMotionValue } from 'motion/react';
import { Sparkles, Star } from 'lucide-react';

const ITEM_COUNT = 15;

export const InteractiveBackground = () => {
  const mouseXBase = useMotionValue(0);
  const mouseYBase = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseXBase.set((e.clientX / window.innerWidth) - 0.5);
      mouseYBase.set((e.clientY / window.innerHeight) - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseXBase, mouseYBase]);

  const springConfig = { damping: 25, stiffness: 150 };
  const mouseX = useSpring(mouseXBase, springConfig);
  const mouseY = useSpring(mouseYBase, springConfig);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(ITEM_COUNT)].map((_, i) => {
        const xOffset = (i * 137.5) % 100;
        const yOffset = (i * 222.5) % 100;
        const size = 10 + (i % 3) * 15;
        // Depth determines how much the element moves (parallax)
        const depth = 30 + (i % 6) * 25;
        const opacity = 0.15 + (i % 4) * 0.1;
        // Further items are blurrier
        const blur = (6 - (i % 6)) * 0.5;

        const tx = useTransform(mouseX, [-0.5, 0.5], [depth, -depth]);
        const ty = useTransform(mouseY, [-0.5, 0.5], [depth, -depth]);
        const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
        const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

        return (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              left: `${xOffset}%`,
              top: `${yOffset}%`,
              x: tx,
              y: ty,
              rotateX,
              rotateY,
              opacity,
              filter: `blur(${blur}px)`,
            }}
            initial={{ scale: 0 }}
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4 + (i % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1
            }}
          >
            {i % 2 === 0 ? (
              <Sparkles size={size} className="text-accent-soft/60" />
            ) : (
              <Star size={size} className="text-accent-soft/60" fill="currentColor" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
