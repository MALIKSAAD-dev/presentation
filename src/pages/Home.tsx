import { SlideContainer } from '../components/SlideContainer';
import { ArrowRight, Play, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home = () => {
    return (
        <SlideContainer>
            <div className="grid grid-cols-12 gap-8 items-center h-full">
                {/* Left Content - 7 cols */}
                <div className="col-span-7 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4"
                    >
                        <ShieldCheck className="w-3 h-3" /> Patent Pending • Govt of Pakistan
                    </motion.div>

                    <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter">
                        AI That <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Saves Lives.</span>
                    </h1>

                    <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
                        The world's first bilingual AI Health Guardian. Preventing medication errors and bridging the healthcare gap for <span className="text-white font-semibold">240 Million</span> people.
                    </p>

                    <div className="flex items-center gap-4 pt-4">
                        <button className="btn-primary group">
                            Explore Features <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="btn-outline group">
                            Watch Film <Play className="w-4 h-4 ml-1 fill-white group-hover:scale-110 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Right Stats - 5 cols */}
                <div className="col-span-5 relative">
                    <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
                    <div className="relative z-10 space-y-6">
                        <StatRow label="Critical Failure" value="12,000+" sub="Deaths/Year" color="text-red-500" />
                        <StatRow label="Self Medication" value="70%" sub="Risky Behavior" color="text-orange-400" />
                        <StatRow label="Doctor Ratio" value="1:963" sub="Severely Underserved" color="text-yellow-400" />
                    </div>
                </div>
            </div>
        </SlideContainer>
    );
};

const StatRow = ({ label, value, sub, color }: any) => (
    <div className="glass-card p-6 flex flex-col items-center text-center">
        <div className={`text-5xl font-display font-bold ${color} mb-1`}>{value}</div>
        <div className="text-white font-medium">{label}</div>
        <div className="text-gray-500 text-xs uppercase tracking-wider">{sub}</div>
    </div>
);
