import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export const Traction = () => {
    return (
        <section className="flex flex-col items-center justify-center max-w-5xl mx-auto px-4">
            <h2 className="mb-12">Fully Functional MVP</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                <TractionGroup title="Technology" delay={0}>
                    <CheckItem text="Patent Pending (Govt. of Pakistan)" highlight />
                    <CheckItem text="Google Gemini 2.5 Integrated" />
                    <CheckItem text="92% Vision AI Accuracy" />
                    <CheckItem text="Bilingual (Urdu/English) Engine" />
                </TractionGroup>

                <TractionGroup title="Validation" delay={0.2}>
                    <CheckItem text="50+ Beta Testers" />
                    <CheckItem text="8-12 Queries/Day per User" />
                    <CheckItem text="Official Patent Approval (This Week)" highlight />
                    <CheckItem text="Partnership Talks: Getz Pharma" />
                </TractionGroup>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-16 glass-card w-full max-w-3xl flex justify-between items-center p-8 bg-gradient-to-r from-green-900/20 to-teal-900/20 border-green-500/30"
            >
                <div className="flex items-center gap-4">
                    <ShieldCheck className="w-12 h-12 text-green-400" />
                    <div>
                        <div className="text-xl font-bold text-white">Patent Status</div>
                        <div className="text-green-400">Govt. of Pakistan</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-gray-400 text-sm uppdercase">Filing Status</div>
                    <div className="text-2xl font-bold text-white">Pending Approval</div>
                </div>
            </motion.div>
        </section>
    );
};

const TractionGroup = ({ title, children, delay }: { title: string, children: React.ReactNode, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay, duration: 0.5 }}
        className="space-y-4"
    >
        <h3 className="text-teal-400 border-b border-gray-700 pb-2 mb-4">{title}</h3>
        <ul className="space-y-4">
            {children}
        </ul>
    </motion.div>
);

const CheckItem = ({ text, highlight = false }: { text: string, highlight?: boolean }) => (
    <li className={`flex items-center gap-3 text-lg ${highlight ? 'text-white font-semibold' : 'text-gray-300'}`}>
        <CheckCircle2 className={`w-6 h-6 ${highlight ? 'text-green-400' : 'text-gray-500'}`} />
        {text}
    </li>
);
