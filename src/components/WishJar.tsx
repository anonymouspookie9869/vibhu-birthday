import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Star, X } from 'lucide-react';

const WishJar = () => {
  const [wish, setWish] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim()) return;
    
    setIsSent(true);

    // Discord Webhook Integration
    const webhookUrl = import.meta.env.VITE_DISCORD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: `✨ **A new wish from Vibhuti!** ✨\n\n> ${wish}`,
            username: "Wish Jar",
            avatar_url: "https://picsum.photos/seed/wish/200/200"
          }),
        });
      } catch (error) {
        console.error("Failed to send wish to Discord:", error);
      }
    } else {
      console.warn("VITE_DISCORD_WEBHOOK_URL is not set. Wish was not sent to Discord.");
    }
    
    setTimeout(() => {
      setIsSent(false);
      setWish('');
      setIsOpen(false);
    }, 3000);
  };

  return (
    <div className="mt-8 relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-accent-soft hover:text-white hover:bg-accent-primary/20 transition-all duration-300 group min-h-[48px]"
      >
        <Sparkles size={18} className="group-hover:animate-spin" />
        <span className="text-xs uppercase tracking-[2px] font-bold">Open Wish Jar</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for mobile to close easily */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[45] md:hidden"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed md:absolute bottom-10 md:bottom-full left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 mb-4 w-[90vw] md:w-72 p-6 bg-[#1a0a1a] border border-white/10 rounded-3xl shadow-2xl z-50"
            >
              {!isSent ? (
                <form onSubmit={handleSend} className="space-y-4">
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-left">
                      <h4 className="font-serif italic text-xl text-white">Make a Wish</h4>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest">It will be sent to the stars</p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="md:hidden text-white/40 p-1"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <textarea
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="What does your heart desire?"
                    className="w-full h-32 md:h-24 bg-black/40 border border-white/5 rounded-xl p-4 text-base md:text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent-primary/50 transition-colors resize-none"
                    autoFocus
                  />
                  <button
                    type="submit"
                    disabled={!wish.trim()}
                    className="w-full py-4 bg-accent-primary text-white rounded-xl text-xs uppercase tracking-[2px] font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent-soft transition-colors shadow-lg shadow-accent-primary/20"
                  >
                    <Send size={14} />
                    Send to Stars
                  </button>
                </form>
              ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  animate={{ 
                    y: [-20, -100],
                    opacity: [1, 0],
                    scale: [1, 2]
                  }}
                  transition={{ duration: 2 }}
                  className="inline-block text-accent-primary mb-4"
                >
                  <Star fill="currentColor" size={32} />
                </motion.div>
                <h4 className="font-serif italic text-xl text-white">Wish Sent!</h4>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-2">The universe is listening, Vibhuti.</p>
              </motion.div>
            )}
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WishJar;
