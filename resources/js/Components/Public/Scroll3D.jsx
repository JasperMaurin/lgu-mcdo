import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// ── Mathematical 3D Helpers for High-DPI Projection Engine ──
const PHI = (1 + Math.sqrt(5)) / 2;

function normalize(v) {
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
}

function createIcosahedron() {
    const raw = [
        [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
        [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
        [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
    ].map(normalize);

    const faces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];

    const edgeSet = new Set();
    const edges = [];
    for (const f of faces) {
        const pairs = [[f[0], f[1]], [f[1], f[2]], [f[2], f[0]]];
        for (const [a, b] of pairs) {
            const key = a < b ? `${a}-${b}` : `${b}-${a}`;
            if (!edgeSet.has(key)) {
                edgeSet.add(key);
                edges.push([a, b]);
            }
        }
    }
    return { vertices: raw, edges, faces };
}

function createOctahedron() {
    const vertices = [
        [1, 0, 0], [-1, 0, 0],
        [0, 1, 0], [0, -1, 0],
        [0, 0, 1], [0, 0, -1],
    ];
    const edges = [
        [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 2], [1, 3], [1, 4], [1, 5],
        [2, 4], [4, 3], [3, 5], [5, 2],
    ];
    const faces = [
        [0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2],
        [1, 4, 2], [1, 3, 4], [1, 5, 3], [1, 2, 5],
    ];
    return { vertices, edges, faces };
}

function rotatePoint([x, y, z], rx, ry, rz) {
    // Rotate X
    const cy = Math.cos(rx), sy = Math.sin(rx);
    const y1 = y * cy - z * sy;
    const z1 = y * sy + z * cy;
    // Rotate Y
    const cx = Math.cos(ry), sx = Math.sin(ry);
    const x2 = x * cx + z1 * sx;
    const z2 = -x * sx + z1 * cx;
    // Rotate Z
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const x3 = x2 * cz - y1 * sz;
    const y3 = x2 * sz + y1 * cz;
    return [x3, y3, z2];
}

function createRing(radius, segments = 64) {
    const pts = [];
    for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
}

const ICOSAHEDRON = createIcosahedron();
const OCTAHEDRON = createOctahedron();
const RING_A = createRing(1.38, 72);
const RING_B = createRing(1.62, 84);
const RING_C = createRing(1.9, 92);

// Deterministic floating 3D cooperative nodes
const CONSTELLATION = Array.from({ length: 34 }, (_, i) => {
    const theta = i * 2.3999632; // golden angle
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 34);
    const r = 1.95 + (i % 5) * 0.42;
    return [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.9,
        r * Math.sin(phi) * Math.sin(theta),
        i % 3 === 0 ? 'copper' : i % 3 === 1 ? 'jade' : 'brass',
        1.6 + (i % 4) * 0.65,
    ];
});

/**
 * Full-viewport scroll-driven 3D architectural sculpture canvas.
 * Real perspective projection + depth-sorted translucent facets + orbital rings + floor grid.
 * Scrubs continuously with window scroll position, velocity, and pointer parallax.
 */
export function Scroll3DCanvas({ variant = 'public', className = '' }) {
    const canvasRef = useRef(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let rafId = null;

        let targetScroll = 0;
        let smoothScroll = 0;
        let lastScrollY = window.scrollY;
        let scrollVelocity = 0;
        let pointerX = 0;
        let pointerY = 0;
        let smoothPX = 0;
        let smoothPY = 0;
        let time = 0;
        let isDark = document.documentElement.classList.contains('dark');

        const isDashboard = variant === 'dashboard';
        const isLogin = variant === 'login';

        const resize = () => {
            if (isLogin && canvas.parentElement) {
                const rect = canvas.parentElement.getBoundingClientRect();
                width = Math.max(rect.width, 320);
                height = Math.max(rect.height, 320);
            } else {
                width = window.innerWidth;
                height = window.innerHeight;
            }
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const onScroll = () => {
            const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
            const currentY = window.scrollY;
            targetScroll = Math.min(Math.max(currentY / maxScroll, 0), 1);
            scrollVelocity = Math.max(-0.08, Math.min(0.08, (currentY - lastScrollY) * 0.0007));
            lastScrollY = currentY;
        };

        const onPointerMove = (e) => {
            pointerX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
            pointerY = (e.clientY / Math.max(height, 1) - 0.5) * 2;
        };

        const observer = new MutationObserver(() => {
            isDark = document.documentElement.classList.contains('dark');
            if (reducedMotion) render();
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

        const palette = () =>
            isDark
                ? {
                      jadeEdge: [62, 166, 129],
                      jadeFace: [30, 135, 101],
                      copperEdge: [221, 123, 60],
                      copperFace: [201, 98, 35],
                      brass: [203, 162, 50],
                      grid: [110, 197, 164],
                      alphaScale: isDashboard ? 0.42 : isLogin ? 0.78 : 0.85,
                  }
                : {
                      jadeEdge: [15, 107, 78],
                      jadeFace: [15, 107, 78],
                      copperEdge: [176, 77, 22],
                      copperFace: [201, 98, 35],
                      brass: [177, 133, 31],
                      grid: [15, 107, 78],
                      alphaScale: isDashboard ? 0.34 : isLogin ? 0.65 : 0.72,
                  };

        const render = () => {
            ctx.clearRect(0, 0, width, height);
            const p = palette();
            const a = p.alphaScale;

            // Smooth camera drift mapped to scroll (0 → 1)
            const s = smoothScroll;
            const swayX = isLogin
                ? width * 0.52
                : isDashboard
                  ? width * 0.82
                  : width * (0.8 - Math.sin(s * Math.PI) * 0.58 + (width < 768 ? -0.18 : 0));
            const swayY = isLogin
                ? height * 0.5
                : isDashboard
                  ? height * 0.34
                  : height * (0.4 + Math.cos(s * Math.PI * 1.4) * 0.14);

            const baseScale = Math.min(width, height) * (isDashboard ? 0.21 : isLogin ? 0.32 : width < 640 ? 0.23 : 0.26);
            const breathScale = baseScale * (1 + Math.sin(s * Math.PI * 2) * 0.1 + Math.sin(time * 0.7) * 0.025);
            const fov = 4.6;

            const project = (pt, cx = swayX, cy = swayY, scale = breathScale) => {
                const depth = fov + pt[2];
                const factor = fov / Math.max(depth, 0.5);
                return [cx + pt[0] * scale * factor, cy + pt[1] * scale * factor, pt[2], factor];
            };

            // 1. Subtle 3D Perspective Architectural Floor Grid (bottom receding plane)
            const gridAlpha = (isDark ? 0.12 : 0.085) * a;
            if (!isLogin) {
                const gridPitch = 0.52 + s * 0.18 + smoothPY * 0.05;
                const gridYaw = s * 0.5 + smoothPX * 0.14;
                const gridCenterX = width * 0.5;
                const gridCenterY = height * 0.94;
                const gridScale = Math.min(width, 1300) * 0.21;

                ctx.lineWidth = 1;
                const lines = 7;
                for (let i = -lines; i <= lines; i++) {
                    // Longitudinal
                    const p1 = rotatePoint([i * 0.85, 0, -2.5], gridPitch, gridYaw, 0);
                    const p2 = rotatePoint([i * 0.85, 0, 5.2], gridPitch, gridYaw, 0);
                    const s1 = project(p1, gridCenterX, gridCenterY, gridScale);
                    const s2 = project(p2, gridCenterX, gridCenterY, gridScale);
                    const grad = ctx.createLinearGradient(s1[0], s1[1], s2[0], s2[1]);
                    grad.addColorStop(0, `rgba(${p.grid[0]}, ${p.grid[1]}, ${p.grid[2]}, ${gridAlpha * 1.15})`);
                    grad.addColorStop(1, `rgba(${p.grid[0]}, ${p.grid[1]}, ${p.grid[2]}, 0)`);
                    ctx.strokeStyle = grad;
                    ctx.beginPath();
                    ctx.moveTo(s1[0], s1[1]);
                    ctx.lineTo(s2[0], s2[1]);
                    ctx.stroke();
                }
                for (let j = -2; j <= 6; j++) {
                    const p1 = rotatePoint([-lines * 0.85, 0, j * 0.85], gridPitch, gridYaw, 0);
                    const p2 = rotatePoint([lines * 0.85, 0, j * 0.85], gridPitch, gridYaw, 0);
                    const s1 = project(p1, gridCenterX, gridCenterY, gridScale);
                    const s2 = project(p2, gridCenterX, gridCenterY, gridScale);
                    const fade = Math.max(0, 1 - (j + 2) / 9);
                    ctx.strokeStyle = `rgba(${p.grid[0]}, ${p.grid[1]}, ${p.grid[2]}, ${gridAlpha * fade})`;
                    ctx.beginPath();
                    ctx.moveTo(s1[0], s1[1]);
                    ctx.lineTo(s2[0], s2[1]);
                    ctx.stroke();
                }
            }

            // Combined 3D rotation driven strongly by scroll progress!
            const rx = 0.42 + s * Math.PI * 1.9 + smoothPY * 0.28 + time * 0.14;
            const ry = 0.6 + s * Math.PI * 3.1 + smoothPX * 0.36 + time * 0.22;
            const rz = s * Math.PI * 0.75 + Math.sin(time * 0.35) * 0.08;

            // Soft radial glow behind the 3D sculpture
            const halo = ctx.createRadialGradient(swayX, swayY, 10, swayX, swayY, breathScale * 2.1);
            halo.addColorStop(0, `rgba(${p.jadeFace[0]}, ${p.jadeFace[1]}, ${p.jadeFace[2]}, ${0.14 * a})`);
            halo.addColorStop(0.55, `rgba(${p.copperFace[0]}, ${p.copperFace[1]}, ${p.copperFace[2]}, ${0.06 * a})`);
            halo.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(swayX, swayY, breathScale * 2.1, 0, Math.PI * 2);
            ctx.fill();

            // 2. Three Tilted 3D Orbital Gyroscope Rings
            const drawRing = (ringPts, rRx, rRy, rRz, color, alpha, dash = []) => {
                ctx.save();
                ctx.setLineDash(dash);
                ctx.lineWidth = 1.15;
                for (let i = 0; i < ringPts.length; i++) {
                    const pA = rotatePoint(ringPts[i], rRx, rRy, rRz);
                    const pB = rotatePoint(ringPts[(i + 1) % ringPts.length], rRx, rRy, rRz);
                    const sA = project(pA);
                    const sB = project(pB);
                    const depthFade = Math.max(0.18, Math.min(1, (2.2 - (pA[2] + pB[2]) * 0.5) / 3.4));
                    ctx.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha * depthFade * a})`;
                    ctx.beginPath();
                    ctx.moveTo(sA[0], sA[1]);
                    ctx.lineTo(sB[0], sB[1]);
                    ctx.stroke();
                }
                ctx.restore();
            };

            drawRing(RING_A, rx * 0.8 + 0.9, ry * 0.65, 0.35, p.copperEdge, 0.38);
            drawRing(RING_B, -rx * 0.55 + 1.2, ry * 0.9 + 0.4, -0.5, p.brass, 0.3, [4, 6]);
            drawRing(RING_C, rx * 0.35 + 0.5, -ry * 0.45, rz + 0.9, p.jadeEdge, 0.24);

            // 3. Outer 3D Geodesic Icosahedron — Depth-Sorted Translucent Facets
            const icoWorld = ICOSAHEDRON.vertices.map((v) => rotatePoint(v, rx, ry, rz));
            const icoScreen = icoWorld.map((v) => project(v));

            const sortedFaces = ICOSAHEDRON.faces
                .map((face, idx) => {
                    const zAvg = (icoWorld[face[0]][2] + icoWorld[face[1]][2] + icoWorld[face[2]][2]) / 3;
                    return { face, zAvg, idx };
                })
                .sort((f1, f2) => f2.zAvg - f1.zAvg);

            for (const { face, zAvg, idx } of sortedFaces) {
                const pa = icoScreen[face[0]];
                const pb = icoScreen[face[1]];
                const pc = icoScreen[face[2]];
                const light = Math.max(0.08, Math.min(1, (1.2 - zAvg) * 0.55));
                const useCopper = idx % 5 === 0;
                const col = useCopper ? p.copperFace : p.jadeFace;
                const faceAlpha = (isDark ? 0.095 : 0.06) * light * a;

                ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${faceAlpha})`;
                ctx.beginPath();
                ctx.moveTo(pa[0], pa[1]);
                ctx.lineTo(pb[0], pb[1]);
                ctx.lineTo(pc[0], pc[1]);
                ctx.closePath();
                ctx.fill();
            }

            // Crisp wireframe edges on outer icosahedron
            ctx.lineWidth = 1.15;
            for (const [i, j] of ICOSAHEDRON.edges) {
                const zMid = (icoWorld[i][2] + icoWorld[j][2]) * 0.5;
                const depthFade = Math.max(0.18, Math.min(1, (1.4 - zMid) / 2.4));
                const pa = icoScreen[i];
                const pb = icoScreen[j];
                ctx.strokeStyle = `rgba(${p.jadeEdge[0]}, ${p.jadeEdge[1]}, ${p.jadeEdge[2]}, ${0.46 * depthFade * a})`;
                ctx.beginPath();
                ctx.moveTo(pa[0], pa[1]);
                ctx.lineTo(pb[0], pb[1]);
                ctx.stroke();
            }

            // 4. Inner Counter-Rotating 3D Octahedron Core (Burnished Copper & Gold)
            const innerWorld = OCTAHEDRON.vertices.map((v) =>
                rotatePoint([v[0] * 0.58, v[1] * 0.58, v[2] * 0.58], -rx * 1.35, -ry * 1.15, rz * 1.4)
            );
            const innerScreen = innerWorld.map((v) => project(v));

            for (const face of OCTAHEDRON.faces) {
                const pa = innerScreen[face[0]];
                const pb = innerScreen[face[1]];
                const pc = innerScreen[face[2]];
                const zAvg = (innerWorld[face[0]][2] + innerWorld[face[1]][2] + innerWorld[face[2]][2]) / 3;
                const light = Math.max(0.15, Math.min(1, (0.9 - zAvg) * 0.7));
                ctx.fillStyle = `rgba(${p.copperFace[0]}, ${p.copperFace[1]}, ${p.copperFace[2]}, ${0.13 * light * a})`;
                ctx.beginPath();
                ctx.moveTo(pa[0], pa[1]);
                ctx.lineTo(pb[0], pb[1]);
                ctx.lineTo(pc[0], pc[1]);
                ctx.closePath();
                ctx.fill();
            }

            ctx.lineWidth = 1.25;
            for (const [i, j] of OCTAHEDRON.edges) {
                const pa = innerScreen[i];
                const pb = innerScreen[j];
                ctx.strokeStyle = `rgba(${p.copperEdge[0]}, ${p.copperEdge[1]}, ${p.copperEdge[2]}, ${0.65 * a})`;
                ctx.beginPath();
                ctx.moveTo(pa[0], pa[1]);
                ctx.lineTo(pb[0], pb[1]);
                ctx.stroke();
            }

            // Vertex glowing nodes on outer icosahedron
            for (let i = 0; i < icoScreen.length; i++) {
                const [vx, vy, vz, f] = icoScreen[i];
                const depthFade = Math.max(0.25, Math.min(1, (1.5 - vz) / 2.5));
                const nodeColor = i % 3 === 0 ? p.copperEdge : i % 3 === 1 ? p.brass : p.jadeEdge;
                ctx.fillStyle = `rgba(${nodeColor[0]}, ${nodeColor[1]}, ${nodeColor[2]}, ${0.85 * depthFade * a})`;
                ctx.beginPath();
                ctx.arc(vx, vy, 2.2 * f, 0, Math.PI * 2);
                ctx.fill();
            }

            // 5. Orbiting 3D Cooperative Node Constellation + Proximity Filaments
            const nodeScreen = CONSTELLATION.map(([x, y, z, tone, radius], i) => {
                const rot = rotatePoint(
                    [x, y + Math.sin(time * 0.6 + i) * 0.08, z],
                    rx * 0.35 + 0.15,
                    -ry * 0.42 + s * 1.6,
                    rz * 0.3
                );
                return { s: project(rot), tone, radius, z: rot[2] };
            });

            ctx.lineWidth = 0.75;
            for (let i = 0; i < nodeScreen.length; i++) {
                for (let j = i + 1; j < nodeScreen.length; j++) {
                    const dx = nodeScreen[i].s[0] - nodeScreen[j].s[0];
                    const dy = nodeScreen[i].s[1] - nodeScreen[j].s[1];
                    const dist = Math.hypot(dx, dy);
                    if (dist < breathScale * 0.78) {
                        const lineAlpha = (1 - dist / (breathScale * 0.78)) * 0.18 * a;
                        ctx.strokeStyle = `rgba(${p.brass[0]}, ${p.brass[1]}, ${p.brass[2]}, ${lineAlpha})`;
                        ctx.beginPath();
                        ctx.moveTo(nodeScreen[i].s[0], nodeScreen[i].s[1]);
                        ctx.lineTo(nodeScreen[j].s[0], nodeScreen[j].s[1]);
                        ctx.stroke();
                    }
                }
            }

            for (const n of nodeScreen) {
                const col = n.tone === 'copper' ? p.copperEdge : n.tone === 'brass' ? p.brass : p.jadeEdge;
                const depthFade = Math.max(0.18, Math.min(0.92, (2.8 - n.z) / 4.5));
                ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${0.62 * depthFade * a})`;
                ctx.beginPath();
                ctx.arc(n.s[0], n.s[1], Math.max(0.9, n.radius * n.s[3] * 0.9), 0, Math.PI * 2);
                ctx.fill();
            }
        };

        const tick = () => {
            time += 0.008 + Math.abs(scrollVelocity) * 2.2;
            scrollVelocity *= 0.92;
            smoothScroll += (targetScroll - smoothScroll) * 0.08;
            smoothPX += (pointerX - smoothPX) * 0.06;
            smoothPY += (pointerY - smoothPY) * 0.06;
            render();
            rafId = requestAnimationFrame(tick);
        };

        resize();
        onScroll();
        window.addEventListener('resize', resize);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('pointermove', onPointerMove, { passive: true });

        if (reducedMotion) {
            render();
        } else {
            rafId = requestAnimationFrame(tick);
        }

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('pointermove', onPointerMove);
            observer.disconnect();
        };
    }, [reducedMotion, variant]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`no-print-3d fixed inset-0 w-full h-full pointer-events-none select-none z-0 ${className}`}
        />
    );
}

/**
 * Top razor-sharp 3D-feel scroll progress ribbon + subtle floating depth compass.
 */
export function ScrollProgress3D({ showCompass = true }) {
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 26,
        restDelta: 0.001,
    });
    const rotateY = useTransform(smoothProgress, [0, 1], [0, 540]);
    const rotateX = useTransform(smoothProgress, [0, 1], [15, 375]);
    const [pct, setPct] = useState(0);

    useEffect(() => {
        return smoothProgress.on('change', (v) => {
            setPct(Math.round(Math.max(0, Math.min(1, v)) * 100));
        });
    }, [smoothProgress]);

    return (
        <>
            {/* Top gradient scroll ribbon */}
            <motion.div
                aria-hidden="true"
                className="no-print-3d fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left pointer-events-none"
                style={{
                    scaleX: reducedMotion ? scrollYProgress : smoothProgress,
                    background: 'linear-gradient(90deg, #0f6b4e 0%, #3ea681 35%, #cba232 68%, #c96223 100%)',
                    boxShadow: '0 0 12px rgba(62, 166, 129, 0.55)',
                }}
            />

            {/* Floating 3D scroll depth gauge (desktop only, quiet & click-to-top) */}
            {showCompass && !reducedMotion && (
                <motion.button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    aria-label="Scroll depth indicator — click to return to top"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: pct > 4 ? 1 : 0, y: pct > 4 ? 0 : 18 }}
                    transition={{ duration: 0.25 }}
                    className={`no-print-3d hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-3 py-2 rounded-full border border-slate-300/70 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg hover:border-blue-500 transition-colors cursor-pointer ${
                        pct > 4 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                >
                    <div className="w-5 h-5 flex items-center justify-center" style={{ perspective: '160px' }}>
                        <motion.span
                            className="block w-3.5 h-3.5 rounded-[3px] border border-blue-500/90 dark:border-blue-400 bg-gradient-to-br from-blue-600/30 via-indigo-400/20 to-red-500/40 shadow-xs"
                            style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }}
                        />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200 tabular-nums min-w-[30px] text-right">
                        {String(pct).padStart(2, '0')}%
                    </span>
                </motion.button>
            )}
        </>
    );
}

/**
 * Interactive pointer-tracking 3D tilt card with subtle moving specular sheen.
 */
export function Tilt3DCard({ children, className = '', maxTilt = 7, glare = true }) {
    const reducedMotion = useReducedMotion();
    const ref = useRef(null);
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const springRX = useSpring(rx, { stiffness: 260, damping: 24 });
    const springRY = useSpring(ry, { stiffness: 260, damping: 24 });
    const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

    const handleMove = (e) => {
        if (reducedMotion || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        rx.set((0.5 - py) * maxTilt * 2);
        ry.set((px - 0.5) * maxTilt * 2);
        if (glare) {
            setGlarePos({ x: px * 100, y: py * 100 });
        }
    };

    const handleLeave = () => {
        rx.set(0);
        ry.set(0);
    };

    if (reducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <div style={{ perspective: '1100px' }} className="h-full">
            <motion.div
                ref={ref}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                style={{
                    rotateX: springRX,
                    rotateY: springRY,
                    transformStyle: 'preserve-3d',
                }}
                className={`group/tilt relative h-full will-change-transform ${className}`}
            >
                {children}
                {glare && (
                    <div
                        aria-hidden="true"
                        className="tilt-glare"
                        style={{
                            background: `radial-gradient(circle 280px at ${glarePos.x}% ${glarePos.y}%, rgba(203, 162, 50, 0.28), rgba(62, 166, 129, 0.14) 40%, transparent 72%)`,
                        }}
                    />
                )}
            </motion.div>
        </div>
    );
}

/**
 * Scroll-driven 3D Hero Stage: combines continuous scroll-linked 3D rotation
 * with gentle interactive pointer tilt for hero centerpiece cards.
 */
export function Scroll3DHeroStage({ children, className = '' }) {
    const reducedMotion = useReducedMotion();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const scrollRotateX = useTransform(scrollYProgress, [0, 1], [2, -12]);
    const scrollRotateY = useTransform(scrollYProgress, [0, 1], [-5, 7]);
    const scrollY = useTransform(scrollYProgress, [0, 1], [0, -34]);
    const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

    const smoothRX = useSpring(scrollRotateX, { stiffness: 120, damping: 24 });
    const smoothRY = useSpring(scrollRotateY, { stiffness: 120, damping: 24 });
    const smoothY = useSpring(scrollY, { stiffness: 120, damping: 24 });
    const smoothScale = useSpring(scrollScale, { stiffness: 120, damping: 24 });

    if (reducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <div ref={containerRef} className={`relative scene-3d ${className}`}>
            <motion.div
                style={{
                    rotateX: smoothRX,
                    rotateY: smoothRY,
                    y: smoothY,
                    scale: smoothScale,
                    transformStyle: 'preserve-3d',
                }}
                className="relative will-change-transform"
            >
                {/* Floating ambient depth shadow plate */}
                <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-600/20 via-indigo-400/15 to-red-500/20 blur-2xl -z-10"
                    style={{ transform: 'translateZ(-42px)' }}
                />
                <Tilt3DCard maxTilt={5}>{children}</Tilt3DCard>
            </motion.div>
        </div>
    );
}

/**
 * Scroll-linked 3D parallax wrapper for imagery, banners, and editorial frames.
 */
export function Parallax3DLayer({ children, className = '', distance = 36, tilt = 5 }) {
    const reducedMotion = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
    const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [tilt, 0, -tilt]);

    if (reducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <div ref={ref} style={{ perspective: '1200px' }} className={`relative ${className}`}>
            <motion.div style={{ y, rotateX, transformStyle: 'preserve-3d' }} className="will-change-transform h-full">
                {children}
            </motion.div>
        </div>
    );
}
