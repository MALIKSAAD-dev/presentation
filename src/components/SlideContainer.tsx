import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Maximize, Minimize, Pill } from 'lucide-react';

interface SlideContainerProps {
    children: ReactNode;
    className?: string;
}

export const SlideContainer = ({ children, className = "" }: SlideContainerProps) => {
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, rotateX: -15, scale: 0.9, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, rotateX: 15, scale: 0.9, y: -50, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "bottom center", perspective: 1000 }}
            className={`h-screen w-full overflow-hidden flex flex-col justify-center px-8 md:px-16 pt-0 relative ${className}`}
        >
            {/* Global Header */}
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50 pointer-events-auto">
                <div className="flex items-center gap-3 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                        <Pill className="w-5 h-5" />
                    </div>
                    <span className="font-display font-bold text-lg tracking-wide text-white">PILLS AI</span>
                </div>

                <button
                    onClick={toggleFullscreen}
                    className="p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                    {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                </button>
            </div>

            <div className="w-full max-w-7xl mx-auto">
                {children}
            </div>
        </motion.div>
    );
};
