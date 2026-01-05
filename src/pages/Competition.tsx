import { SlideContainer } from '../components/SlideContainer';
import { Check, X } from 'lucide-react';

export const Competition = () => {
    return (
        <SlideContainer>
            <div className="h-full flex flex-col justify-center">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-display font-bold mb-4">Why We Win</h2>
                    <p className="text-gray-400">The only solution bridging the gap between accuracy and accessibility.</p>
                </div>

                <div className="w-full max-w-5xl mx-auto">
                    <div className="grid grid-cols-4 gap-4 mb-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-widest">
                        <div className="col-span-1">Feature</div>
                        <div className="col-span-1 text-center text-primary">PILLS AI</div>
                        <div className="col-span-1 text-center">Traditional Healthcare</div>
                        <div className="col-span-1 text-center">Google / WebMD</div>
                    </div>

                    <div className="space-y-4">
                        <CompRow feature="Urdu & Local Language" us={true} trad={true} comp={false} note="English Only" />
                        <CompRow feature="AI Pill Recognition" us={true} trad={false} comp={false} note="Text Search Only" />
                        <CompRow feature="Instant 24/7 Access" us={true} trad={false} comp={true} note="Generic Info" />
                        <CompRow feature="Personalized Profile" us={true} trad={true} comp={false} note="Standard Results" />
                        <CompRow feature="Affordability (<1k PKR)" us={true} trad={false} comp={true} note="" />
                    </div>
                </div>
            </div>
        </SlideContainer>
    );
};

const CompRow = ({ feature, us, trad, comp, note }: any) => (
    <div className="grid grid-cols-4 gap-4 items-center p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-colors">
        <div className="col-span-1 font-bold text-white">{feature}</div>

        <div className="col-span-1 flex justify-center">
            {us ? <CheckCircle /> : <XCircle />}
        </div>

        <div className="col-span-1 flex justify-center opacity-50">
            {trad ? <CheckCircle /> : <div className="text-xs text-gray-500 font-mono">Slow/Expensive</div>}
        </div>

        <div className="col-span-1 flex justify-center opacity-50">
            {comp ? <CheckCircle /> : <div className="text-xs text-gray-500 font-mono">{note || <XCircle />}</div>}
        </div>
    </div>
);

const CheckCircle = () => (
    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
        <Check className="w-5 h-5 text-primary" />
    </div>
);

const XCircle = () => (
    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
        <X className="w-5 h-5 text-gray-600" />
    </div>
);
