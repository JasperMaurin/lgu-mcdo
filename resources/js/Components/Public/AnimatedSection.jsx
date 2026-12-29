import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function AnimatedSection({ children, className = '', delay = 0, as = 'section' }) {
    const reducedMotion = useReducedMotion();
    const Tag = motion[as] ?? motion.section;

    return (
        <Tag
            initial={reducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '60px' }}
            transition={{ duration: 0.25, delay }}
            className={className}
        >
            {children}
        </Tag>
    );
}

export function AnimatedGrid({ children, className = '', stagger = 0.04 }) {
    const reducedMotion = useReducedMotion();

    return (
        <motion.div
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, margin: '60px' }}
            variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : stagger } } }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function AnimatedItem({ children, className = '' }) {
    return (
        <motion.div className={className}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } }}>
            {children}
        </motion.div>
    );
}
