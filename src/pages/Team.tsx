import { SlideContainer } from '../components/SlideContainer';
import { Mail } from 'lucide-react';

export const Team = () => {
    return (
        <SlideContainer>
            <div className="flex flex-col justify-center h-full">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-display font-bold mb-4">The Builders</h2>
                    <p className="text-gray-400">Combining AI expertise with deep medical domain knowledge.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
                    {/* Founders */}
                    <TeamCard
                        role="Full Stack & AI Engineer"
                        name="Saad Khan"
                        bg="Google Hackathon Winner"
                        desc="Student: BS Mathematics with AI at IST. Built 3 SaaS products."
                        email="memaliksaad17@gmail.com"
                        portfolio="https://maliksaad.bio.link"
                    />
                    <TeamCard
                        role="UI Designer & Social Media"
                        name="Umama Khan"
                        bg="Creative Strategies"
                        desc="AI Student at IST. Managing digital presence and user experience."
                        email="memaliksaad17@gmail.com"
                    />

                    {/* Advisor */}
                    <div className="p-8 rounded-3xl bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 flex flex-col justify-center">
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Medical Advisory Board</div>
                        <AdvisorRow name="Dr. Sana Pervaiz" role="Gynecologist (MBBS, FCPS)" />
                        <AdvisorRow name="Dr. Bushra Zubair" role="Lady Surgeon (MBBS)" />
                        <AdvisorRow name="Dr. Shafiq Alam" role="Mardan Heart Clinic" />
                    </div>
                </div>
            </div>
        </SlideContainer>
    );
};

const TeamCard = ({ role, name, bg, desc, email, portfolio }: any) => (
    <div className="glass-card p-1 mr-1">
        <div className="bg-[#0A0A15] rounded-xl p-8 h-full hover:bg-white/[0.02] transition-colors group">
            <div className="w-16 h-16 rounded-full bg-white/10 mb-6 flex items-center justify-center text-2xl font-bold text-gray-500 group-hover:bg-primary group-hover:text-black transition-colors">
                {name.charAt(0)}
            </div>
            <div className="text-primary font-mono text-xs mb-2">{role}</div>
            <h3 className="text-3xl font-display font-bold text-white mb-2">
                {portfolio ? (
                    <a href={portfolio} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:underline decoration-primary/50 underline-offset-4">
                        {name}
                    </a>
                ) : (
                    name
                )}
            </h3>
            <div className="text-sm font-bold text-gray-400 mb-4">{bg}</div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">{desc}</p>

            <div className="flex gap-4 mt-auto">
                {email && (
                    <a href={`mailto:${email}`} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                        <Mail className="w-4 h-4" />
                        {email}
                    </a>
                )}
            </div>
        </div>
    </div>
);

const AdvisorRow = ({ name, role }: any) => (
    <div className="mb-6 last:mb-0">
        <div className="text-xl font-bold text-white">{name}</div>
        <div className="text-sm text-gray-500">{role}</div>
    </div>
);
