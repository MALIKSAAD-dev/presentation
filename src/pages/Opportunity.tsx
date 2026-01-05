import { SlideContainer } from '../components/SlideContainer';
import { Smartphone, Users, TrendingUp, CheckCircle2 } from 'lucide-react';

export const Opportunity = () => {
    return (
        <SlideContainer>
            <div className="grid grid-cols-2 gap-16 items-center h-full">
                <div>
                    <h1 className="font-display text-[10rem] font-bold leading-[0.8] mb-4 text-white/90">
                        1.4T
                    </h1>
                    <div className="text-2xl text-primary font-mono tracking-widest uppercase mb-8">
                        Market Opportunity (PKR)
                    </div>
                    <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                        Pakistan's digital health market is exploding. We are positioning to become the dominant infrastructure layer for patient guidance.
                    </p>
                </div>

                <div className="space-y-6">
                    {/* Stats Strip */}
                    <div className="grid grid-cols-3 gap-4">
                        <StatBox icon={Smartphone} val="144M" label="Mobile Users" />
                        <StatBox icon={TrendingUp} val="85%" label="Out-of-Pocket" />
                        <StatBox icon={Users} val="60%" label="Youth Pop" />
                    </div>

                    {/* Traction List */}
                    <div className="glass-card p-8 bg-white/[0.02]">
                        <h3 className="text-xl font-display font-bold mb-6 border-b border-white/10 pb-4">Current Traction</h3>
                        <div className="grid grid-cols-1 gap-4">
                            <TractionRow text="Patent Pending (Govt. of Pakistan)" />
                            <TractionRow text="Google Gemini 2.5 Integration" />
                            <TractionRow text="Partnership with Getz Pharma" />
                            <TractionRow text="Dual Language Engine (Urdu/Eng)" />
                        </div>
                    </div>
                </div>
            </div>
        </SlideContainer>
    );
};

const StatBox = ({ icon: Icon, val, label }: any) => (
    <div className="glass-card p-6 flex flex-col items-center justify-center text-center bg-white/[0.02]">
        <Icon className="w-6 h-6 text-gray-500 mb-3" />
        <div className="text-3xl font-bold font-display text-white">{val}</div>
        <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{label}</div>
    </div>
);

const TractionRow = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
        <CheckCircle2 className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium">{text}</span>
    </div>
);
