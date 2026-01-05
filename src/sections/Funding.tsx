import { motion } from 'framer-motion';

export const Funding = () => {
    return (
        <section className="w-full">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full"
            >
                <div className="glass-card p-12 bg-white/[0.02]">
                    <h3 className="mb-8 font-display text-2xl text-center">Projected Growth</h3>
                    <div className="space-y-8">
                        <GrowthBar year="Year 1" revenue="54M" width="10%" opacity="opacity-30" />
                        <GrowthBar year="Year 2" revenue="270M" width="45%" opacity="opacity-60" />
                        <GrowthBar year="Year 3" revenue="810M" width="100%" color="bg-primary" opacity="opacity-100" />
                    </div>

                    <div className="mt-12 flex justify-between text-sm text-gray-500 font-mono tracking-widest border-t border-white/5 pt-6">
                        <span>*Figures in PKR</span>
                        <span>Based on 5% Market Penetration</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

const GrowthBar = ({ year, revenue, width, color = "bg-white", opacity }: any) => (
    <div className="group">
        <div className="flex justify-between text-sm mb-2 text-gray-400">
            <span>{year}</span>
            <span className="group-hover:text-white transition-colors">PKR {revenue}</span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className={`h-full ${color} ${opacity}`}
            />
        </div>
    </div>
);
