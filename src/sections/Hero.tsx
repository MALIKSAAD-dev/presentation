import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck, Play } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Aurora Background Effect */}
      <div className="absolute inset-0 bg-background z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] animate-blob rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] animate-blob animation-delay-2000 rounded-full" />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-accent/10 blur-[100px] animate-blob animation-delay-4000 rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-12 flex justify-center"
        >
          {/* Luxury Patent Badge */}
          <div className="relative group cursor-default">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-300 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative px-6 py-2 bg-black/50 backdrop-blur-xl border border-yellow-500/50 rounded-full flex items-center gap-3 ring-1 ring-yellow-500/20">
              <ShieldCheck className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-50 font-display tracking-widest text-xs uppercase font-semibold">
                Patent Pending • Govt. of Pakistan
              </span>
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-8xl md:text-[10rem] font-bold leading-none tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50 drop-shadow-2xl"
        >
          PILLS AI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-sans text-xl md:text-3xl text-gray-400 font-light tracking-wide max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          The world's first <span className="text-primary font-medium">Bilingual AI Health Guardian</span>.<br />
          Preventing errors. Saving lives.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <button className="group relative px-8 py-4 bg-primary text-black font-semibold rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative flex items-center gap-2">
              Watch the Film <Play className="w-4 h-4 fill-current" />
            </span>
          </button>

          <button className="px-8 py-4 text-white border border-white/10 rounded-full hover:bg-white/5 hover:border-white/20 transition-all font-medium tracking-wide">
            Explore Features
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-600">Scroll to Explore</span>
        <ChevronDown className="w-6 h-6 text-gray-600 animate-bounce" />
      </motion.div>
    </section>
  );
};
