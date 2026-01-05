import { SlideContainer } from '../components/SlideContainer';
import { Smartphone, Target, TrendingUp } from 'lucide-react';

export const Market = () => {
    return (
        <SlideContainer>
            <div className="flex flex-col items-center justify-center h-full text-center">

                <div className="mb-16">
                    <h1 className="font-display text-[12rem] font-bold leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 selection:bg-primary selection:text-black">
                        1.4T
                    </h1>
                    <div className="text-2xl text-primary font-mono tracking-[0.5em] uppercase mt-4">
                        PKR Total Market
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-8 w-full max-w-4xl">
                    <MarketStat
                        icon={Smartphone}
                        val="144M"
                        label="Smartphone Users"
                        sub="Serviceable Market"
                    />
                    <MarketStat
                        icon={Target}
                        val="80M"
                        label="Addressable Users"
                        sub="Women & Chronic Patients"
                    />
                    <MarketStat
                        icon={TrendingUp}
                        val="27%"
                        label="CAGR"
                        sub="Year over Year Growth"
                    />
                </div>

                <div className="mt-16 text-gray-400 max-w-xl">
                    "Pakistan's digital health sector is the fastest growing vertical in the MENAP region."
                </div>

            </div>
        </SlideContainer>
    );
};

const MarketStat = ({ icon: Icon, val, label, sub }: any) => (
    <div className="glass-card p-8 flex flex-col items-center group hover:bg-white/[0.05] transition-colors">
        <div className="p-4 rounded-full bg-white/5 mb-6 group-hover:scale-110 transition-transform">
            <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="text-4xl font-display font-bold text-white mb-2">{val}</div>
        <div className="text-sm font-bold text-white mb-1">{label}</div>
        <div className="text-xs text-gray-500 uppercase tracking-wider">{sub}</div>
    </div>
);
