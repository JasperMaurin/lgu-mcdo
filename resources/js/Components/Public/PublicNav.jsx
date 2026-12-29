import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PUBLIC_NAV_LINKS } from './navConfig';

export default function PublicNav({ activePage, isDark, onToggleTheme }) {
    const [open, setOpen] = useState(false);
    const menuButton = useRef(null);
    const ThemeIcon = isDark ? Sun : Moon;
    const MenuIcon = open ? X : Menu;

    return (
        <nav
            className="public-nav"
            aria-label="Main"
            onKeyDown={(event) => {
                if (event.key === 'Escape' && open) {
                    setOpen(false);
                    menuButton.current.focus();
                }
            }}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
        >
            <div className="site-width nav-inner">
                <a href="/" className="nav-brand" onClick={() => setOpen(false)}>
                    <img src="/android-chrome-192x192.png" alt="" width="54" height="54" />
                    <span>
                        <strong>MCDO <span>Opol</span></strong>
                        <small>Municipal Cooperative Development Office</small>
                    </span>
                </a>
                <div className="nav-actions">
                    <button
                        type="button"
                        className="nav-icon"
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        onClick={onToggleTheme}
                    >
                        <ThemeIcon size={20} />
                    </button>
                    <a className="site-button site-button-primary nav-portal" href="/login">
                        Access Portal <ArrowUpRight size={18} />
                    </a>
                    <button
                        ref={menuButton}
                        type="button"
                        className="nav-icon nav-menu-button"
                        aria-expanded={open}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-controls="site-links"
                        onClick={() => setOpen(!open)}
                    >
                        <MenuIcon size={24} />
                    </button>
                </div>
                <div id="site-links" className={open ? 'nav-links is-open' : 'nav-links'}>
                    {PUBLIC_NAV_LINKS.map(({ href, label, key }) => (
                        <a key={key} href={href} aria-current={activePage === key ? 'page' : undefined}
                            onClick={() => setOpen(false)}>
                            {label}
                        </a>
                    ))}
                    <a className="nav-mobile-portal" href="/login">Access Portal <ArrowUpRight size={17} /></a>
                </div>
            </div>
        </nav>
    );
}
