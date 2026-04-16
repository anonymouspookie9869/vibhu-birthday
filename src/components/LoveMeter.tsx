import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

const LoveMeter = () => {
  const [value, setValue] = useState(0);
  const [isMaxed, setIsMaxed] = useState(false);

  const handleIncrease = () => {
    if (value < 100) {
      const nextValue = Math.min(value + Math.floor(Math.random() * 15) + 5, 100);
      setValue(nextValue);
      if (nextValue === 100) {
        setIsMaxed(true);
      }
    }
  };

  return (
    <div className="mt-8 md:mt-12 p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 max-w-[320px] md:max-w-sm w-full mx-auto shadow-2xl">
      <div className="flex items-center justify-between mb-3 md:mb-4">
        <span className="text-[10px] md:text-xs uppercase tracking-[2px] text-accent-soft font-bold">Love Meter</span>
        <Heart 
          size={14} 
          className={`${value > 0 ? 'text-accent-primary fill-accent-primary animate-pulse' : 'text-white/20'}`} 
        />
      </div>
      
      <div className="relative h-3 md:h-4 bg-black/40 rounded-full overflow-hidden border border-white/5 mb-4 md:mb-6">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent-deep via-accent-primary to-accent-soft"
        />
      </div>

      <div className="flex flex-col items-center gap-3 md:gap-4">
        <AnimatePresence mode="wait">
          {!isMaxed ? (
            <motion.button
              key="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleIncrease}
              className="px-6 py-3 md:py-2 bg-accent-primary/20 border border-accent-primary/40 rounded-full text-[10px] uppercase tracking-[2px] text-accent-primary font-bold hover:bg-accent-primary hover:text-white transition-all duration-300 min-h-[44px] flex items-center justify-center"
            >
              Charge with Love
            </motion.button>
          ) : (
            <motion.div
              key="maxed"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-1 md:gap-2"
            >
              <div className="flex items-center gap-2 text-accent-primary">
                <Sparkles size={14} />
                <span className="text-[10px] md:text-xs uppercase tracking-[2px] font-black">Infinite Love!</span>
                <Sparkles size={14} />
              </div>
              <p className="text-[9px] md:text-[10px] text-white/40 italic">Vibhuti, you are my everything.</p>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="text-[9px] md:text-[10px] text-white/30 uppercase tracking-[1px]">
          {value}% Charged
        </div>
      </div>
    </div>
  );
};

export default LoveMeter;
