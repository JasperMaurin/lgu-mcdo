import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function SectionHeading({ eyebrow, title, description, className = '' }) {
    const reducedMotion = useReducedMotion();

    const headingMotion = reducedMotion
        ? {}
        : {
              initial: { opacity: 0, y: 18, rotateX: -16 },
              whileInView: { opacity: 1, y: 0, rotateX: 0 },
              viewport: { once: true, margin: '-30px' },
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          };

    return (
        <div className="scene-3d">
            <motion.div className={`text-center mb-12 sm:mb-14 ${className}`} {...headingMotion}>
                {eyebrow && (
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50/90 dark:bg-red-950/60 border border-red-200/80 dark:border-red-900/60 public-eyebrow text-[10.5px] font-extrabold uppercase text-red-700 dark:text-red-300">
                        <span className="w-1.5 h-1.5 rotate-45 bg-red-500" />
                        {eyebrow}
                    </span>
                )}
                {title && (
                    <h2 className="font-outfit text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-slate-900 dark:text-white mt-3 leading-tight tracking-tight">
                        {title}
                    </h2>
                )}
                {description && (
                    <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mt-4 text-base sm:text-lg leading-relaxed">
                        {description}
                    </p>
                )}
                {/* Sculpted diamond • gradient bar • diamond ornament */}
                <div className="flex items-center justify-center gap-2.5 mt-5">
                    <motion.span
                        className="w-2 h-2 rotate-45 bg-blue-600 dark:bg-blue-400"
                        initial={reducedMotion ? { scale: 1 } : { scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                    />
                    <motion.div
                        className="h-[3px] rounded-full"
                        style={{ background: 'linear-gradient(90deg, #0f6b4e, #cba232, #b04d16)' }}
                        initial={reducedMotion ? { width: '3.25rem' } : { width: 0 }}
                        whileInView={{ width: '3.25rem' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <motion.span
                        className="w-2 h-2 rotate-45 bg-red-600 dark:bg-red-400"
                        initial={reducedMotion ? { scale: 1 } : { scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.25 }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
