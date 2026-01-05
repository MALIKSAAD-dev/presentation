import { SlideContainer } from '../components/SlideContainer';
// import { motion } from 'framer-motion';

export const Traction = () => {
    return (
        <SlideContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center h-full">

                <div className="space-y-12">
                    <div>
                        <h2 className="text-5xl font-display font-bold mb-8">Execution Roadmap</h2>
                        <div className="space-y-0 relative border-l-2 border-white/10 ml-3 md:ml-6 my-8">
                            <TimelineItem status="done" title="MVP Launch" date="Q4 2025" desc="6 Features Live, Bilingual Engine." />
                            <TimelineItem status="current" title="Seed Round" date="Q1 2026" desc="Raise 120M PKR, 50k Users." />
                            <TimelineItem status="future" title="Growth Phase" date="Q3 2026" desc="Pharmacy Integration, 500k Users." />
                            <TimelineItem status="future" title="Series A" date="Q2 2027" desc="National Scale, Hospital API." />
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Strategic Partners</div>
                        <div className="flex gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
                            <div className="text-2xl font-bold text-white">Getz Pharma</div>
                            <div className="text-2xl font-bold text-white">dawaai.pk</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white/[0.02] p-10 rounded-3xl border border-white/10 glass-card">
                    <h3 className="text-2xl font-bold mb-8">Validation Signals</h3>
                    <div className="grid grid-cols-2 gap-8">
                        <Metric val="92%" label="AI Accuracy" />
                        <Metric val="50+" label="Beta Users" />
                        <Metric val="12" label="Daily Queries" />
                        <Metric val="4.8" label="App Rating" />
                    </div>
                    <div className="mt-8 p-4 bg-primary/10 rounded-xl text-primary text-sm italic border border-primary/20">
                        "This is exactly what Pakistan needs. Finally an app my mother can use in Urdu."
                        <div className="mt-2 text-xs font-bold opacity-70 not-italic">— Beta Tester, Karachi</div>
                    </div>
                </div>

            </div>
        </SlideContainer>
    );
};

const TimelineItem = ({ status, title, date, desc }: any) => {
    const isDone = status === 'done';
    const isCurrent = status === 'current';

    return (
        <div className="pl-8 pb-8 relative group">
            <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-[#050511] ${isDone ? 'bg-primary' : isCurrent ? 'bg-amber-400 animate-pulse' : 'bg-gray-700'}`} />
            <div className="flex items-baseline gap-4 mb-1">
                <span className={`font-bold text-xl ${isCurrent ? 'text-amber-400' : isDone ? 'text-white' : 'text-gray-500'}`}>{title}</span>
                <span className="text-xs font-mono text-gray-500">{date}</span>
            </div>
            <p className="text-sm text-gray-400">{desc}</p>
        </div>
    );
};

const Metric = ({ val, label }: any) => (
    <div>
        <div className="text-4xl font-display font-bold text-white">{val}</div>
        <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
    </div>
);
