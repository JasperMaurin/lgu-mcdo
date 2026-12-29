import { useEffect } from 'react';
import PublicNav from './PublicNav';
import PublicFooter from './PublicFooter';
import { useTheme } from '../../hooks/useTheme';
import bagongOpolBalay from '../../../Images/bagong_opol_balay/Bagong_opol_balay.jpg';

export default function PublicLayout({ activePage, children, className = '' }) {
    const { isDark, toggleTheme, mounted } = useTheme();

    // The SPA can mount the public page after the browser has looked for its fragment.
    useEffect(() => {
        if (mounted && window.location.hash) {
            document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
        }
    }, [mounted]);

    return (
        <div className={`public-page isolate flex flex-col ${className}`}>
            {activePage !== 'home' && (
                <img src={bagongOpolBalay} alt="" className="balay-background print:hidden" />
            )}
            <PublicNav activePage={activePage} isDark={isDark} onToggleTheme={toggleTheme} />
            <div className="flex-1 flex flex-col">{children}</div>
            <PublicFooter />
        </div>
    );
}
