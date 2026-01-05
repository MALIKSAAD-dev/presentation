import { SlideContainer } from '../components/SlideContainer';
import { motion } from 'framer-motion';
import { Skull, AlertTriangle, Activity } from 'lucide-react';
import CountUp from 'react-countup';

export const Problem = () => {
    return (
        <SlideContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center h-full">

                {/* Left: The Narrative */}
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 animate-pulse">
                            <AlertTriangle className="text-red-500 w-5 h-5" />
                        </div>
                        <span className="text-red-400 font-mono text-sm tracking-widest uppercase">Critical Failure</span>
                    </div>

                    <h1 className="font-display text-6xl md:text-7xl font-bold mb-8 leading-tight">
                        A Silent <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Epidemic.</span>
                    </h1>

                    <p className="text-xl text-gray-400 leading-relaxed max-w-lg mb-12">
                        In a country of 240 million, healthcare guidance is effectively non-existent. The result is a catastrophic loss of life—preventable, yet persistent.
                    </p>

                    <div className="space-y-6">
                        <CrisisBar label="Cannot Read Labels" val="68%" />
                        <CrisisBar label="Self-Medication Rate" val="70%" />
                    </div>
                </div>

                {/* Right: The Body Count */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <StatCard
                        icon={Skull}
                        number={12000}
                        suffix="+"
                        label="Deaths Annually"
                        sub="Medication Errors"
                        color="text-red-500"
                    />
                    <StatCard
                        icon={Activity}
                        number={850000}
                        suffix="+"
                        label="Injuries"
                        sub="Preventable Harm"
                        color="text-orange-400"
                    />
                    <div className="col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex justify-between items-center">
                        <div>
                            <div className="text-4xl font-display font-bold text-white mb-1">1 : 963</div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">Doctor to Patient Ratio</div>
                        </div>
                        <div className="text-right">
                            <div className="text-red-400 font-bold text-sm">CRITICAL SHORTAGE</div>
                            <div className="text-gray-500 text-xs">WHO Rec: 1:1000</div>
                        </div>
                    </div>
                </div>
            </div>
        </SlideContainer>
    );
};

const CrisisBar = ({ label, val }: { label: string, val: string }) => (
    <div>
        <div className="flex justify-between mb-2 text-sm font-medium">
            <span className="text-white">{label}</span>
            <span className="text-red-400">{val}</span>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: val }}
                transition={{ duration: 1.5 }}
                className="h-full bg-gradient-to-r from-red-500 to-red-800"
            />
        </div>
    </div>
);

const StatCard = ({ icon: Icon, number, suffix, label, sub, color }: any) => (
    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col items-center text-center hover:bg-white/[0.05] transition-colors">
        <Icon className={`w-8 h-8 ${color} mb-4`} />
        <div className={`text-5xl font-display font-bold mb-2 text-white`}>
            <CountUp end={number} duration={2} separator="," />{suffix}
        </div>
        <div className="text-white font-medium text-lg">{label}</div>
        <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">{sub}</div>
    </div>
);
