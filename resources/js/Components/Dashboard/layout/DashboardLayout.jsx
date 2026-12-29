import Sidebar from './Sidebar';
import Header from './Header';
import { ToastProvider } from '../ui/Toast';
import { DashboardSkeleton } from '../ui/LoadingSkeleton';
import { Scroll3DCanvas, ScrollProgress3D } from '../../Public/Scroll3D';
import { useMediaQuery } from '../../../hooks/useMediaQuery';

export default function DashboardLayout({
    children,
    isDark,
    onToggleTheme,
    mounted,
    sidebarCollapsed,
    onSidebarToggle,
    mobileOpen,
    onMobileOpen,
    onMobileClose,
    onLogout,
}) {
    const isDesktop = useMediaQuery('(min-width: 1024px)');

    if (!mounted) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
                <DashboardSkeleton />
            </div>
        );
    }

    return (
        <ToastProvider>
            <div className="min-h-screen relative overflow-x-clip bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
                <ScrollProgress3D showCompass={false} />
                <Scroll3DCanvas variant="dashboard" />
                <Sidebar
                    collapsed={sidebarCollapsed}
                    onToggle={onSidebarToggle}
                    mobileOpen={mobileOpen}
                    onMobileClose={onMobileClose}
                />

                <div
                    className={`relative z-10 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${isDesktop ? (sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[280px]') : ''}`}
                >
                    <Header
                        isDark={isDark}
                        onToggleTheme={onToggleTheme}
                        onMobileMenuOpen={onMobileOpen}
                        onLogout={onLogout}
                    />
                    <main className="flex-1 p-4 md:p-8" id="main-content" role="main">
                        {children}
                    </main>
                </div>
            </div>
        </ToastProvider>
    );
}
