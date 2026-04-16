import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Volume2, VolumeX } from "lucide-react"

interface MusicPlayerProps {
    mood?: 'romantic' | 'dreamy' | 'midnight';
}

const MOOD_TRACKS = {
    romantic: "https://raw.githubusercontent.com/anonymouspookie9869/happy-birthday-shikha/main/audio.mp3",
    dreamy: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    midnight: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
};

export default function MusicPlayer({ mood = 'romantic' }: MusicPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    useEffect(() => {
        if (audioRef.current && isPlaying) {
            audioRef.current.src = MOOD_TRACKS[mood];
            audioRef.current.play().catch(err => console.log("Audio play failed:", err));
        }
    }, [mood]);

    const toggleMusic = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause()
            } else {
                audioRef.current.play().catch(err => console.log("Audio play failed:", err))
            }
            setIsPlaying(!isPlaying)
        }
    }

    useEffect(() => {
        // We can't auto-play without user interaction in most browsers
        // But we can set the volume
        if (audioRef.current) {
            audioRef.current.volume = 0.4
        }

        const handleFirstInteraction = () => {
            if (audioRef.current && !isPlaying) {
                audioRef.current.play().then(() => {
                    setIsPlaying(true)
                }).catch(err => console.log("Audio play failed:", err))
            }
            // Remove listener after first interaction
            document.removeEventListener('click', handleFirstInteraction)
            document.removeEventListener('touchstart', handleFirstInteraction)
        }

        document.addEventListener('click', handleFirstInteraction)
        document.addEventListener('touchstart', handleFirstInteraction)

        return () => {
            document.removeEventListener('click', handleFirstInteraction)
            document.removeEventListener('touchstart', handleFirstInteraction)
        }
    }, [isPlaying])

    return (
        <div className="fixed top-4 md:top-6 right-4 md:right-6 z-[100]">
            <audio 
                ref={audioRef} 
                src="https://raw.githubusercontent.com/anonymouspookie9869/happy-birthday-shikha/main/audio.mp3" 
                loop 
            />
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMusic}
                className="p-4 rounded-full bg-accent-primary/20 backdrop-blur-md border border-accent-primary/30 text-accent-primary shadow-[0_0_20px_rgba(255,45,85,0.2)] group relative"
            >
                {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
                
                <AnimatePresence>
                    {!isPlaying && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="absolute right-16 top-1/2 -translate-y-1/2 bg-accent-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full whitespace-nowrap pointer-events-none shadow-lg shadow-accent-primary/40"
                        >
                            Play Music! 🎵
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    )
}
