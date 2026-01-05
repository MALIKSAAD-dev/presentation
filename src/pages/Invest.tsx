import { SlideContainer } from '../components/SlideContainer';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export const Invest = () => {
    return (
        <SlideContainer>
            <div className="flex flex-col md:flex-row items-center gap-16 h-full justify-center">

                {/* Left: The Pitch */}
                <div className="flex-1 max-w-lg">
                    <div className="text-amber-400 font-mono text-xs tracking-[0.3em] uppercase mb-4">Seed Round Now Open</div>
                    <h1 className="font-display text-6xl font-bold mb-6 leading-tight">
                        Invest in the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500">Future.</span>
                    </h1>
                    <p className="text-gray-400 text-lg mb-8">
                        We are raising capital to deploy our patent-pending AI across Pakistan's major urban centers.
                    </p>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2">Why Invest Now?</h3>
                        <ThesisRow title="Undervalued Asset" desc="Entry at 6.7M Cap in a 1.4T Market." />
                        <ThesisRow title="Market Leader" desc="First mover advantage in AI Health." />
                        <ThesisRow title="Social Impact" desc="Saving 12k lives = Massive ESG Value." />
                    </div>
                </div>

                {/* Right: The Black Card */}
                <div className="flex-1 flex justify-center perspective-1000">
                    <motion.div
                        initial={{ rotateY: 10, rotateX: 10 }}
                        whileHover={{ rotateY: 0, rotateX: 0 }}
                        transition={{ type: "spring", stiffness: 100 }}
                        className="relative w-full max-w-md aspect-[1.58] rounded-3xl overflow-hidden glass-card shadow-2xl shadow-black/50"
                    >
                        {/* Card Decor */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-black to-[#0f0f1a]" />
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                        {/* Content */}
                        <div className="relative z-10 p-8 flex flex-col justify-between h-full">
                            <div className="flex justify-between items-start">
                                <div className="w-12 h-10 rounded bg-gradient-to-r from-yellow-500 to-amber-300 opacity-80" />
                                <div className="text-right">
                                    <div className="text-[10px] text-gray-500 uppercase tracking-widest">Valuation (Cap)</div>
                                    <div className="text-xl font-display font-bold">PKR 6.7M</div>
                                </div>
                            </div>

                            <div>
                                <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Ask</div>
                                <div className="text-5xl font-display font-bold text-white tracking-tight">15.00 L</div>
                                <div className="text-amber-400 text-xs font-bold mt-2 flex items-center gap-2">
                                    <ShieldCheck className="w-3 h-3" /> 22% Equity Offered
                                </div>
                            </div>

                            <div className="flex justify-between items-end">
                                <div className="text-gray-500 font-mono text-xs tracking-widest">SAFE • SEED</div>
                                <div className="text-lg font-bold font-display italic opacity-50">PILLS AI</div>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </SlideContainer>
    );
};

const ThesisRow = ({ title, desc }: { title: string, desc: string }) => (
    <div className="flex flex-col">
        <span className="text-gray-200 font-bold mb-1">{title}</span>
        <span className="text-gray-500 text-sm">{desc}</span>
    </div>
);
