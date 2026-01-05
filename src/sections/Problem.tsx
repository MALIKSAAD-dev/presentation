import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { AlertTriangle, Activity, Skull, Microscope } from 'lucide-react';

export const Problem = () => {
    return (
        <section className="relative py-32 px-6">
            {/* Background Noise & Gradient */}
            <div className="absolute inset-0 bg-background pointer-events-none">
                <div className="absolute right-0 top-1/4 w-[400px] h-[400px] bg-red-500/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-16 items-start">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 sticky top-32"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-full bg-red-500/10 border border-red-500/20">
                                <AlertTriangle className="text-red-500 w-6 h-6 animate-pulse" />
                            </div>
                            <span className="text-red-400 font-mono text-sm tracking-widest uppercase">Critical Failure</span>
                        </div>

                        <h2 className="font-display text-5xl md:text-7xl font-bold mb-8 leading-tight">
                            A Silent <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Epidemic</span>
                        </h2>

                        <p className="text-xl text-gray-400 leading-relaxed mb-12">
                            In a country of 240 million, healthcare guidance is effectively non-existent.
                            The result is a catastrophic loss of life and health—preventable, yet persistent.
                        </p>

                        <div className="space-y-6">
                            <CrisisPoint
                                label="Language Barrier"
                                desc="68% cannot understand English medicine labels."
                                percent={68}
                            />
                            <CrisisPoint
                                label="Self-Medication"
                                desc="70% purchase potent drugs without prescription."
                                percent={70}
                            />
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                        <StatCard
                            icon={Skull}
                            number={12000}
                            suffix="+"
                            label="Preventable Deaths Annually"
                            color="text-red-500"
                            delay={0}
                        />
                        <StatCard
                            icon={Activity}
                            number={850000}
                            suffix="+"
                            label="Medication Injuries"
                            color="text-orange-400"
                            delay={0.2}
                        />
                        <StatCard
                            icon={Microscope}
                            number={33}
                            suffix="M"
                            label="Diabetes Patients at Risk"
                            color="text-yellow-400"
                            delay={0.4}
                        />

                        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col justify-center">
                            <div className="text-4xl font-display font-bold text-white mb-2">1 : 963</div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">Doctor to Patient Ratio</div>
                            <div className="mt-4 text-xs text-gray-500">WHO Recommended: 1:1,000</div>
                            <div className="w-full h-1 bg-gray-800 mt-4 rounded-full overflow-hidden">
                                <div className="h-full w-[90%] bg-red-500 rounded-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const StatCard = ({ icon: Icon, number, suffix, label, color, delay }: any) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        transition={{ delay, duration: 0.5 }}
        className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-md hover:border-white/20 transition-all group"
    >
        <Icon className={`w-8 h-8 ${color} mb-6 group-hover:scale-110 transition-transform`} />
        <div className={`text-5xl font-display font-bold mb-2 text-white`}>
            <CountUp end={number} duration={2.5} separator="," enableScrollSpy scrollSpyOnce />
            <span className={color}>{suffix}</span>
        </div>
        <div className="text-gray-400 font-medium text-sm tracking-wide">{label}</div>
    </motion.div>
);

const CrisisPoint = ({ label, desc, percent }: any) => (
    <div className="group">
        <div className="flex justify-between mb-2">
            <span className="text-white font-medium">{label}</span>
            <span className="text-gray-400">{percent}%</span>
        </div>
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${percent}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-red-500 to-orange-500"
            />
        </div>
        <p className="mt-2 text-sm text-gray-500 group-hover:text-gray-300 transition-colors">{desc}</p>
    </div>
);
