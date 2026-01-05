import { motion } from 'framer-motion';

export const Market = () => {
    return (
        <section className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-7xl mx-auto px-4">

            {/* Market Stats */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex-1 space-y-8"
            >
                <div>
                    <h2 className="mb-2">PKR 1.4 Trillion</h2>
                    <p className="text-green-400 font-bold uppercase tracking-widest">Digital Health Market</p>
                </div>

                <div className="space-y-4">
                    <div className="glass-card p-4 flex items-center gap-4">
                        <span className="text-4xl">📱</span>
                        <div>
                            <div className="text-2xl font-bold text-white">144 Million</div>
                            <div className="text-sm text-gray-400">Smartphone Users</div>
                        </div>
                    </div>
                    <div className="glass-card p-4 flex items-center gap-4">
                        <span className="text-4xl">💊</span>
                        <div>
                            <div className="text-2xl font-bold text-white">PKR 1.7 Trillion</div>
                            <div className="text-sm text-gray-400">Annual Medicine Spend</div>
                        </div>
                    </div>
                    <div className="glass-card p-4 flex items-center gap-4">
                        <span className="text-4xl">💸</span>
                        <div>
                            <div className="text-2xl font-bold text-white">85% Out-of-Pocket</div>
                            <div className="text-sm text-gray-400">Urgent need for guidance</div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Revenue Table */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex-1 w-full"
            >
                <div className="glass-card p-8 bg-black/20">
                    <h3 className="mb-6 text-center text-teal-400">Revenue Projections</h3>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-700 text-gray-400 text-sm">
                                <th className="pb-4">Metric</th>
                                <th className="pb-4">Year 1</th>
                                <th className="pb-4">Year 2</th>
                                <th className="pb-4 text-green-400">Year 3</th>
                            </tr>
                        </thead>
                        <tbody className="text-white">
                            <tr className="border-b border-gray-800">
                                <td className="py-4 text-gray-400">Users</td>
                                <td className="py-4">50K</td>
                                <td className="py-4">250K</td>
                                <td className="py-4 font-bold">750K</td>
                            </tr>
                            <tr className="border-b border-gray-800">
                                <td className="py-4 text-gray-400">Revenue</td>
                                <td className="py-4">54M</td>
                                <td className="py-4">270M</td>
                                <td className="py-4 font-bold text-green-400">810M</td>
                            </tr>
                            <tr>
                                <td className="py-4 text-gray-400">Margin</td>
                                <td className="py-4">30%</td>
                                <td className="py-4">45%</td>
                                <td className="py-4">52%</td>
                            </tr>
                        </tbody>
                    </table>
                    <div className="mt-6 pt-6 border-t border-gray-700 text-center">
                        <div className="text-sm text-gray-400 uppercase tracking-wider mb-1">Unit Economics</div>
                        <div className="text-2xl font-bold text-white">LTV:CAC = 20:1</div>
                    </div>
                </div>
            </motion.div>

        </section>
    );
};
