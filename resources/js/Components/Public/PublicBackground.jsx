import { motion, useScroll, useTransform } from 'framer-motion';
import sketchBalay from '../../../Images/sketch/balay.jpg';
import { Scroll3DCanvas } from './Scroll3D';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function PublicBackground() {
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const sketchY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
    const sketchScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);

    return (
        <div className="public-bg no-print-3d" aria-hidden="true">
            {/* Soft warm botanical & copper ambient aurora orbs */}
            <div
                className="aurora-orb w-[44vw] h-[44vw] max-w-[680px] max-h-[680px] -top-[18vw] -left-[10vw]"
                style={{ background: 'radial-gradient(circle, rgba(15,107,78,0.18), transparent 70%)' }}
            />
            <div
                className="aurora-orb w-[38vw] h-[38vw] max-w-[580px] max-h-[580px] top-[18vh] -right-[10vw]"
                style={{ background: 'radial-gradient(circle, rgba(176,77,22,0.15), transparent 70%)', animationDelay: '-5s' }}
            />
            <div
                className="aurora-orb w-[42vw] h-[42vw] max-w-[620px] max-h-[620px] -bottom-[16vw] left-[22vw]"
                style={{ background: 'radial-gradient(circle, rgba(177,133,31,0.14), transparent 70%)', animationDelay: '-10s' }}
            />

            {/* Municipal Hall Architectural Sketch — subtle parallax drift */}
            <motion.div
                className="absolute -inset-6 overflow-hidden pointer-events-none select-none"
                style={reducedMotion ? undefined : { y: sketchY, scale: sketchScale }}
            >
                <img
                    src={sketchBalay}
                    alt="Municipal Hall Sketch"
                    className="w-full h-full object-cover select-none pointer-events-none transition-opacity duration-300 mix-blend-multiply opacity-[0.14] dark:opacity-[0.09] dark:invert dark:mix-blend-screen sepia-[0.28]"
                />
            </motion.div>

            {/* Architectural Grid Coordinates Overlay */}
            <div className="absolute inset-0 public-grid-pattern opacity-45 dark:opacity-35 pointer-events-none" />

            {/* Live Scroll-Driven 3D Geometric Architecture Stage */}
            <Scroll3DCanvas variant="public" />
        </div>
    );
}
