import { SlideContainer } from '../components/SlideContainer';
import { Baby, Activity, HeartHandshake, ArrowRight } from 'lucide-react';

export const TargetAudience = () => {
    return (
        <SlideContainer>
            <div className="flex flex-col justify-center h-full">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase mb-4">
                        CORE SEGMENTS
                    </div>
                    <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Who Needs This?</h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        We focus on the most vulnerable segments where incorrect medication has the highest stakes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <PersonaCard
                        icon={Baby}
                        title="Expectant Mothers"
                        stat="4.2M Pregnant Women"
                        pain="Fear of birth defects (Teratogenicity) from wrong meds."
                        gain="Instant safety checks for pregnancy & lactation."
                        color="text-pink-400"
                        bg="bg-pink-500/10"
                        border="border-pink-500/20"
                    />
                    <PersonaCard
                        icon={Activity}
                        title="Chronic Patients"
                        stat="50M+ Hypertensive/Diabetic"
                        pain="Taking 5+ pills daily. High risk of drug interactions."
                        gain="Automated interaction checker & daily reminders."
                        color="text-blue-400"
                        bg="bg-blue-500/10"
                        border="border-blue-500/20"
                    />
                    <PersonaCard
                        icon={HeartHandshake}
                        title="The Caregiver"
                        stat="Household Managers"
                        pain="Managing meds for aging parents with low literacy."
                        gain="Voice-based Urdu guidance for the whole family."
                        color="text-amber-400"
                        bg="bg-amber-500/10"
                        border="border-amber-500/20"
                    />
                </div>
            </div>
        </SlideContainer>
    );
};

const PersonaCard = ({ icon: Icon, title, stat, pain, gain, color, bg, border }: any) => (
    <div className={`p-8 rounded-3xl ${bg} ${border} border hover:bg-opacity-20 transition-all group lg:min-h-[320px] flex flex-col`}>
        <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
            <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <h3 className="text-2xl font-display font-bold text-white mb-2">{title}</h3>
        <div className={`text-sm font-bold ${color} mb-6 uppercase tracking-wider`}>{stat}</div>

        <div className="space-y-4 mt-auto">
            <div>
                <div className="text-xs text-gray-500 uppercase font-bold mb-1">Pain Point</div>
                <p className="text-gray-300 text-sm leading-relaxed">{pain}</p>
            </div>
            <div className="pt-4 border-t border-white/5">
                <div className="text-xs text-gray-500 uppercase font-bold mb-1">Why They Pay</div>
                <div className="flex items-start gap-2 text-white text-sm font-medium">
                    <ArrowRight className={`w-4 h-4 ${color} mt-0.5 shrink-0`} />
                    {gain}
                </div>
            </div>
        </div>
    </div>
);
