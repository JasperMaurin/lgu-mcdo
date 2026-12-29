import { useState } from 'react';
import mailynImg from '../../Images/Mailyn Quiblat.jpg';
import darlineImg from '../../Images/Darline Yasay.jpg';
import merlynImg from '../../Images/merlyn.jpg';
import jasperImg from '../../Images/Jasper Maurin.jpg';
import bagOngOpol from '../../Images/bag-ong opol.jpg';
import {
    ArrowRight, CalendarDays, ChevronRight, CircleCheck, ClipboardList, MapPin,
    MessagesSquare, UsersRound, Landmark, Plus, Minus,
} from 'lucide-react';
import {
    DocumentTextIcon, ShieldCheckIcon, BuildingOfficeIcon, BanknotesIcon,
    BuildingLibraryIcon, ClipboardDocumentCheckIcon, UsersIcon,
} from '@heroicons/react/24/outline';
import PublicLayout from '../Components/Public/PublicLayout';
import SectionHeading from '../Components/Public/SectionHeading';
import CtaBanner from '../Components/Public/CtaBanner';

const SERVICES = [
    {
        id: 'reg',
        icon: DocumentTextIcon,
        title: 'Registration & PMES',
        desc: 'We help new groups organize, prepare their bylaws and register with the Cooperative Development Authority (CDA).',
        points: [
            'Pre-Membership Education Seminars (PMES) facilitation',
            'Articles of Cooperation & Bylaws drafting assistance',
            'Official CDA endorsement & local registration support',
        ],
    },
    {
        id: 'comp',
        icon: ShieldCheckIcon,
        title: 'Compliance & Governance',
        desc: 'Get help with annual reports, governance reviews and the requirements for a Certificate of Compliance (COC).',
        points: [
            'Annual mandatory CAPR & AFS reportorial intake',
            'Governance audits, social & performance assessments',
            'Early alert advisory for regulatory deadlines',
        ],
    },
    {
        id: 'cap',
        icon: BuildingOfficeIcon,
        title: 'Capacity Building & Training',
        desc: 'Build practical skills in leadership, internal audit, bookkeeping and ethical management.',
        points: [
            'Mandatory training for cooperative officers and staff',
            'Financial management and accounting workshops',
            'Strategic business planning and enterprise growth',
        ],
    },
    {
        id: 'fin',
        icon: BanknotesIcon,
        title: 'Market Linkages & Advisory',
        desc: 'Find financing programs, government grants and local trading partners for your cooperative.',
        points: [
            'Inter-agency convergence with CDA, DTI, DA, and DOLE',
            'Livelihood grant access and savings mobilization',
            'Municipal enterprise fair participation and market promotion',
        ],
    },
];

const TEAM = [
    {
        name: 'Mailyn Quiblat',
        role: 'MCDO Designate · Office Head',
        img: mailynImg,
        desc: 'Leads municipal cooperative development programs, inter-agency partnerships with CDA, and strategic policy implementation across Opol.',
        duties: [
            'Oversees cooperative development programs & municipal mandates',
            'Implements LGU cooperative policies under Ordinance No. 2025-03A',
            'Coordinates with national agencies (CDA, DTI, DA, DOST, DOLE)',
            'Monitors regulatory compliance and evaluates cooperative performance',
        ],
    },
    {
        name: 'Darline Yasay',
        role: 'MCDO Staff',
        img: darlineImg,
        desc: 'Facilitates cooperative registrations, membership assistance, annual compliance document intake, and day-to-day office coordination.',
        duties: [
            'Handles daily office operations and client intake',
            'Assists in cooperative registrations and PMES scheduling',
            'Maintains official cooperative records and compliance archives',
            'Provides direct front-desk member and officer assistance',
        ],
    },
    {
        name: 'Merlyn Maandig',
        role: 'MCDO Staff',
        img: merlynImg,
        desc: 'Assists in cooperative monitoring, community outreach, frontline public inquiries, and administrative support services.',
        duties: [
            'Assists in cooperative field monitoring and community outreach',
            'Supports grassroots cooperative organizing across 14 barangays',
            'Handles public inquiries and seminar participant registration',
            'Provides administrative and document management support',
        ],
    },
    {
        name: 'Jasper Maurin',
        role: 'MCDO IT Staff',
        img: jasperImg,
        desc: 'Manages the MCDO digital portal infrastructure, database records, report automation, and IT technical support for cooperatives.',
        duties: [
            'Maintains digital portal infrastructure and database systems',
            'Provides technical support for cooperative administrators',
            'Automates compliance tracking and statistical report generation',
            'Ensures system reliability, backups, and data security standards',
        ],
    },
];

const HIGHLIGHTS = [
    {
        icon: BuildingLibraryIcon,
        title: 'Municipal LGU Mandate',
        desc: 'Backed by the Local Government of Opol under Municipal Ordinance No. 2025-03A and RA 7160.',
    },
    {
        icon: ClipboardDocumentCheckIcon,
        title: 'CDA Regulatory Alignment',
        desc: 'Synchronized with Cooperative Development Authority guidelines under RA 9520 and RA 11364.',
    },
    {
        icon: UsersIcon,
        title: '14 Barangays United',
        desc: 'Direct field support for agriculture, fisherfolk, transport, credit, and community cooperatives.',
    },
];

const MANDATES = [
    'Formulate measures for consideration of the Sanggunian and provide technical assistance and support to the Mayor, as the case may be, in carrying out measures to ensure the delivery of basic services and provision of facilities through the development of cooperatives, and in providing access to such services and facilities.',
    'Develop plans and strategies for cooperative programs and projects and implement them upon approval thereof by the Mayor, as the case may be.',
    'Assist in the promotion, organization, supervision, and development of cooperatives.',
    'Assist cooperatives in establishing linkages with NGAs and NGOs involved in the promotion and integration of the concept of cooperatives in the livelihood project of the people and other community services.',
    'Front liner in cooperatives organization, rehabilitation or viability enhancement particularly during and aftermath of man-made and natural calamities, to aid in their survival and if necessary, subsequent rehabilitation.',
    'Recommend to the Sanggunian, and advise the Mayor, as the case may be, on all other matters relative to cooperative development and viability enhancement which will provide the livelihood and quality of life of the people.',
    'Exercise such other powers and perform such other duties and functions as may be prescribed by law or ordinance.',
];

const SEMINAR = '/contact?subject=pre-registration-seminar';
const SHORTCUTS = [
    { label: 'Co-op Directory', detail: 'Find a cooperative', icon: UsersRound, href: '/cooperatives', tone: 'blue' },
    { label: 'Service Checklist', detail: 'Requirements and steps', icon: ClipboardList, href: '/services#service-checklist', tone: 'teal' },
    { label: 'Events & Activities', detail: 'See community events', icon: CalendarDays, href: '/achievements', tone: 'orange' },
    { label: 'Contact Us', detail: 'Talk to our team', icon: MessagesSquare, href: '/contact', tone: 'violet' },
];

function HomeHero() {
    return (
        <>
            <section className="home-hero" aria-labelledby="welcome-title">
                <div className="site-width hero-inner">
                    <div className="hero-copy">
                        <p className="hero-location">
                            <MapPin size={17} strokeWidth={2.5} aria-hidden="true" />
                            Opol, Misamis Oriental
                        </p>
                        <h1 id="welcome-title">
                            Building stronger<br />
                            cooperatives,<br />
                            <span>together.
                                <svg viewBox="0 0 340 22" fill="currentColor" aria-hidden="true" preserveAspectRatio="none">
                                    <path d="M2 17Q95 -5 235 3Q321 8 338 19C290 15 230 11 188 12Q104 12 7 22Q1 23 2 17Z" />
                                </svg>
                            </span>
                        </h1>
                        <p className="hero-intro">
                            We help cooperatives across Opol’s 14 barangays with registration, compliance, and training for members and officers.
                        </p>
                        <div className="hero-actions">
                            <a className="site-button site-button-primary" href="#services">
                                Explore Services <ArrowRight size={19} />
                            </a>
                            <a className="site-button site-button-outline" href={SEMINAR}>
                                <CalendarDays size={18} /> <span>Request PMES<span className="seminar-word"> Seminar</span></span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="hero-art" role="img" aria-label="An illustration of cooperative members with a harvest basket, ledger, and fishing net overlooking the Opol coast" />
            </section>
            <nav className="site-width home-shortcuts" aria-label="Quick links">
                {SHORTCUTS.map(({ label, detail, icon: Icon, href, tone }) => (
                    <a key={href} href={href}>
                        <span className="shortcut-icon" data-tone={tone}><Icon strokeWidth={1.9} /></span>
                        <span>
                            <strong>{label}</strong>
                            <small>{detail}</small>
                        </span>
                        <ChevronRight className="shortcut-arrow" size={18} />
                    </a>
                ))}
            </nav>
        </>
    );
}

function Programs() {
    const [active, setActive] = useState(SERVICES[0]);

    return (
        <section id="services" className="home-section scroll-mt-28">
            <div className="flex flex-wrap justify-between items-end gap-5 mb-8">
                <div>
                    <p className="section-label">What we do</p>
                    <h2 className="section-title">Programs & services</h2>
                </div>
                <a className="text-link" href="/services">View all services <ArrowRight size={17} /></a>
            </div>
            <div className="programs">
                <div className="program-options" role="group" aria-label="Choose a program">
                    {SERVICES.map((service) => (
                        <button type="button" key={service.id} onClick={() => setActive(service)}
                            aria-pressed={active.id === service.id} aria-controls="program-details">
                            <service.icon className="size-6 shrink-0" />
                            {service.title}
                            <ChevronRight className="ml-auto shrink-0" size={18} />
                        </button>
                    ))}
                </div>
                <article id="program-details" aria-live="polite" className="program-info">
                    <h3 className="font-outfit font-bold text-2xl sm:text-3xl tracking-tight">{active.title}</h3>
                    <p className="mt-3 leading-relaxed">{active.desc}</p>
                    <ul className="my-6 space-y-3 text-sm">
                        {active.points.map((point) => (
                            <li key={point} className="flex items-start gap-3">
                                <CircleCheck className="text-teal-600 dark:text-teal-300 shrink-0" size={18} />{point}
                            </li>
                        ))}
                    </ul>
                    <a href={active.id === 'reg' ? SEMINAR : '/contact'} className="text-link">
                        {active.id === 'reg' ? 'Request a PMES seminar' : 'Inquire about this program'} <ArrowRight size={17} />
                    </a>
                </article>
            </div>
            <dl className="office-stats">
                {[['14', 'Barangays served'], ['4', 'Core programs'], ['100%', 'Free consultation']].map(([value, label]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
            </dl>
        </section>
    );
}

function Team() {
    return (
        <section id="team" className="home-section scroll-mt-24">
            <SectionHeading eyebrow="Our office" title="Meet the MCDO team" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 items-start">
                {TEAM.map((member) => (
                    <article key={member.name} className="public-card staff-profile">
                        <img className="aspect-[4/5] w-full object-cover object-top"
                            src={member.img} loading="lazy" alt={member.name} />
                        <div className="p-5">
                            <h3 className="font-outfit text-xl font-semibold">{member.name}</h3>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{member.role}</p>
                            <details className="mt-4">
                                <summary className="text-link">Responsibilities <Plus size={16} /><Minus size={16} /></summary>
                                <p className="mt-4 text-sm leading-relaxed">{member.desc}</p>
                                <ul className="mt-3 list-disc pl-4 text-sm leading-relaxed space-y-2">
                                    {member.duties.map((duty) => <li key={duty}>{duty}</li>)}
                                </ul>
                            </details>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

function Charter() {
    return (
        <section id="citizens-charter" className="home-section scroll-mt-24">
            <SectionHeading eyebrow="Transparency & accountability" title="Citizen’s Charter" />
            <div className="grid md:grid-cols-3 gap-7 mb-9">
                {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                    <article key={title}>
                        <Icon className="size-8 text-blue-600 dark:text-blue-300 mb-3" />
                        <h3 className="font-outfit font-semibold text-xl mb-2">{title}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
                    </article>
                ))}
            </div>
            <details className="public-card office-mandate">
                <summary>
                    <Landmark size={24} />
                    <span className="mr-auto">Municipality of Opol · MCDO Mandate</span>
                    <Plus size={21} /><Minus size={21} />
                </summary>
                <ol className="list-decimal pl-12 pr-6 pb-7 text-sm sm:text-base leading-relaxed space-y-4">
                    {MANDATES.map((mandate) => <li className="pl-2" key={mandate}>{mandate}</li>)}
                </ol>
            </details>
            <a className="text-link mt-6" href="/services#service-checklist">Service checklist & procedures <ArrowRight size={17} /></a>
        </section>
    );
}

export default function AuthLanding() {
    return (
        <PublicLayout activePage="home">
            <main className="home">
                <HomeHero />
                <div className="site-width pb-16">
                    <Programs />
                    <Team />
                    <Charter />
                    <section className="home-section grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <p className="section-label">Municipal strategic vision</p>
                            <h2 className="font-outfit text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                                “Bag-ong Opol: A Vibrant, Inclusive, Smart, Eco-Town Where Sustainability Meets Innovation”
                            </h2>
                            <p className="my-5 text-slate-600 dark:text-slate-300 leading-relaxed">
                                Our work supports Opol’s five development pillars across social services, the economy,
                                infrastructure, the environment, and institutional governance.
                            </p>
                            <div className="flex flex-wrap gap-5">
                                <a className="text-link" href="/about#about-opol">About Opol <ArrowRight size={17} /></a>
                                <a className="text-link" href="/cooperatives">Cooperative directory <ArrowRight size={17} /></a>
                            </div>
                        </div>
                        <img loading="lazy" src={bagOngOpol} alt="Bag-ong Opol" className="w-full rounded-2xl" />
                    </section>
                    <CtaBanner title="Ready to register or manage your cooperative?"
                        description="Sign in to the portal or visit us at the Municipal Hall in Poblacion, Opol, Monday to Friday from 8 AM to 5 PM."
                        secondaryHref={SEMINAR} secondaryLabel="Request PMES Seminar" />
                </div>
            </main>
        </PublicLayout>
    );
}
