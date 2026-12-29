import PublicLayout from '../Components/Public/PublicLayout';
import PageHeader from '../Components/Public/PageHeader';
import SectionHeading from '../Components/Public/SectionHeading';
import AnimatedSection from '../Components/Public/AnimatedSection';
import AchievementsShowcase from '../Components/Public/AchievementsShowcase';
import CtaBanner from '../Components/Public/CtaBanner';
import { Tilt3DCard } from '../Components/Public/Scroll3D';
import {
    CalendarDaysIcon,
    MapPinIcon,
    ShieldCheckIcon,
    SparklesIcon,
    UsersIcon,
    CheckBadgeIcon,
} from '@heroicons/react/24/outline';

const TIMELINE_HIGHLIGHTS = [
    {
        id: 'clean-up-drive',
        date: 'July 4, 2026',
        title: 'Municipal Cooperative Clean-Up Drive',
        venue: 'Taboc Gym, Opol',
        category: 'Environmental Stewardship',
        accent: 'emerald',
        badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    },
    {
        id: 'pre-registration-seminar',
        date: 'August 5, 2026',
        title: 'Pre-Registration Seminar (PRS) with CDA',
        venue: 'Citihomes, Malanang, Opol',
        category: 'Cooperative Formation',
        accent: 'indigo',
        badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    },
    {
        id: 'monitoring-evaluation',
        date: 'August 18, 2026',
        title: 'Monitoring & Evaluation of 3 Cooperatives',
        venue: 'Tuling, Patag & Poblacion',
        category: 'Governance & Compliance',
        accent: 'blue',
        badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    },
    {
        id: 'civic-parade',
        date: 'August 2026',
        title: 'Municipal Civic Parade & Solidarity Walk',
        venue: 'Poblacion to Municipal Grounds',
        category: 'Civic & Community Solidarity',
        accent: 'red',
        badgeColor: 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300 border-red-200 dark:border-red-800',
    },
    {
        id: 'oath-taking-ceremony',
        date: 'September 17, 2026',
        title: 'MCDC Meeting & Oath-Taking Ceremony',
        venue: 'Municipal Hall, Opol',
        category: 'Council Governance',
        accent: 'blue',
        badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    },
    {
        id: 'opening-salvo',
        date: 'October 4, 2026',
        title: 'Opening Salvo • Cooperative Month 2026',
        venue: 'Provincial Capitol Grounds',
        category: 'Civic & Community Solidarity',
        accent: 'blue',
        badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    },
    {
        id: 'mandatory-training-occ',
        date: 'October 8–9, 2026',
        title: '2-Day Mandatory Training for Cooperatives',
        venue: 'Opol Community College',
        category: 'Formation & Training',
        accent: 'indigo',
        badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    },
    {
        id: 'mangrove-planting',
        date: 'October 17, 2026',
        title: 'Mangrove Planting Activity',
        venue: 'Coastal Wetlands, Opol',
        category: 'Environmental Stewardship',
        accent: 'emerald',
        badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    },
    {
        id: 'cooperative-orientation-tingkulan',
        date: 'October 25, 2026',
        title: 'Cooperative Orientation-Seminar',
        venue: 'Sitio Tingkulan, Bagocboc',
        category: 'Formation & Training',
        accent: 'indigo',
        badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    },
    {
        id: 'opemco-adopt-a-school-awang',
        date: 'October 27, 2026',
        title: 'OPEMCO Adopt-A-School Activity',
        venue: 'Awang Elementary School',
        category: 'Civic & Community Outreach',
        accent: 'red',
        badgeColor: 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300 border-red-200 dark:border-red-800',
    },
    {
        id: 'coop-month-2026-culmination-benchmarking',
        date: 'October 28, 2026',
        title: 'Co-op Month Culmination & Benchmarking',
        venue: 'Gingoog City & Claveria',
        category: 'Formation & Training',
        accent: 'indigo',
        badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    },
    {
        id: 'pcdc-mo-5th-regular-meeting',
        date: 'November 20, 2026',
        title: 'PCDC-MO 5th Regular Meeting',
        venue: 'Bongloy Hall, Villanueva',
        category: 'Council Governance',
        accent: 'blue',
        badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    },
    {
        id: 'moral-values-reorientation-program',
        date: 'December 2026',
        title: 'Moral Values Reorientation Program (MVRP)',
        venue: 'MCDO Office, Opol',
        category: 'Formation & Training',
        accent: 'indigo',
        badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    },
];

export default function Achievements() {
    return (
        <PublicLayout activePage="achievements">
            <main className="px-4 sm:px-8 lg:px-12 pt-6 pb-16 lg:pb-24">
                {/* ══════════════════════════════════════════════════════════
                    PAGE HEADER
                   ══════════════════════════════════════════════════════════ */}
                <PageHeader
                    eyebrow="Official Accomplishments & Field Milestones"
                    title="Office Achievements"
                    titleLine2="Empowering Opol Through Collective Action"
                    description="Official records and photographic documentation of MCDO Opol's on-ground operations, civic parades, environmental campaigns, statutory audits, and capacity-building seminars."
                />

                {/* ══════════════════════════════════════════════════════════
                    CHRONOLOGICAL MILESTONES ROADMAP STRIP
                   ══════════════════════════════════════════════════════════ */}
                <AnimatedSection className="max-w-6xl mx-auto mb-14">
                    <div className="public-card public-card-accent p-6 sm:p-8 shadow-md" data-accent="blue">
                        <div className="flex items-center justify-between gap-4 mb-6">
                            <div>
                                <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-600 dark:text-red-400">
                                    Operational Timeline
                                </span>
                                <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white">
                                    2026 Major Accomplishments at a Glance
                                </h3>
                            </div>
                            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                <CheckBadgeIcon className="w-4 h-4 text-blue-600" />
                                <span>Verified Operations</span>
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {TIMELINE_HIGHLIGHTS.map((item, idx) => (
                                <Tilt3DCard key={idx} maxTilt={6}>
                                <a
                                    href={`#${item.id}`}
                                    className="group block h-full p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 bg-slate-50/70 dark:bg-slate-800/45 hover:bg-white dark:hover:bg-slate-800 transition-all duration-200 shadow-xs hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                                            {item.date}
                                        </span>
                                        <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                                            {item.category.split(' ')[0]}
                                        </span>
                                    </div>
                                    <h4 className="font-outfit font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                        {item.title}
                                    </h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                                        <MapPinIcon className="w-3.5 h-3.5 text-red-500 shrink-0" />
                                        <span className="truncate">{item.venue}</span>
                                    </p>
                                </a>
                                </Tilt3DCard>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>

                {/* ══════════════════════════════════════════════════════════
                    MAIN ACHIEVEMENTS SHOWCASE (INTERACTIVE)
                   ══════════════════════════════════════════════════════════ */}
                <AnimatedSection className="max-w-6xl mx-auto mb-20 sm:mb-28">
                    <SectionHeading
                        eyebrow="Field Documentation & Photographic Records"
                        title="Documented Milestones & Activities"
                        description="Browse detailed mission reports, authentic community messages, impact indicators, and high-resolution photo galleries from our field engagements."
                    />

                    <AchievementsShowcase />
                </AnimatedSection>

                {/* ══════════════════════════════════════════════════════════
                    CALL TO ACTION
                   ══════════════════════════════════════════════════════════ */}
                <CtaBanner
                    title="Partner with MCDO Opol for your cooperative's growth"
                    description="Whether you are organizing a new association, preparing for compliance audits, or seeking training assistance, our office is ready to serve you."
                    primaryHref="/contact"
                    primaryLabel="Contact Our Office"
                    secondaryHref="/services"
                    secondaryLabel="Explore Our Services"
                />
            </main>
        </PublicLayout>
    );
}
