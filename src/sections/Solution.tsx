import { motion } from 'framer-motion';
import { Camera, Pill, MessageCircle, Calendar, Bell, User, ShieldCheck } from 'lucide-react';

export const Solution = () => {
    const features = [
        { icon: Camera, title: "AI Pill Scanner", desc: "Snap → Analyze → Decide. Instant safety analysis." },
        { icon: Pill, title: "Interaction Checker", desc: "Detects dangerous drug combinations." },
        { icon: MessageCircle, title: "Dr. Pills AI", desc: "24/7 Chatbot in Urdu & English." },
        { icon: Calendar, title: "Cycle Tracker", desc: "AI-powered women's health insights." },
        { icon: Bell, title: "Smart Reminders", desc: "Never miss a dose. Intelligent alerts." },
        { icon: User, title: "Health Profile", desc: "Personalized to YOUR conditions." },
    ];

    return (
        <section className="flex flex-col justify-center items-center px-4">
            <div className="text-center mb-12">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 bg-green-900/40 border border-green-500/40 px-4 py-1.5 rounded-full mb-4"
                >
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm font-semibold uppercase">Patent Pending Technology</span>
                </motion.div>
                <h2>6 Life-Saving Features</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
                {features.map((f, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="glass-card flex flex-col items-center text-center p-8 hover:bg-green-900/10 cursor-default"
                    >
                        <div className="bg-green-500/20 p-4 rounded-full mb-4 text-green-400">
                            <f.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-white">{f.title}</h3>
                        <p>{f.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
