import { SlideContainer } from '../components/SlideContainer';
import { Check } from 'lucide-react';

export const BusinessModel = () => {
    return (
        <SlideContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center h-full">

                {/* Pricing Tiers */}
                <div className="space-y-6">
                    <h2 className="text-4xl font-display font-bold mb-8">Freemium Model</h2>

                    {/* Free Tier */}
                    <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">Basic</h3>
                            <span className="px-3 py-1 rounded-full bg-gray-800 text-xs font-bold text-gray-400">FREE</span>
                        </div>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li className="flex gap-2"><Check className="w-4 h-4 text-gray-600" /> 5 Scans / Month</li>
                            <li className="flex gap-2"><Check className="w-4 h-4 text-gray-600" /> Basic Drug Info</li>
                        </ul>
                    </div>

                    {/* Pro Tier */}
                    <div className="p-8 rounded-3xl border border-primary/30 bg-primary/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-primary text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-white">Premium</h3>
                            <div className="text-right">
                                <div className="text-2xl font-bold text-primary">PKR 320</div>
                                <div className="text-[10px] text-gray-400 uppercase">Per Month</div>
                                <div className="text-[10px] text-gray-500 font-mono mt-1">PKR 3,840 / Year</div>
                            </div>
                        </div>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex gap-2"><Check className="w-5 h-5 text-primary" /> Unlimited AI Scans</li>
                            <li className="flex gap-2"><Check className="w-5 h-5 text-primary" /> Dr. Pills Chatbot (24/7)</li>
                            <li className="flex gap-2"><Check className="w-5 h-5 text-primary" /> Family Cycle Tracking</li>
                        </ul>
                    </div>
                </div>

                {/* Unit Economics & Value Prop */}
                <div className="flex flex-col gap-6">
                    <div className="bg-[#0A0A15] p-8 rounded-3xl border border-white/10 flex-1">
                        <h3 className="text-xl font-display font-bold mb-6 text-center">Unit Economics</h3>
                        <div className="space-y-6">
                            <EcoRow label="CAC" val="PKR 700" desc="Acquisition Cost" />
                            <EcoRow label="LTV" val="PKR 14,000" desc="Lifetime Value" color="text-green-400" />
                            <div className="pt-4 border-t border-white/10 text-center">
                                <div className="text-xs text-gray-500 mb-1 uppercase tracking-widest">Efficiency Ratio</div>
                                <div className="text-4xl font-display font-bold text-white">20 : 1</div>
                            </div>
                        </div>
                    </div>

                    {/* Why Pay? */}
                    <div className="bg-gradient-to-br from-white/10 to-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Why Users Pay?
                        </h3>
                        <ul className="space-y-3">
                            <WhyPayItem text="Instant Peace of Mind (Safety)" />
                            <WhyPayItem text="Cheaper than 1 Doctor Visit" />
                            <WhyPayItem text="Family-wide Protection" />
                        </ul>
                    </div>
                </div>

            </div>
        </SlideContainer>
    );
};

const EcoRow = ({ label, val, desc, color = "text-white" }: any) => (
    <div className="flex justify-between items-center">
        <div>
            <div className="text-2xl font-bold font-display text-white">{label}</div>
            <div className="text-xs text-gray-500">{desc}</div>
        </div>
        <div className={`text-3xl font-bold ${color}`}>{val}</div>
    </div>
);

const WhyPayItem = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 text-sm text-gray-300">
        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 text-white" />
        </div>
        {text}
    </div>
);
