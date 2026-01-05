import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home,
    Search, // Problem
    Target, // Target Audience
    Box, // Product
    Globe, // Market
    BarChart3, // Business
    Swords, // Competition
    Rocket, // Traction
    Users, // Team
    Wallet, // Invest
    ChevronLeft,
    ChevronRight,
    ShieldCheck
} from 'lucide-react';
import { useState } from 'react';

export const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(true);

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Problem', path: '/problem', icon: Search },
        { name: 'Target', path: '/target-audience', icon: Target },
        { name: 'Product', path: '/product', icon: Box },
        { name: 'Market', path: '/market', icon: Globe },
        { name: 'Business', path: '/business', icon: BarChart3 },
        { name: 'Competitors', path: '/competition', icon: Swords },
        { name: 'Traction', path: '/traction', icon: Rocket },
        { name: 'Team', path: '/team', icon: Users },
        { name: 'Invest', path: '/invest', icon: Wallet }
    ];

    return (
        <motion.aside
            initial={{ width: 80 }}
            animate={{ width: isCollapsed ? 80 : 280 }}
            className="fixed top-0 left-0 h-screen z-50 glass-card border-l-0 border-y-0 rounded-none flex flex-col justify-between py-8 transition-all duration-300 ease-in-out border-r border-white/10"
        >
            {/* Header / Logo */}
            <div className="px-5 flex items-center justify-between overflow-hidden whitespace-nowrap min-h-[40px]">
                <div className="flex items-center gap-3 min-w-max">
                    <div className="w-10 h-10 bg-gradient-to-tr from-primary to-secondary rounded-xl flex items-center justify-center text-black font-bold text-xl shadow-[0_0_20px_rgba(0,220,130,0.3)]">
                        P
                    </div>
                    <AnimatePresence>
                        {!isCollapsed && (
                            <motion.span
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="font-display font-bold text-xl tracking-tight text-white"
                            >
                                PILLS AI
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation - Scrollable */}
            <nav className="flex-1 flex flex-col gap-2 mt-8 px-3 overflow-y-auto no-scrollbar">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => `
              relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group min-h-[48px]
              ${isActive ? 'bg-primary/20 text-primary' : 'text-gray-400 hover:bg-white/5 hover:text-white'}
            `}
                    >
                        <link.icon className="w-6 h-6 min-w-[24px]" />
                        <AnimatePresence>
                            {!isCollapsed && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="font-medium whitespace-nowrap"
                                >
                                    {link.name}
                                </motion.span>
                            )}
                        </AnimatePresence>

                        {/* Hover Glow */}
                        <div className="absolute inset-0 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </NavLink>
                ))}
            </nav>

            {/* Footer / Toggle */}
            <div className="px-3 flex flex-col gap-4 mt-4">
                {!isCollapsed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20 flex items-center gap-3"
                    >
                        <ShieldCheck className="w-5 h-5 text-amber-400" />
                        <div className="text-xs">
                            <div className="text-amber-400 font-bold">PATENT PENDING</div>
                            <div className="text-amber-500/70">Govt. of Pakistan</div>
                        </div>
                    </motion.div>
                )}

                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center justify-center p-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                >
                    {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
                </button>
            </div>
        </motion.aside>
    );
};
