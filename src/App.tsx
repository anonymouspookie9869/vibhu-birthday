/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PartyPopper, Heart, Gift, RefreshCw, X, Sparkles, Flame, ArrowRight, Palette } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CrystalHeart } from './components/CrystalHeart';
import { BirthdayCake } from './components/BirthdayCake';
import { InteractiveBackground } from './components/InteractiveBackground';
import GradientButton from './components/GradientButton';
import LoveMeter from './components/LoveMeter';
import HeartCanvas from './components/HeartCanvas';
import MusicPlayer from './components/MusicPlayer';
import FloatingHearts from './components/FloatingHearts';
import WishJar from './components/WishJar';
import FortuneCookie from './components/FortuneCookie';
import TouchSparkles from './components/TouchSparkles';

const COMPLIMENTS = [
  "Your smile is the only light I need.",
  "You've captured my heart and filled it with love.",
  "You are my favorite mystery and my soulmate.",
  "I'll love you for a lifetime and beyond.",
  "Your presence is the only magic I believe in.",
  "To the girl who stole my heart and never let go.",
  "You make every ordinary moment feel extraordinary.",
  "Your laugh is my favorite soundtrack."
];

export default function App() {
  const [step, setStep] = useState(0);
  const [showLetter, setShowLetter] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const [complimentIndex, setComplimentIndex] = useState(0);
  const [isCakeLit, setIsCakeLit] = useState(false);
  const [mood, setMood] = useState<'romantic' | 'dreamy' | 'midnight'>('romantic');

  const moodColors = {
    romantic: '#ff2d55',
    dreamy: '#a78bfa',
    midnight: '#38bdf8'
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--color-accent-primary', moodColors[mood]);
  }, [mood]);

  const nextStep = () => setStep((prev) => prev + 1);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ffb3c1', '#800f2f', '#ffffff']
    });
  };

  const handleLightCandle = () => {
    if (isCakeLit) return;
    setIsCakeLit(true);
    setTimeout(() => triggerConfetti(), 500);
    setTimeout(() => triggerConfetti(), 1000);
  };

  const nextCompliment = () => {
    setComplimentIndex((prev) => (prev + 1) % COMPLIMENTS.length);
  };

  return (
    <div className="min-h-screen bg-bg-dark text-text-primary font-sans selection:bg-accent-soft selection:text-accent-deep overflow-x-hidden relative">
      <InteractiveBackground />
      <HeartCanvas />
      <MusicPlayer mood={mood} />
      <FloatingHearts />
      <TouchSparkles />
      
      {/* Artistic Frame Borders */}
      <div className="fixed inset-0 pointer-events-none z-[60]">
        <div className="absolute top-4 left-4 w-24 h-24 border-t-2 border-l-2 border-accent-primary/30" />
        <div className="absolute top-4 right-4 w-24 h-24 border-t-2 border-r-2 border-accent-primary/30" />
        <div className="absolute bottom-4 left-4 w-24 h-24 border-b-2 border-l-2 border-accent-primary/30" />
        <div className="absolute bottom-4 right-4 w-24 h-24 border-b-2 border-r-2 border-accent-primary/30" />
      </div>

      {/* Ornaments */}
      <div className="hidden md:block fixed top-[50px] right-[400px] w-[100px] h-[100px] border border-accent-soft rounded-full opacity-20 pointer-events-none" />
      <div className="hidden sm:block fixed bottom-[100px] right-[50px] font-serif text-[100px] md:text-[200px] text-accent-soft opacity-10 pointer-events-none select-none">
        2026
      </div>

      {/* Vertical Name */}
      <div className="hidden sm:block fixed left-4 md:left-10 bottom-10 writing-vertical-rl rotate-180 font-cursive text-[60px] md:text-[120px] text-accent-primary opacity-20 z-0 pointer-events-none select-none">
        Vibhuti
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed top-24 md:top-28 right-4 md:right-8 z-50 flex flex-col gap-3 md:gap-4">
        <div className="relative group/mood">
          <button 
            className="p-3 md:p-4 rounded-full bg-white/10 backdrop-blur-md border border-accent-soft/30 hover:bg-accent-primary hover:text-white transition-all duration-500 shadow-lg group text-white"
            title="Change Atmosphere"
          >
            <Palette size={18} className="md:w-5 md:h-5" />
          </button>
          <div className="absolute right-full mr-3 md:mr-4 top-0 flex flex-col gap-2 opacity-0 group-hover/mood:opacity-100 transition-opacity pointer-events-none group-hover/mood:pointer-events-auto">
            {(['romantic', 'dreamy', 'midnight'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMood(m)}
                className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[9px] md:text-[10px] uppercase tracking-widest font-bold border transition-all ${
                  mood === m ? 'bg-accent-primary border-accent-primary text-white' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <button 
          onClick={triggerConfetti}
          className="p-3 md:p-4 rounded-full bg-white/10 backdrop-blur-md border border-accent-soft/30 hover:bg-accent-primary hover:text-white transition-all duration-500 shadow-lg group text-white"
          title="Celebrate!"
        >
          <PartyPopper size={18} className="md:w-5 md:h-5" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen w-full flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-20 md:py-0"
          >
            {/* Main Greeting */}
            <div className="z-20 max-w-xl text-center md:text-left">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-text-secondary text-[10px] md:text-sm uppercase tracking-[4px] md:tracking-[6px] pl-1 mb-6 flex items-center justify-center md:justify-start gap-4"
              >
                <span className="w-8 h-[1px] bg-accent-primary" />
                Celestial Celebration
              </motion.div>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-serif text-5xl md:text-[96px] italic leading-[1.1] md:leading-[0.85] font-normal mb-12 text-white"
              >
                Happy<br className="hidden md:block" /> Birthday,<br /><span className="text-accent-primary">Sweetheart.</span>
              </motion.h1>
              
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 justify-center md:justify-start">
                <GradientButton onClick={nextStep} className="w-full sm:w-auto">
                  <Sparkles size={16} />
                  Enter Our World
                </GradientButton>
                
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowGift(true)}
                  className="inline-flex items-center justify-center gap-3 px-10 md:px-12 py-4 md:py-5 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs uppercase tracking-[3px] font-bold hover:bg-white/10 transition-all duration-500 text-text-secondary"
                >
                  <Gift size={16} />
                  Open Gift
                </motion.button>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="flex flex-col items-center md:items-start"
              >
                <LoveMeter />
                <FortuneCookie />
                <WishJar />
              </motion.div>
            </div>

            {/* Photo Frame with Crystal Heart */}
            <motion.div 
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 3 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="relative md:absolute md:right-[100px] md:top-[120px] w-full max-w-[320px] md:max-w-none md:w-[440px] h-[400px] md:h-[540px] bg-white/5 backdrop-blur-sm border border-white/10 p-4 md:p-6 shadow-[20px_30px_50px_rgba(0,0,0,0.5)] z-10"
            >
              <div className="w-full h-full bg-black/20 relative overflow-hidden flex items-center justify-center border border-white/5">
                <div className="absolute inset-0 z-0">
                  <CrystalHeart />
                </div>
                <div className="relative z-10 font-cursive text-[100px] md:text-[180px] text-accent-primary opacity-30 select-none pointer-events-none">
                  V
                </div>
              </div>
              {/* Decorative corner accent */}
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-accent-primary/40 rounded-full blur-xl" />
            </motion.div>

            {/* Scroll Indicator - Hidden on very small screens */}
            <div className="hidden sm:flex absolute right-6 md:right-10 bottom-10 flex-col items-center gap-6">
              <div className="writing-vertical-rl text-[10px] md:text-[11px] uppercase tracking-[4px] text-text-secondary font-medium">
                Deeply Loved
              </div>
              <div className="w-[1px] h-[60px] md:h-[80px] bg-gradient-to-b from-accent-primary to-transparent" />
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div 
            key="cake"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative z-10"
          >
            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              {/* Photo Frame for Cake */}
              <motion.div
                initial={{ x: -50, opacity: 0, rotate: -2 }}
                animate={{ x: 0, opacity: 1, rotate: -2 }}
                transition={{ delay: 0.3 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 shadow-[20px_40px_60px_rgba(0,0,0,0.5)]"
              >
                <BirthdayCake lit={isCakeLit} />
              </motion.div>

              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-8"
              >
                <div className="text-text-secondary text-sm uppercase tracking-[4px]">
                  Sweet Moments
                </div>
                <h2 className="font-serif text-4xl md:text-7xl italic leading-tight text-white">
                  {isCakeLit ? "Make a Wish," : "A Gift for"}<br />
                  <span className="text-accent-primary font-cursive lowercase text-5xl md:text-8xl">
                    {isCakeLit ? "Vibhuti" : "Your Soul"}
                  </span>
                </h2>
                
                {/* Interactive Compliment Section */}
                <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 min-h-[180px] flex flex-col justify-between shadow-2xl">
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={complimentIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="font-serif text-xl md:text-2xl text-white leading-relaxed italic"
                    >
                      "{COMPLIMENTS[complimentIndex]}"
                    </motion.p>
                  </AnimatePresence>
                  <button 
                    onClick={nextCompliment}
                    className="mt-6 self-start flex items-center gap-2 text-[10px] uppercase tracking-[2px] text-accent-primary hover:text-accent-soft transition-colors font-bold"
                  >
                    <RefreshCw size={12} />
                    Another Reason
                  </button>
                </div>
                
                <div className="pt-4 flex flex-wrap gap-6 items-center">
                  <AnimatePresence mode="wait">
                    {!isCakeLit ? (
                      <motion.div
                        key="light"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <GradientButton onClick={handleLightCandle}>
                          <Flame size={16} />
                          Light the Candle
                        </GradientButton>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="message"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <GradientButton onClick={() => setShowLetter(true)}>
                          Read Message
                          <ArrowRight size={16} />
                        </GradientButton>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <div className="px-6 py-3 border border-white/20 rounded-full text-[10px] uppercase tracking-[2px] text-white/60 font-medium">
                    April 15th — Special Edition
                  </div>
                </div>

                <motion.button
                  whileHover={{ x: -5 }}
                  onClick={() => setStep(0)}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2px] text-text-secondary hover:text-accent-primary transition-all duration-300 font-bold"
                >
                  ← Back to Start
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message Modal */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-xl overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-2xl w-full bg-[#1a0a1a] p-8 md:p-16 rounded-2xl shadow-2xl relative border border-white/10 my-auto"
            >
              <button 
                onClick={() => setShowLetter(false)}
                className="absolute top-4 right-4 p-2 text-white/40 hover:text-accent-primary transition-colors z-20"
              >
                <X size={24} />
              </button>
              
              <div className="absolute top-0 right-0 p-8 md:p-12 opacity-5 pointer-events-none">
                <Heart size={150} fill="currentColor" className="text-accent-primary" />
              </div>
              
              <div className="relative z-10">
                <h3 className="font-cursive text-4xl md:text-5xl text-accent-primary mb-6 md:mb-8">
                  Dearest Vibhuti,
                </h3>
                
                <div className="space-y-4 md:space-y-6 font-serif text-base md:text-xl leading-relaxed text-white/90 italic">
                  <p>
                    Happy Birthday! I hope this day brings you as much joy as you bring to everyone around you. You are truly one of a kind.
                  </p>
                  <p>
                    Your smile, your kindness, and your beautiful spirit make every day feel like a celebration. I'm so lucky to know you.
                  </p>
                  <p>
                    May this year be filled with new adventures, endless laughter, and all the success you deserve. Keep shining bright, Vibhuti!
                  </p>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-end">
                  <div>
                    <p className="font-cursive text-3xl text-accent-primary mb-1">With lots of love,</p>
                    <p className="text-white/40 uppercase tracking-[2px] text-xs">Always yours</p>
                  </div>
                  <button 
                    onClick={() => setShowLetter(false)}
                    className="text-xs uppercase tracking-[2px] text-accent-primary hover:underline font-bold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift Modal */}
      <AnimatePresence>
        {showGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 10 }}
              className="bg-[#1a0a1a] p-8 md:p-12 rounded-3xl shadow-2xl max-w-md w-full text-center relative border border-white/10"
            >
              <button 
                onClick={() => setShowGift(false)}
                className="absolute top-4 right-4 p-2 text-white/40 hover:text-accent-primary transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="w-24 h-24 bg-accent-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles size={48} className="text-accent-primary" />
              </div>
              
              <h3 className="font-cursive text-4xl text-accent-primary mb-4">A Little Magic...</h3>
              <p className="font-serif text-lg text-white/80 italic mb-8">
                "May your year be as bright as your spirit and as beautiful as your heart."
              </p>
              
              <button 
                onClick={() => {
                  triggerConfetti();
                  setShowGift(false);
                }}
                className="w-full py-4 bg-accent-primary text-white rounded-full text-xs uppercase tracking-[3px] font-bold hover:bg-accent-soft transition-all duration-300 shadow-lg"
              >
                Celebrate Vibhuti!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
