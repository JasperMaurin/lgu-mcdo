import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SunIcon, MoonIcon, ArrowRightIcon, XMarkIcon, Bars3Icon } from '@heroicons/react/24/outline';
import mcdoLogo from '../../../Images/mcdologs.jpg';
import { PUBLIC_NAV_LINKS } from './navConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function PublicNav({ activePage, isDark, onToggleTheme }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navEntrance = reducedMotion
        ? {}
        : { initial: { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } };

    const mobileMenuMotion = reducedMotion
        ? {}
        : { initial: { height: 0, opacity: 0 }, animate: { height: 'auto', opacity: 1 }, exit: { height: 0, opacity: 0 }, transition: { duration: 0.3, ease: 'easeOut' } };

    return (
        <motion.nav
            className={`public-nav transition-all duration-300 ${
                scrolled ? 'py-2.5 shadow-lg' : 'py-3.5'
            }`}
            {...navEntrance}
        >
            {/* Top Jade → Brass → Copper accent hairline */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[3px]"
                style={{ background: 'linear-gradient(90deg, #0f6b4e 0%, #3ea681 30%, #cba232 62%, #b04d16 100%)' }}
            />
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                {/* Logo */}
                <a href="/" className="flex items-center gap-3 sm:gap-3.5 min-w-0 group">
                    <div className="shrink-0 bg-white dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm group-hover:border-blue-600 group-hover:shadow-md transition-all duration-300 group-hover:scale-105">
                        <img src={mcdoLogo} alt="MCDO Logo" className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-lg" />
                    </div>
                    <div className="min-w-0">
                        <div className="flex items-center gap-2">
                            <h2 className="font-outfit font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 dark:text-white truncate">
                                MCDO OPOL
                            </h2>
                            <span className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300 rounded-md border border-red-200 dark:border-red-900/60">
                                LGU
                            </span>
                        </div>
                        <p className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-[0.14em] font-semibold truncate">
                            Municipal Cooperative Development Office
                        </p>
                    </div>
                </a>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-slate-100/70 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/50 backdrop-blur-md">
                    {PUBLIC_NAV_LINKS.map(({ href, label, key }) => (
                        <a key={key} href={href} className={activePage === key ? 'public-nav-link public-nav-link-active' : 'public-nav-link'}>
                            {label}
                        </a>
                    ))}
                </div>

                {/* Desktop actions */}
                <div className="hidden md:flex items-center gap-2.5">
                    <motion.button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="w-10 h-10 rounded-xl bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-blue-500 hover:shadow-sm transition-all duration-200"
                        whileHover={reducedMotion ? {} : { rotate: 14, scale: 1.05 }}
                        whileTap={reducedMotion ? {} : { scale: 0.94 }}
                    >
                        {isDark ? <SunIcon className="w-5 h-5 text-amber-400" /> : <MoonIcon className="w-5 h-5 text-slate-600" />}
                    </motion.button>
                    <a
                        href="/login"
                        className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2.5 px-5 rounded-xl shadow-md shadow-blue-900/20 hover:shadow-lg transition-all duration-200 text-sm"
                    >
                        <span>Access Portal</span>
                        <ArrowRightIcon className="w-4 h-4" />
                    </a>
                </div>

                {/* Mobile toggle */}
                <div className="flex items-center gap-2 md:hidden">
                    <motion.button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center"
                        whileHover={reducedMotion ? {} : { rotate: 12 }}
                        whileTap={reducedMotion ? {} : { scale: 0.95 }}
                    >
                        {isDark ? <SunIcon className="w-5 h-5 text-amber-400" /> : <MoonIcon className="w-5 h-5 text-slate-600" />}
                    </motion.button>
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((o) => !o)}
                        aria-expanded={mobileMenuOpen}
                        aria-label="Toggle menu"
                        className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center"
                    >
                        {mobileMenuOpen
                            ? <XMarkIcon className="w-5 h-5 text-slate-700 dark:text-slate-200" />
                            : <Bars3Icon className="w-5 h-5 text-slate-700 dark:text-slate-200" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div {...mobileMenuMotion} className="md:hidden overflow-hidden">
                        <div className="pt-4 pb-2 space-y-1 border-t border-slate-200 dark:border-slate-800 mt-3">
                            {PUBLIC_NAV_LINKS.map(({ href, label, key }) => (
                                <a
                                    key={key}
                                    href={href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block font-semibold py-2.5 px-4 rounded-xl transition-colors ${
                                        activePage === key
                                            ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                                >
                                    {label}
                                </a>
                            ))}
                            <a
                                href="/login"
                                className="btn-shimmer block bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2.5 px-5 rounded-xl text-center mt-3 shadow-sm"
                            >
                                Access Portal
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
