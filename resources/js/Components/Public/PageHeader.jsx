import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function PageHeader({ eyebrow, title, titleLine2, description }) {
    const reducedMotion = useReducedMotion();

    const unfold = (delay = 0) =>
        reducedMotion
            ? {}
            : {
                  initial: { opacity: 0, y: 20, rotateX: -20 },
                  animate: { opacity: 1, y: 0, rotateX: 0 },
                  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
              };

    return (
        <div className="relative max-w-5xl mx-auto text-center mb-12 sm:mb-16 pt-4 scene-3d">
            <motion.div
                {...unfold(0)}
                className="inline-flex items-center gap-2.5 bg-white/85 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/70 px-4 py-1.5 rounded-full mb-6 shadow-sm"
            >
                <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(201,98,35,0.65)]" />
                <span className="public-eyebrow text-[11px] font-extrabold uppercase text-slate-700 dark:text-slate-200">{eyebrow}</span>
            </motion.div>

            <motion.h1
                {...unfold(0.08)}
                style={{ transformStyle: 'preserve-3d' }}
                className="font-outfit text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08] mb-5"
            >
                <span>{title}</span>
                {titleLine2 && (
                    <>
                        <br />
                        <span className="public-title-gradient">{titleLine2}</span>
                    </>
                )}
            </motion.h1>

            {description && (
                <motion.p
                    {...unfold(0.16)}
                    className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto px-2 mb-6"
                >
                    {description}
                </motion.p>
            )}

            {/* Architectural Jade → Brass → Copper Ornament */}
            <div className="flex items-center justify-center gap-2.5 mt-5">
                <span className="w-2 h-2 rotate-45 bg-blue-600 dark:bg-blue-400" />
                <motion.div
                    className="h-[3px] rounded-full"
                    style={{ background: 'linear-gradient(90deg, #0f6b4e, #cba232, #b04d16)' }}
                    initial={reducedMotion ? { width: '4.5rem' } : { width: 0 }}
                    animate={{ width: '4.5rem' }}
                    transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
                <span className="w-2 h-2 rotate-45 bg-red-600 dark:bg-red-400" />
            </div>
        </div>
    );
}
