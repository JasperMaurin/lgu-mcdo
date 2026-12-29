import { useLayoutEffect, useState } from 'react';

export function useTheme() {
    const [isDark, setIsDark] = useState(() => {
        if (typeof window === 'undefined') return false;
        const saved = localStorage.getItem('theme');
        return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    });
    const [mounted, setMounted] = useState(false);

    useLayoutEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
        setMounted(true);
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark((prev) => {
            const next = !prev;
            localStorage.setItem('theme', next ? 'dark' : 'light');
            return next;
        });
    };

    return { isDark, toggleTheme, mounted };
}
