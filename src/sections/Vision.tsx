import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Download } from 'lucide-react';

export const Vision = () => {
    return (
        <section className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-4">
            <div className="bg-gradient-mesh opacity-50" />

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                Join Pakistan's First Patent-Protected AI Health Startup
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl text-gray-300 mb-12 leading-relaxed"
            >
                "12,000 Pakistanis die from medication errors each year.<br />
                We're building the AI guardian that stops this—<br />
                <span className="text-white font-bold">one pill scan at a time.</span>"
            </motion.p>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap justify-center gap-6"
            >
                <a href="mailto:founder@pillsai.com" className="btn-primary">
                    <Mail className="w-5 h-5" /> Email Us
                </a>
                <a href="https://wa.me/920000000000" className="btn-outline">
                    <Phone className="w-5 h-5" /> WhatsApp
                </a>
                <a href="#" className="btn-outline">
                    <Linkedin className="w-5 h-5" /> LinkedIn
                </a>
            </motion.div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                className="mt-8 text-sm text-gray-500 flex items-center gap-2 hover:text-green-400 transition-colors"
            >
                <Download className="w-4 h-4" /> Download Pitch Deck PDF
            </motion.button>

            <div className="absolute bottom-8 text-sm text-gray-600">
                Made with ❤️ in Pakistan 🇵🇰
            </div>
        </section>
    );
};
