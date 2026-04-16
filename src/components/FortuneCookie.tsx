import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const FORTUNES = [
  "You are the most beautiful soul I've ever met.",
  "Your future is as bright as your smile.",
  "Something magical is coming your way today.",
  "You are loved more than you can ever imagine.",
  "The stars are aligned in your favor, Vibhuti.",
  "Your kindness is your greatest superpower.",
  "Every dream you have is within your reach.",
  "You make the world a better place just by being in it."
];

const FortuneCookie = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fortune, setFortune] = useState("");

  const handleOpen = () => {
    if (isOpen) return;
    const randomFortune = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
    setFortune(randomFortune);
    setIsOpen(true);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#ff4d6d', '#ffffff']
    });
  };

  const reset = () => {
    setIsOpen(false);
  };

  return (
    <div className="mt-12 flex flex-col items-center">
      <div className="text-center mb-8">
        <h4 className="text-[10px] uppercase tracking-[4px] text-accent-soft font-bold mb-2">Crack a Smile</h4>
        <div className="w-12 h-[1px] bg-accent-primary mx-auto" />
      </div>

      <div className="relative w-48 h-48 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0, rotate: 10 }}
              whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpen}
              className="relative group cursor-pointer"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-[#ffd700]/20 to-[#ff8c00]/20 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-accent-primary/5 group-hover:bg-accent-primary/10 transition-colors" />
                <Sparkles size={40} className="text-accent-primary animate-pulse" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[2px] text-accent-soft font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Tap to Crack
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="open"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl text-center max-w-[240px] relative"
            >
              <Heart size={16} className="text-accent-primary mx-auto mb-4 fill-accent-primary" />
              <p className="font-serif text-white italic text-sm leading-relaxed mb-6">
                "{fortune}"
              </p>
              <button 
                onClick={reset}
                className="text-[9px] uppercase tracking-[2px] text-accent-soft hover:text-accent-primary transition-colors font-bold"
              >
                Get Another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FortuneCookie;
