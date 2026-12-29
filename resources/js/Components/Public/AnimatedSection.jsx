import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Scroll-driven 3D entrance section.
 * Continuously tilts from gentle 3D depth to crisp flat alignment as it enters view,
 * while keeping opacity high so content is always razor-sharp and effortless to read.
 */
export default function AnimatedSection({ children, className = '', delay = 0, as: Tag = 'section', depth3D = true }) {
    const reducedMotion = useReducedMotion();
    const ref = useRef(null);
    const MotionTag = motion[Tag] ?? motion.section;

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start 96%', 'start 58%'],
    });

    const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.4 });
    const rotateX = useTransform(smoothProgress, [0, 1], [8, 0]);
    const y = useTransform(smoothProgress, [0, 1], [34, 0]);
    const scale = useTransform(smoothProgress, [0, 1], [0.965, 1]);
    const opacity = useTransform(smoothProgress, [0, 0.45, 1], [0.72, 0.94, 1]);

    if (reducedMotion || !depth3D) {
        return (
            <MotionTag
                ref={ref}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
                className={className}
            >
                {children}
            </MotionTag>
        );
    }

    return (
        <div ref={ref} style={{ perspective: '1400px' }} className="relative w-full">
            <MotionTag
                style={{
                    rotateX,
                    y,
                    scale,
                    opacity,
                    transformOrigin: '50% 0%',
                    transformStyle: 'preserve-3d',
                }}
                className={`will-change-transform ${className}`}
            >
                {children}
            </MotionTag>
        </div>
    );
}

export function AnimatedGrid({ children, className = '', stagger = 0.07 }) {
    const reducedMotion = useReducedMotion();

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-30px' }}
            variants={
                reducedMotion
                    ? {}
                    : {
                          hidden: {},
                          visible: { transition: { staggerChildren: stagger } },
                      }
            }
            style={{ perspective: '1200px' }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function AnimatedItem({ children, className = '' }) {
    const reducedMotion = useReducedMotion();

    return (
        <motion.div
            variants={
                reducedMotion
                    ? {}
                    : {
                          hidden: { opacity: 0, y: 22, rotateX: 10, scale: 0.96 },
                          visible: {
                              opacity: 1,
                              y: 0,
                              rotateX: 0,
                              scale: 1,
                              transition: { type: 'spring', stiffness: 240, damping: 24 },
                          },
                      }
            }
            style={{ transformOrigin: '50% 100%', transformStyle: 'preserve-3d' }}
            className={`will-change-transform ${className}`}
        >
            {children}
        </motion.div>
    );
}
