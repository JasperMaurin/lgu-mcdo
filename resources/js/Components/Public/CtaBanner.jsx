import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import AnimatedSection from './AnimatedSection';
import { Tilt3DCard } from './Scroll3D';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function CtaBanner({ title, description, primaryHref = '/login', primaryLabel = 'Access Portal', secondaryHref, secondaryLabel }) {
    const reducedMotion = useReducedMotion();

    return (
        <AnimatedSection className="max-w-5xl mx-auto">
            <Tilt3DCard maxTilt={4}>
                <div className="public-cta group">
                    <div className="absolute inset-0 public-grid-pattern opacity-15" aria-hidden="true" />
                    <div
                        className="absolute top-0 left-0 right-0 h-[4px]"
                        style={{ background: 'linear-gradient(90deg, #3ea681, #cba232, #dd7b3c)' }}
                        aria-hidden="true"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -top-24 -left-16 w-72 h-72 rounded-full blur-3xl pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(62,166,129,0.28), transparent 70%)' }}
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full blur-3xl pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(201,98,35,0.28), transparent 70%)' }}
                    />

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55 }}
                        className="relative z-10"
                    >
                        <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                            {title}
                        </h2>
                        <p className="text-slate-200/85 mb-9 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                            {description}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3.5">
                            <a
                                href={primaryHref}
                                className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-black/30 transition-all duration-200"
                            >
                                <span>{primaryLabel}</span>
                                <ArrowRightIcon className="w-4 h-4" />
                            </a>
                            {secondaryHref && secondaryLabel && (
                                <a
                                    href={secondaryHref}
                                    className="inline-flex items-center gap-2 font-semibold py-3.5 px-8 rounded-xl border border-amber-200/40 bg-white/5 backdrop-blur-sm text-white hover:bg-white hover:text-slate-900 transition-all duration-200"
                                >
                                    {secondaryLabel}
                                </a>
                            )}
                        </div>
                    </motion.div>
                </div>
            </Tilt3DCard>
        </AnimatedSection>
    );
}
