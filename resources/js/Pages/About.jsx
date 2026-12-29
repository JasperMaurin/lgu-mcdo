import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import voxImg from '../../Images/Vox.jpg';
import jayImg from '../../Images/Jay.jpg';
import mailynImg from '../../Images/Mailyn Quiblat.jpg';
import darlineImg from '../../Images/Darline Yasay.jpg';
import merlynImg from '../../Images/merlyn.jpg';
import jasperImg from '../../Images/Jasper Maurin.jpg';
import mcdoLogo from '../../Images/mcdologs.jpg';
import coopImg from '../../Images/Coop.jpg';
import bagOngOpol from '../../Images/bag-ong opol.jpg';
import brgyAwang from '../../Images/barangay/Awang.jpg';
import brgyBagocboc from '../../Images/barangay/Bagocboc.jpg';
import brgyBarra from '../../Images/barangay/Barra.jpg';
import brgyCauyonan from '../../Images/barangay/Cauyonan.jpg';
import brgyMalanang from '../../Images/barangay/Malanang.jpg';
import brgyPatag from '../../Images/barangay/Patag.jpg';
import brgyPoblacion from '../../Images/barangay/Poblacion.jpg';
import brgyTaboc from '../../Images/barangay/Taboc.jpg';
import brgyBonbon from '../../Images/barangay/bonbon.jpg';
import brgyIgpit from '../../Images/barangay/igpit.jpg';
import brgyLuyongBonbon from '../../Images/barangay/luyong bonbon.jpg';
import brgyTingalan from '../../Images/barangay/tingalan.jpg';

// Official 5 Pillars of Bag-ong Opol Logos & Emblems
import buildGreenLogo from '../../Images/5 pilars/BuildGreen_Logo.png';
import buildGreenLogoDark from '../../Images/5 pilars/BuildGreen_Logo_Dark.png';
import buildGreenEmblem from '../../Images/5 pilars/BuildGreen_Emblem.png';

import careForAllLogo from '../../Images/5 pilars/CareForAll_Logo.png';
import careForAllLogoDark from '../../Images/5 pilars/CareForAll_Logo_Dark.png';
import careForAllEmblem from '../../Images/5 pilars/CareForAll_Emblem.png';

import growSmartLogo from '../../Images/5 pilars/GrowSmart_Logo.png';
import growSmartLogoDark from '../../Images/5 pilars/GrowSmart_Logo_Dark.png';
import growSmartEmblem from '../../Images/5 pilars/GrowSmart_Emblem.png';

import leadOpenlyLogo from '../../Images/5 pilars/LeadOpenly_Logo.png';
import leadOpenlyLogoDark from '../../Images/5 pilars/LeadOpenly_Logo_Dark.png';
import leadOpenlyEmblem from '../../Images/5 pilars/LeadOpenly_Emblem.png';

import protectNatureLogo from '../../Images/5 pilars/ProtectNature_Logo.png';
import protectNatureLogoDark from '../../Images/5 pilars/ProtectNature_Logo_Dark.png';
import protectNatureEmblem from '../../Images/5 pilars/ProtectNature_Emblem.png';
import {
    BoltIcon,
    EyeIcon,
    UsersIcon,
    BuildingOfficeIcon,
    BuildingOffice2Icon,
    BuildingLibraryIcon,
    ScaleIcon,
    MapPinIcon,
    GlobeAltIcon,
    SparklesIcon,
    DocumentCheckIcon,
    AcademicCapIcon,
    ShieldCheckIcon,
    HeartIcon,
    ArrowTrendingUpIcon,
    BriefcaseIcon,
    ClockIcon,
    CheckBadgeIcon,
    MapIcon,
    ArrowRightIcon,
    XMarkIcon,
    ArrowsPointingOutIcon,
    CheckIcon,
} from '@heroicons/react/24/outline';
import PublicLayout from '../Components/Public/PublicLayout';
import PageHeader from '../Components/Public/PageHeader';
import SectionHeading from '../Components/Public/SectionHeading';
import AnimatedSection, { AnimatedGrid, AnimatedItem } from '../Components/Public/AnimatedSection';
import CtaBanner from '../Components/Public/CtaBanner';
import { Tilt3DCard } from '../Components/Public/Scroll3D';
import { useReducedMotion } from '../hooks/useReducedMotion';

const TEAM = [
    {
        name: 'Mailyn Quiblat',
        role: 'MCDO Designate',
        img: mailynImg,
        fallback: 'Mailyn+Quiblat&background=0f6b4e',
        tag: 'Office Head',
        desc: 'Leads municipal cooperative development programs, inter-agency partnerships with CDA, and strategic policy implementation across Opol.',
    },
    {
        name: 'Darline Yasay',
        role: 'MCDO Staff',
        img: darlineImg,
        fallback: 'Darline+Yasay&background=b04d16',
        tag: 'Operations & Records',
        desc: 'Facilitates cooperative registrations, membership assistance, annual compliance document intake, and day-to-day office coordination.',
    },
    {
        name: 'Merlyn Maandig',
        role: 'MCDO Staff',
        img: merlynImg,
        fallback: 'Merlyn+Maandig&background=059669',
        tag: 'Operations & Field Support',
        desc: 'Assists in cooperative monitoring, community outreach, frontline public inquiries, and office administrative coordination.',
    },
    {
        name: 'Jasper Maurin',
        role: 'MCDO IT Staff',
        img: jasperImg,
        fallback: 'Jasper+Maurin&background=64748B',
        tag: 'Systems & Technical',
        desc: 'Manages the MCDO digital portal infrastructure, database records, report automation, and IT technical support for cooperatives.',
    },
];

const MCDO_MANDATES = [
    {
        icon: AcademicCapIcon,
        title: 'Cooperative Organization & PMES',
        desc: 'Conducting Pre-Membership Education Seminars (PMES), guiding founding members through registration requirements, and facilitating official Cooperative Development Authority (CDA) accreditation.',
        accent: 'blue',
        badge: 'Formation',
        color: 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-500/15',
    },
    {
        icon: BuildingLibraryIcon,
        title: 'Governance & Capacity Building',
        desc: 'Delivering continuous mandatory and specialized training programs covering cooperative governance, financial management, basic bookkeeping, and ethical leadership.',
        accent: 'amber',
        badge: 'Education',
        color: 'text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-500/15',
    },
    {
        icon: ShieldCheckIcon,
        title: 'Regulatory & Compliance Oversight',
        desc: 'Assisting co-ops in completing and submitting annual statutory requirements (CAPR, Audited Financial Statements, Social and Performance Audits) to sustain Certificates of Compliance (COC).',
        accent: 'red',
        badge: 'Compliance',
        color: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-500/15',
    },
    {
        icon: ArrowTrendingUpIcon,
        title: 'Market Linkages & Livelihood Convergence',
        desc: 'Connecting local cooperatives to provincial and national agencies (CDA, DTI, DA, DOST, DOLE), financing windows, trade fairs, and municipal enterprise development initiatives.',
        accent: 'indigo',
        badge: 'Empowerment',
        color: 'text-indigo-600 bg-indigo-100 dark:text-indigo-400 dark:bg-indigo-500/15',
    },
];

const OPOL_BARANGAYS = [
    {
        name: 'Poblacion',
        type: 'Town Center & Administration',
        zone: 'coastal',
        zoneLabel: 'Urban & Coastal',
        tag: 'Government Center',
        icon: '🏛️',
        accent: 'red',
        img: brgyPoblacion,
        imgGradient: 'from-red-900/80 via-red-800/50 to-transparent',
        iconBg: 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400 border-red-200 dark:border-red-900/60',
        desc: 'Administrative seat of the municipal government, primary civic institutions, and central commercial market hub.',
    },
    {
        name: 'Barra',
        type: 'Coastal & Urban Residential',
        zone: 'coastal',
        zoneLabel: 'Urban & Coastal',
        tag: 'Residential & Bay',
        icon: '🌊',
        accent: 'blue',
        img: brgyBarra,
        imgGradient: 'from-blue-900/80 via-blue-800/50 to-transparent',
        iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
        desc: 'Vibrant gateway bordering CDO with thriving subdivisions, shoreline communities, and local retail enterprises.',
    },
    {
        name: 'Igpit',
        type: 'Commercial & Industrial Corridor',
        zone: 'coastal',
        zoneLabel: 'Urban & Coastal',
        tag: 'Commerce & Industry',
        icon: '🏭',
        accent: 'amber',
        img: brgyIgpit,
        imgGradient: 'from-amber-900/80 via-amber-800/50 to-transparent',
        iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
        desc: 'Major economic artery along the national highway housing logistics hubs, warehouses, and commercial enterprises.',
    },
    {
        name: 'Bonbon',
        type: 'Coastal & Eco-Tourism Haven',
        zone: 'coastal',
        zoneLabel: 'Urban & Coastal',
        tag: 'Eco-Tourism & Coast',
        icon: '🌴',
        accent: 'blue',
        img: brgyBonbon,
        imgGradient: 'from-sky-900/80 via-sky-800/50 to-transparent',
        iconBg: 'bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400 border-sky-200 dark:border-sky-900/60',
        desc: 'Renowned beach resorts, coastal hospitality ventures, aquaculture ponds, and family eco-tourism destinations.',
    },
    {
        name: 'Luyong Bonbon',
        type: 'Fisherfolk & Marine Livelihood',
        zone: 'coastal',
        zoneLabel: 'Urban & Coastal',
        tag: 'Marine & Fisheries',
        icon: '⛵',
        accent: 'blue',
        img: brgyLuyongBonbon,
        imgGradient: 'from-blue-900/80 via-blue-800/50 to-transparent',
        iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
        desc: 'Dedicated fishing communities with active marine cooperatives, traditional boatbuilders, and seafood landing centers.',
    },
    {
        name: 'Taboc',
        type: 'Coastal Enterprise Hub',
        zone: 'coastal',
        zoneLabel: 'Urban & Coastal',
        tag: 'Coastal Commerce',
        icon: '⚓',
        accent: 'blue',
        img: brgyTaboc,
        imgGradient: 'from-blue-900/80 via-blue-800/50 to-transparent',
        iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 border-blue-200 dark:border-blue-900/60',
        desc: 'Dynamic shoreline community supporting seafood trade, artisanal crafts, and cooperative transport services.',
    },
    {
        name: 'Malanang',
        type: 'Agricultural & Inland Community',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Inland Agribusiness',
        icon: '🌾',
        accent: 'emerald',
        img: brgyMalanang,
        imgGradient: 'from-emerald-900/80 via-emerald-800/50 to-transparent',
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        desc: 'Expansive agricultural plains producing staple grains, poultry farming, and active farmer co-ops.',
    },
    {
        name: 'Patag',
        type: 'Lush Farming & Agro-Zone',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Crop Farming',
        icon: '🌱',
        accent: 'emerald',
        img: brgyPatag,
        imgGradient: 'from-emerald-900/80 via-emerald-800/50 to-transparent',
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        desc: 'High-yield farming valley renowned for commercial vegetable production, nursery gardens, and fertile agro-lands.',
    },
    {
        name: 'Nangcaon',
        type: 'Scenic Upland Agribusiness',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Upland Agriculture',
        icon: '🌄',
        accent: 'emerald',
        img: null,
        imgGradient: 'from-emerald-900/80 via-emerald-800/50 to-transparent',
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        desc: 'Picturesque upland plateau featuring high-value crops, fruit orchards, agro-tourism vistas, and cool climate.',
    },
    {
        name: 'Awang',
        type: 'Highland Forest & Agri Reserve',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Forestry Reserve',
        icon: '🌲',
        accent: 'emerald',
        img: brgyAwang,
        imgGradient: 'from-emerald-900/80 via-emerald-800/50 to-transparent',
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        desc: 'Protected forested watersheds, timber reserves, eco-farms, and community-managed agroforestry initiatives.',
    },
    {
        name: 'Bagocboc',
        type: 'Rolling Hills & Livestock Farming',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Livestock & Pasture',
        icon: '🐄',
        accent: 'amber',
        img: brgyBagocboc,
        imgGradient: 'from-amber-900/80 via-amber-800/50 to-transparent',
        iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border-amber-200 dark:border-amber-900/60',
        desc: 'Extensive pastoral hills dedicated to cattle and goat farming, dairy development, and corn cultivation.',
    },
    {
        name: 'Cauyonan',
        type: 'Highland Agribusiness Community',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Highland Valley',
        icon: '⛰️',
        accent: 'emerald',
        img: brgyCauyonan,
        imgGradient: 'from-emerald-900/80 via-emerald-800/50 to-transparent',
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        desc: 'Elevated agro-community with coffee and cacao plantations, root crop farming, and producer cooperatives.',
    },
    {
        name: 'Limonda',
        type: 'Agroforestry & Farming Heartland',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Agroforestry Heart',
        icon: '🌿',
        accent: 'emerald',
        img: null,
        imgGradient: 'from-emerald-900/80 via-emerald-800/50 to-transparent',
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        desc: 'Rich agroforestry heartland nurturing cacao, coconut, coffee, diversified crops, and rural cooperatives.',
    },
    {
        name: 'Tingalan',
        type: 'Upland Riverine & Farming Community',
        zone: 'upland',
        zoneLabel: 'Inland & Upland',
        tag: 'Riverine Farming',
        icon: '🏞️',
        accent: 'emerald',
        img: brgyTingalan,
        imgGradient: 'from-emerald-900/80 via-emerald-800/50 to-transparent',
        iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60',
        desc: 'Scenic riverine settlement alongside pristine upland streams, fruit tree groves, and organic farming initiatives.',
    },
];

const BAG_ONG_OPOL_PILLARS = [
    {
        number: '01',
        name: 'Social',
        sector: 'Social Services & Welfare',
        tagline: 'Care for All',
        accent: 'red',
        badge: 'text-red-700 bg-red-50/90 dark:text-red-300 dark:bg-red-950/70 border-red-200 dark:border-red-900/60',
        glow: 'from-red-500/15 via-red-500/5 to-transparent',
        iconBox: 'bg-gradient-to-br from-red-50 to-red-100/70 dark:from-red-950/50 dark:to-red-900/30 border-red-200/80 dark:border-red-800/40 shadow-sm shadow-red-500/10',
        logoDark: careForAllLogoDark,
        logoWhite: careForAllLogo,
        emblem: careForAllEmblem,
        checkColor: 'text-red-600 dark:text-red-400',
        highlights: [
            'KABAYA Social Services App',
            'Modernized Command Center',
            'Smart School Modernization',
            'Primary-to-Secondary Healthcare',
        ],
    },
    {
        number: '02',
        name: 'Economic',
        sector: 'Agri-Supply & Enterprise',
        tagline: 'Grow Smart',
        accent: 'amber',
        badge: 'text-amber-700 bg-amber-50/90 dark:text-amber-300 dark:bg-amber-950/70 border-amber-200 dark:border-amber-900/60',
        glow: 'from-amber-500/15 via-amber-500/5 to-transparent',
        iconBox: 'bg-gradient-to-br from-amber-50 to-amber-100/70 dark:from-amber-950/50 dark:to-amber-900/30 border-amber-200/80 dark:border-amber-800/40 shadow-sm shadow-amber-500/10',
        logoDark: growSmartLogoDark,
        logoWhite: growSmartLogo,
        emblem: growSmartEmblem,
        checkColor: 'text-amber-600 dark:text-amber-400',
        highlights: [
            'AGROW Opol Supply Chain',
            'INVEST Opol & Tourism Readiness',
            'Local Enterprise Accelerator',
            'Cooperative Enterprise Growth',
        ],
    },
    {
        number: '03',
        name: 'Infrastructure',
        sector: 'Eco-Public Works & Roads',
        tagline: 'Build Green',
        accent: 'emerald',
        badge: 'text-emerald-700 bg-emerald-50/90 dark:text-emerald-300 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-900/60',
        glow: 'from-emerald-500/15 via-emerald-500/5 to-transparent',
        iconBox: 'bg-gradient-to-br from-emerald-50 to-emerald-100/70 dark:from-emerald-950/50 dark:to-emerald-900/30 border-emerald-200/80 dark:border-emerald-800/40 shadow-sm shadow-emerald-500/10',
        logoDark: buildGreenLogoDark,
        logoWhite: buildGreenLogo,
        emblem: buildGreenEmblem,
        checkColor: 'text-emerald-600 dark:text-emerald-400',
        highlights: [
            'Climate-Responsive Public Works',
            'Smart Eco-Building Upgrades',
            'Barangay Participatory Planning',
            'Modern Inter-Barangay Roads',
        ],
    },
    {
        number: '04',
        name: 'Environment',
        sector: 'Watershed & Waste Mgmt',
        tagline: 'Protect Nature',
        accent: 'sky',
        badge: 'text-sky-700 bg-sky-50/90 dark:text-sky-300 dark:bg-sky-950/70 border-sky-200 dark:border-sky-900/60',
        glow: 'from-sky-500/15 via-sky-500/5 to-transparent',
        iconBox: 'bg-gradient-to-br from-sky-50 to-sky-100/70 dark:from-sky-950/50 dark:to-sky-900/30 border-sky-200/80 dark:border-sky-800/40 shadow-sm shadow-sky-500/10',
        logoDark: protectNatureLogoDark,
        logoWhite: protectNatureLogo,
        emblem: protectNatureEmblem,
        checkColor: 'text-sky-600 dark:text-sky-400',
        highlights: [
            'Municipal Solid Waste Program',
            'Comprehensive Land Use Plan',
            'Watershed Protection & Reforestation',
            'Wastewater Treatment Systems',
        ],
    },
    {
        number: '05',
        name: 'Institutional',
        sector: 'Open & Transparent Gov',
        tagline: 'Lead Openly',
        accent: 'purple',
        badge: 'text-purple-700 bg-purple-50/90 dark:text-purple-300 dark:bg-purple-950/70 border-purple-200 dark:border-purple-900/60',
        glow: 'from-purple-500/15 via-purple-500/5 to-transparent',
        iconBox: 'bg-gradient-to-br from-purple-50 to-purple-100/70 dark:from-purple-950/50 dark:to-purple-900/30 border-purple-200/80 dark:border-purple-800/40 shadow-sm shadow-purple-500/10',
        logoDark: leadOpenlyLogoDark,
        logoWhite: leadOpenlyLogo,
        emblem: leadOpenlyEmblem,
        checkColor: 'text-purple-600 dark:text-purple-400',
        highlights: [
            'Participatory Planning & Budgeting',
            'Open Data & Performance Framework',
            'Ethics & Integrity in Public Service',
            'Digital Local Government Portal',
        ],
    },
];

const OPOL_HIGHLIGHTS = [
    {
        icon: GlobeAltIcon,
        title: 'Gateway to Western Misamis Oriental',
        desc: 'Strategically located directly along Macajalar Bay, seamlessly connecting Cagayan de Oro City on the east with El Salvador City and airport corridors on the west.',
        accent: 'blue',
        tag: 'Prime Location',
    },
    {
        icon: MapPinIcon,
        title: '14 Progressive Barangays',
        desc: 'Spanning 175.13 km² from bustling coastal shorelines and commercial strips to fertile upland agricultural plateaus and protected agroforestry zones.',
        accent: 'red',
        tag: '100% Co-op Reach',
    },
    {
        icon: BriefcaseIcon,
        title: 'Dynamic Multi-Sector Economy',
        desc: 'Powered by thriving agribusiness, coastal aquaculture, retail commerce, eco-tourism resorts, logistics, and grassroots cooperative enterprises.',
        accent: 'amber',
        tag: 'Diverse Growth',
    },
    {
        icon: HeartIcon,
        title: 'Vibrant Spirit of Bayanihan',
        desc: 'A rich heritage of community mutual aid and collective action, fostering self-reliant cooperatives that turn grassroots solidarity into long-term wealth.',
        accent: 'indigo',
        tag: 'Community Power',
    },
];

const CORE_VALUES = [
    {
        letter: 'I',
        title: 'Integrity',
        desc: 'Uphold the highest standards of honesty, fairness, and ethical conduct in the performance of our duties. We carry out our responsibilities with transparency, impartiality, and professionalism, ensuring that every action and decision strengthens public trust and confidence in the Office.',
        color: 'bg-red-600 text-white',
        accent: 'red',
    },
    {
        letter: 'S',
        title: 'Service Excellence',
        desc: 'Committed to providing timely, responsive, and client-focused services that meet the needs of cooperatives and the community. We strive to exceed expectations through efficient service delivery, continuous improvement, and a genuine commitment to public service.',
        color: 'bg-blue-600 text-white',
        accent: 'blue',
    },
    {
        letter: 'E',
        title: 'Excellence',
        desc: 'Pursue the highest standards of quality and performance in all our programs, projects, and services. Through innovation, competence, and continuous learning, we aim to deliver meaningful results that contribute to the growth and sustainability of the cooperative sector.',
        color: 'bg-amber-600 text-white',
        accent: 'amber',
    },
    {
        letter: 'R',
        title: 'Responsibility and Accountability',
        desc: 'Accept responsibility for our actions and decisions and remain accountable for the effective use of public resources. We perform our duties with diligence, uphold good governance, and ensure that our commitments are carried out with integrity and transparency.',
        color: 'bg-emerald-600 text-white',
        accent: 'emerald',
    },
    {
        letter: 'V',
        title: 'Value for Collaboration',
        desc: 'Recognize that sustainable development is achieved through strong partnerships and shared responsibility. We foster cooperation and mutual respect among cooperatives, government agencies, private institutions, and development partners to achieve common goals and maximize opportunities for community development.',
        color: 'bg-indigo-600 text-white',
        accent: 'indigo',
    },
    {
        letter: 'E',
        title: 'Empowerment and Innovation',
        desc: 'Empower cooperatives and communities by enhancing their knowledge, skills, and capacities while embracing innovative approaches to address emerging challenges. We encourage creativity, continuous learning, and the adoption of best practices that strengthen cooperative resilience, competitiveness, and long-term sustainability.',
        color: 'bg-purple-600 text-white',
        accent: 'purple',
    },
];

export default function About() {
    const [mayorActive, setMayorActive] = useState(true);
    const [selectedBarangayZone, setSelectedBarangayZone] = useState('all');
    const [isRoadmapModalOpen, setIsRoadmapModalOpen] = useState(false);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const interval = setInterval(() => setMayorActive((p) => !p), 6000);
        return () => clearInterval(interval);
    }, []);

    const filteredBarangays = selectedBarangayZone === 'all'
        ? OPOL_BARANGAYS
        : OPOL_BARANGAYS.filter((b) => b.zone === selectedBarangayZone);

    return (
        <PublicLayout activePage="about">
            <main className="px-4 sm:px-8 lg:px-12 pt-4 pb-16 lg:pb-24">
                {/* ── Page Header ── */}
                <PageHeader
                    eyebrow="Public Service & Local Progress"
                    title="About MCDO &"
                    titleLine2="The Municipality of Opol"
                    description="Empowering local cooperatives through dedicated governance, comprehensive capacity building, and sustainable development initiatives in Misamis Oriental."
                />

                {/* ── Section Quick Navigation Pills ── */}
                <AnimatedSection className="max-w-4xl mx-auto mb-14 sm:mb-16">
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-2 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 shadow-sm backdrop-blur-sm">
                        <a
                            href="#about-mcdo"
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                        >
                            About MCDO
                        </a>
                        <a
                            href="#about-opol"
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600 dark:hover:text-red-400 transition-all duration-200"
                        >
                            About Opol
                        </a>
                        <a
                            href="#mission-vision"
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                        >
                            Mission & Vision
                        </a>
                        <a
                            href="#leadership"
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-amber-950/50 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200"
                        >
                            Leadership
                        </a>
                        <a
                            href="#team"
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
                        >
                            MCDO Team
                        </a>
                    </div>
                </AnimatedSection>

                {/* ══════════════════════════════════════════════════════════
                    SECTION 1: MUNICIPAL COOPERATIVE DEVELOPMENT OFFICE (MCDO)
                   ══════════════════════════════════════════════════════════ */}
                <section id="about-mcdo" className="scroll-mt-28 mb-20 sm:mb-28">
                    <AnimatedSection className="max-w-6xl mx-auto mb-12">
                        <SectionHeading
                            eyebrow="Institutional Mandate"
                            title="Municipal Cooperative Development Office"
                            description="The frontline agency of the Local Government of Opol mandated to foster, guide, and accelerate the growth of vibrant cooperative enterprises."
                        />

                        {/* Featured MCDO Overview Card */}
                        <Tilt3DCard maxTilt={2.5} className="mb-10">
                        <div className="public-card public-card-accent p-6 sm:p-10 corner-ornament" data-accent="blue">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                <div className="lg:col-span-8 space-y-4">
                                    <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80 px-3 py-1 rounded-full text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
                                        <BuildingOffice2Icon className="w-4 h-4" />
                                        <span>Mandated Under LGU Opol & Municipal Ordinance No. 2025-03A</span>
                                    </div>
                                    <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                                        Empowering Communities Through Self-Help and Economic Cooperation
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                                        The <strong className="text-slate-900 dark:text-white font-semibold">Municipal Cooperative Development Office (MCDO)</strong> is the Local Government Unit of Opol's lead office in promoting cooperative development as a catalyst for inclusive economic growth, social empowerment, and sustainable community development.
                                    </p>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                                        Guided by <strong className="text-slate-900 dark:text-white font-semibold">Republic Act No. 9520</strong> (Philippine Cooperative Code of 2008), <strong className="text-slate-900 dark:text-white font-semibold">Republic Act No. 11364</strong> (Cooperative Development Authority Charter of 2019), <strong className="text-slate-900 dark:text-white font-semibold">Republic Act No. 7160</strong> (Local Government Code of 1991), and <strong className="text-slate-900 dark:text-white font-semibold">Municipal Ordinance No. 2025-03A</strong>, the Office is committed to strengthening cooperatives through responsive programs in governance, regulatory compliance, financial management, enterprise development, capacity-building, and market linkage.
                                    </p>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                                        Aligned with the Municipality of Opol's vision of <strong className="text-slate-900 dark:text-white font-semibold">"Bag-ong Opol: A Vibrant, Inclusive, Smart, Eco-Town Where Sustainability Meets Innovation,"</strong> the MCDO integrates its programs and services with the municipality's strategic priorities under the pillars of <strong className="text-slate-900 dark:text-white font-semibold">Social, Economic, Infrastructure, Environment, and Institutional Development</strong>. Through this alignment, the Office positions cooperatives as key partners in promoting inclusive growth, resilient livelihoods, sustainable enterprises, environmental stewardship, and good governance.
                                    </p>
                                    <div className="pt-2 flex flex-wrap gap-3">
                                        <a
                                            href="/services"
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all duration-200"
                                        >
                                            <span>Explore Our Services</span>
                                            <ArrowRightIcon className="w-3.5 h-3.5" />
                                        </a>
                                        <a
                                            href="/cooperatives"
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 border border-slate-200 dark:border-slate-700"
                                        >
                                            <span>View Registered Co-ops</span>
                                        </a>
                                        <a
                                            href="/achievements"
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all duration-200"
                                        >
                                            <span>Office Achievements</span>
                                            <ArrowRightIcon className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </div>

                                <div className="lg:col-span-4 flex flex-col gap-4">
                                    <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/60 text-center">
                                        <div className="w-16 h-16 mx-auto mb-3 bg-white dark:bg-slate-900 rounded-2xl p-2 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                                            <img src={mcdoLogo} alt="MCDO Opol Seal" className="w-full h-full object-contain" />
                                        </div>
                                        <h4 className="font-outfit font-bold text-slate-900 dark:text-white text-base">MCDO Opol</h4>
                                        <p className="text-xs text-red-600 dark:text-red-400 font-bold uppercase tracking-wider mt-0.5">Municipal Office</p>
                                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/60 grid grid-cols-2 gap-3 text-left">
                                            <div>
                                                <span className="block text-[10px] uppercase font-bold text-slate-400">Jurisdiction</span>
                                                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">14 Barangays</span>
                                            </div>
                                            <div>
                                                <span className="block text-[10px] uppercase font-bold text-slate-400">Accreditation</span>
                                                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">CDA Partner</span>
                                            </div>
                                            <div>
                                                <span className="block text-[10px] uppercase font-bold text-slate-400">Consultation</span>
                                                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">100% Free</span>
                                            </div>
                                            <div>
                                                <span className="block text-[10px] uppercase font-bold text-slate-400">Location</span>
                                                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Municipal Hall</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </Tilt3DCard>

                        {/* Four Key Mandates Grid */}
                        <div className="mb-6">
                            <h4 className="font-outfit text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                                Key Functions & Strategic Responsibilities
                            </h4>
                        </div>
                        <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                            {MCDO_MANDATES.map(({ icon: Icon, title, desc, accent, badge, color }) => (
                                <AnimatedItem key={title}>
                                    <article className="public-card public-card-left-accent p-6 sm:p-7 h-full flex flex-col justify-between" data-accent={accent}>
                                        <div>
                                            <div className="flex items-center justify-between gap-4 mb-4">
                                                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
                                                    <Icon className="w-6 h-6" />
                                                </div>
                                                <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60">
                                                    {badge}
                                                </span>
                                            </div>
                                            <h4 className="font-outfit text-lg font-bold text-slate-900 dark:text-white mb-2">{title}</h4>
                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
                                        </div>
                                    </article>
                                </AnimatedItem>
                            ))}
                        </AnimatedGrid>
                    </AnimatedSection>
                </section>

                {/* ══════════════════════════════════════════════════════════
                    SECTION 2: ABOUT OPOL (MUNICIPALITY PROFILE)
                   ══════════════════════════════════════════════════════════ */}
                <section id="about-opol" className="scroll-mt-28 mb-20 sm:mb-28">
                    <AnimatedSection className="max-w-6xl mx-auto mb-12">
                        <SectionHeading
                            eyebrow="Our Municipality & Vision"
                            title="About the Municipality of Opol"
                            description="Discover the strategic gateway to Western Misamis Oriental — a progressive coastal municipality uniting 14 vibrant barangays through sustainable enterprise, rich heritage, and people-centered cooperativism."
                        />

                        {/* Opol Narrative & Profile Grid */}
                        <div className="public-card public-card-accent p-6 sm:p-10 mb-10" data-accent="red">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                {/* Left Narrative & Key Stats */}
                                <div className="lg:col-span-7 space-y-5">
                                    <div className="inline-flex items-center gap-2 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800/80 px-3.5 py-1.5 rounded-full text-red-700 dark:text-red-300 text-xs font-bold uppercase tracking-wider">
                                        <MapIcon className="w-4 h-4" />
                                        <span>2nd Congressional District • Northern Mindanao (Region X)</span>
                                    </div>
                                    <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                                        A Progressive Coastal Municipality with Boundless Potential
                                    </h3>
                                    <div className="space-y-3.5 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                                        <p>
                                            The <strong className="text-slate-900 dark:text-white font-semibold">Municipality of Opol</strong> is a rapidly developing peri-urban municipality situated in the Province of Misamis Oriental, Region X. Serving as the primary western gateway directly adjacent to Cagayan de Oro City on the east and El Salvador City on the west, Opol occupies a prime position along the national highway network and the Macajalar Bay coast.
                                        </p>
                                        <p>
                                            Opol spans a diverse landscape of <strong className="text-slate-900 dark:text-white font-semibold">175.13 square kilometers</strong>, ranging from scenic shorelines, bustling fishing communities, and active commercial zones to lush upland agricultural plateaus. Its strategic location, natural resources, and industrious people have made it one of the fastest-growing investment and residential corridors in Northern Mindanao.
                                        </p>
                                        <p>
                                            Historically recognized for its deep communal roots and maritime traditions, Opol is today an engine of sustainable agri-industrial growth and grassroots cooperativism, where mutual support (<em className="italic">Bayanihan</em>) drives economic progress.
                                        </p>
                                    </div>

                                    {/* 4 Quick Stat Metric Badges */}
                                    <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60">
                                            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-400">Land Area</span>
                                            <span className="font-outfit text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">175.13 km²</span>
                                            <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Diverse terrain</span>
                                        </div>
                                        <div className="p-3.5 rounded-xl bg-red-50/70 dark:bg-red-950/40 border border-red-200/80 dark:border-red-800/60">
                                            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-red-600 dark:text-red-400">Barangays</span>
                                            <span className="font-outfit text-base sm:text-lg font-extrabold text-red-700 dark:text-red-300">14 Localities</span>
                                            <span className="block text-[11px] text-red-600/80 dark:text-red-400/80 mt-0.5">100% Co-op reach</span>
                                        </div>
                                        <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60">
                                            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">District</span>
                                            <span className="font-outfit text-base sm:text-lg font-extrabold text-blue-700 dark:text-blue-300">2nd District</span>
                                            <span className="block text-[11px] text-blue-600/80 dark:text-blue-400/80 mt-0.5">Misamis Oriental</span>
                                        </div>
                                        <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60">
                                            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">Coastline</span>
                                            <span className="font-outfit text-base sm:text-lg font-extrabold text-amber-700 dark:text-amber-300">Macajalar Bay</span>
                                            <span className="block text-[11px] text-amber-600/80 dark:text-amber-400/80 mt-0.5">Marine corridor</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Vision Preview & Fast Facts Card */}
                                <div className="lg:col-span-5 flex flex-col gap-4">
                                    {/* Bag-ong Opol Vision Interactive Card */}
                                    <div className="public-card p-5 sm:p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/90 dark:to-slate-900 border border-slate-200/90 dark:border-slate-700/80 relative overflow-hidden group">
                                        <div className="flex items-center justify-between gap-3 mb-3">
                                            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/70">
                                                <SparklesIcon className="w-3.5 h-3.5" />
                                                <span>Executive Agenda</span>
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => setIsRoadmapModalOpen(true)}
                                                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                                            >
                                                <span>Expand Blueprint</span>
                                                <ArrowsPointingOutIcon className="w-3.5 h-3.5" />
                                            </button>
                                        </div>

                                        <div
                                            onClick={() => setIsRoadmapModalOpen(true)}
                                            className="cursor-pointer relative rounded-xl overflow-hidden border border-slate-200/90 dark:border-slate-700/80 shadow-sm bg-slate-900 mb-3 group/img"
                                        >
                                            <img
                                                src={bagOngOpol}
                                                alt="Bag-ong Opol Strategic Roadmap"
                                                className="w-full h-44 object-cover object-top group-hover/img:scale-105 transition-transform duration-300 opacity-95"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex items-end p-4">
                                                <div className="flex items-center justify-between w-full">
                                                    <div>
                                                        <h4 className="font-outfit font-extrabold text-white text-base">Bag-ong Opol Vision</h4>
                                                        <p className="text-[11px] text-slate-200">A Vibrant, Inclusive, Smart, Eco-Town</p>
                                                    </div>
                                                    <span className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm transition-colors">
                                                        <ArrowsPointingOutIcon className="w-4 h-4" />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                            The municipality's 5-pillar strategic roadmap under Mayor Atty. Jay Francis D. Bago, integrating social services, economic acceleration, green infrastructure, environmental protection, and open governance.
                                        </p>
                                    </div>

                                    {/* Opol Fast Facts (Theme-Adaptive) */}
                                    <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-700/70 shadow-sm relative overflow-hidden">
                                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-700/60">
                                            <h4 className="font-outfit font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                                                <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                                                Municipality Fast Facts
                                            </h4>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Official Profile</span>
                                        </div>
                                        <dl className="space-y-2.5 text-xs">
                                            <div className="flex items-center justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/40">
                                                <dt className="text-slate-500 dark:text-slate-400 font-medium">Province & Region</dt>
                                                <dd className="font-bold text-slate-800 dark:text-slate-200">Misamis Oriental (Region X)</dd>
                                            </div>
                                            <div className="flex items-center justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/40">
                                                <dt className="text-slate-500 dark:text-slate-400 font-medium">Congressional District</dt>
                                                <dd className="font-bold text-slate-800 dark:text-slate-200">2nd District</dd>
                                            </div>
                                            <div className="flex items-center justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/40">
                                                <dt className="text-slate-500 dark:text-slate-400 font-medium">Total Barangays</dt>
                                                <dd className="font-bold text-red-600 dark:text-red-400">14 (6 Coastal / 8 Upland)</dd>
                                            </div>
                                            <div className="flex items-center justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/40">
                                                <dt className="text-slate-500 dark:text-slate-400 font-medium">Total Land Area</dt>
                                                <dd className="font-bold text-slate-800 dark:text-slate-200">175.13 km² (67.62 sq mi)</dd>
                                            </div>
                                            <div className="flex items-center justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/40">
                                                <dt className="text-slate-500 dark:text-slate-400 font-medium">Waterways & Coasts</dt>
                                                <dd className="font-bold text-slate-800 dark:text-slate-200">Macajalar Bay, Iponan River Basin</dd>
                                            </div>
                                            <div className="flex items-center justify-between py-1">
                                                <dt className="text-slate-500 dark:text-slate-400 font-medium">Primary Economic Base</dt>
                                                <dd className="font-bold text-blue-600 dark:text-blue-400">Agri, Trade, Fisheries & Co-ops</dd>
                                            </div>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 5 Pillars of Bag-ong Opol Showcase */}
                        <div className="mb-12">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                                <div>
                                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 px-3 py-1 rounded-full border border-red-200 dark:border-red-900/60 mb-2">
                                        <span>Governance Blueprint</span>
                                    </div>
                                    <h4 className="font-outfit text-2xl font-extrabold text-slate-900 dark:text-white">
                                        The 5 Pillars of "Bag-ong Opol"
                                    </h4>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                                        MCDO integrates municipal cooperative development with LGU Opol's five transformative pillars to deliver holistic, people-centered progress.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsRoadmapModalOpen(true)}
                                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/90 dark:border-slate-700/80 transition-all self-start sm:self-auto"
                                >
                                    <ArrowsPointingOutIcon className="w-3.5 h-3.5" />
                                    <span>View Master Chart</span>
                                </button>
                            </div>

                            <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                                {BAG_ONG_OPOL_PILLARS.map(({ number, name, sector, tagline, accent, badge, glow, iconBox, logoDark, logoWhite, emblem, checkColor, highlights }) => (
                                    <AnimatedItem key={name}>
                                        <article className="public-card public-card-accent p-5 h-full flex flex-col justify-between group hover:shadow-xl transition-all duration-300" data-accent={accent}>
                                            <div>
                                                {/* Top Row: Pillar Number + Official Tagline Badge */}
                                                <div className="flex items-center justify-between gap-2 mb-3">
                                                    <span className="font-outfit font-black text-2xl text-slate-300 dark:text-slate-600 group-hover:text-slate-400 dark:group-hover:text-slate-500 transition-colors">
                                                        {number}
                                                    </span>
                                                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badge}`}>
                                                        {tagline}
                                                    </span>
                                                </div>

                                                {/* Official Logo Banner Showcase (Crystal Clear in Light & Dark Mode) */}
                                                <div className="mb-4 p-3 rounded-2xl bg-gradient-to-b from-slate-50/90 to-slate-100/60 dark:from-slate-800/80 dark:to-slate-900/80 border border-slate-200/80 dark:border-slate-700/60 shadow-inner flex items-center justify-center min-h-[72px] relative overflow-hidden group-hover:border-slate-300 dark:group-hover:border-slate-600 transition-all">
                                                    {/* Ambient Glow */}
                                                    <div className={`absolute inset-0 bg-gradient-to-br ${glow} opacity-60 dark:opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

                                                    {/* Light Mode Logo */}
                                                    <img
                                                        src={logoDark}
                                                        alt={`${tagline} Official Logo`}
                                                        className="relative z-10 h-10 w-auto max-w-[90%] object-contain dark:hidden drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                                                        loading="lazy"
                                                    />
                                                    {/* Dark Mode Logo */}
                                                    <img
                                                        src={logoWhite}
                                                        alt={`${tagline} Official Logo`}
                                                        className="relative z-10 h-10 w-auto max-w-[90%] object-contain hidden dark:block drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                                                        loading="lazy"
                                                    />
                                                </div>

                                                {/* Pillar Title & Official Emblem */}
                                                <div className="flex items-center gap-2.5 mb-2">
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center p-1 shrink-0 border ${iconBox} transition-transform duration-300 group-hover:scale-110`}>
                                                        <img src={emblem} alt="" className="w-full h-full object-contain" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <h5 className="font-outfit font-extrabold text-base text-slate-900 dark:text-white leading-tight truncate">
                                                            {name}
                                                        </h5>
                                                        <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                                                            {sector}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Highlights Bullet List */}
                                                <ul className="space-y-1.5 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                                                    {highlights.map((item) => (
                                                        <li key={item} className="text-[11px] text-slate-600 dark:text-slate-300 flex items-start gap-1.5 leading-snug">
                                                            <CheckIcon className={`w-3.5 h-3.5 ${checkColor} shrink-0 mt-0.5`} />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </article>
                                    </AnimatedItem>
                                ))}
                            </AnimatedGrid>
                        </div>

                        {/* Opol Key Pillars & Highlights */}
                        <div className="mb-12">
                            <div className="mb-6">
                                <h4 className="font-outfit text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                                    Strategic Geographic & Economic Highlights
                                </h4>
                            </div>
                            <AnimatedGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                                {OPOL_HIGHLIGHTS.map(({ icon: Icon, title, desc, accent, tag }) => (
                                    <AnimatedItem key={title}>
                                        <article className="public-card public-card-accent p-5 sm:p-6 h-full flex flex-col justify-between" data-accent={accent}>
                                            <div>
                                                <div className="flex items-center justify-between gap-3 mb-4">
                                                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center border border-slate-200/80 dark:border-slate-700/60">
                                                        <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                                    </div>
                                                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60">
                                                        {tag}
                                                    </span>
                                                </div>
                                                <h4 className="font-outfit text-base font-bold text-slate-900 dark:text-white mb-2">{title}</h4>
                                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
                                            </div>
                                        </article>
                                    </AnimatedItem>
                                ))}
                            </AnimatedGrid>
                        </div>

                        {/* 14 Barangays of Opol Showcase with Filter Tabs */}
                        <div id="barangays" className="scroll-mt-28 pt-2">
                            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h4 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                                        The 14 Barangays of Opol
                                    </h4>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        MCDO provides direct technical assistance, cooperative formation, and monitoring across all 14 communities.
                                    </p>
                                </div>

                                {/* Filter Zone Tabs */}
                                <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/90 rounded-xl border border-slate-200/80 dark:border-slate-700/70 self-start sm:self-center">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedBarangayZone('all')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${selectedBarangayZone === 'all'
                                            ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                    >
                                        All (14)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedBarangayZone('coastal')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${selectedBarangayZone === 'coastal'
                                            ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                    >
                                        Coastal & Urban (6)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedBarangayZone('upland')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${selectedBarangayZone === 'upland'
                                            ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                    >
                                        Upland & Agro (8)
                                    </button>
                                </div>
                            </div>

                            <AnimatedGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {filteredBarangays.map(({ name, type, icon, tag, iconBg, desc, accent, img, imgGradient }) => (
                                    <AnimatedItem key={name}>
                                        <article className="public-card h-full flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
                                            {/* Card Image Banner */}
                                            <div className="relative h-36 overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                                                {img ? (
                                                    <img
                                                        src={img}
                                                        alt={`Barangay ${name}`}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800">
                                                        <span className="text-5xl opacity-40">{icon}</span>
                                                    </div>
                                                )}
                                                {/* Gradient overlay */}
                                                <div className={`absolute inset-0 bg-gradient-to-t ${imgGradient}`} />
                                                {/* Tag badge over image */}
                                                <span className="absolute top-2.5 right-2.5 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-white/60 dark:border-slate-700/60 backdrop-blur-sm shadow-sm">
                                                    {tag}
                                                </span>
                                                {/* Icon badge over image bottom-left */}
                                                <div className={`absolute bottom-2.5 left-2.5 w-9 h-9 rounded-xl flex items-center justify-center text-lg border-2 border-white/80 shadow-md ${iconBg} backdrop-blur-sm`}>
                                                    {icon}
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="p-4 flex flex-col flex-1">
                                                <h5 className="font-outfit font-extrabold text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                    {name}
                                                </h5>
                                                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5 mb-2">
                                                    {type}
                                                </p>
                                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                                    {desc}
                                                </p>
                                            </div>
                                        </article>
                                    </AnimatedItem>
                                ))}
                            </AnimatedGrid>
                        </div>
                    </AnimatedSection>
                </section>

                {/* ── Roadmap Lightbox Modal ── */}
                <AnimatePresence>
                    {isRoadmapModalOpen && (
                        <div
                            role="dialog"
                            aria-modal="true"
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
                            onClick={() => setIsRoadmapModalOpen(false)}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
                            >
                                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80">
                                    <div>
                                        <h3 className="font-outfit font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
                                            Bag-ong Opol: Strategic Governance Blueprint
                                        </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Office of the Municipal Mayor • Executive Strategic Framework
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setIsRoadmapModalOpen(false)}
                                        className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                        aria-label="Close modal"
                                    >
                                        <XMarkIcon className="w-5 h-5" />
                                    </button>
                                </div>
                                <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-140px)] flex flex-col items-center">
                                    <img
                                        src={bagOngOpol}
                                        alt="Bag-ong Opol Master Blueprint"
                                        className="w-full max-w-2xl h-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"
                                    />
                                    <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-center max-w-2xl">
                                        <p className="text-xs text-slate-600 dark:text-slate-300 italic">
                                            "A Vibrant, Inclusive, Smart, Eco-Town Where Sustainability Meets Innovation — Technology that cares, governance that empowers."
                                        </p>
                                    </div>

                                    {/* 5 Pillars Official Brand Showcase */}
                                    <div className="mt-6 w-full max-w-2xl">
                                        <h4 className="font-outfit font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 text-center">
                                            Official Pillar Brand Identifiers
                                        </h4>
                                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                                            {BAG_ONG_OPOL_PILLARS.map(({ name, tagline, emblem, iconBox }) => (
                                                <div
                                                    key={name}
                                                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex flex-col items-center text-center group hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                                                >
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center p-1 mb-1.5 border ${iconBox} transition-transform group-hover:scale-110`}>
                                                        <img src={emblem} alt={tagline} className="w-full h-full object-contain" />
                                                    </div>
                                                    <span className="font-outfit font-extrabold text-xs text-slate-800 dark:text-white leading-tight">
                                                        {name}
                                                    </span>
                                                    <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                                                        {tagline}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 flex justify-end bg-slate-50/50 dark:bg-slate-900/50">
                                    <button
                                        type="button"
                                        onClick={() => setIsRoadmapModalOpen(false)}
                                        className="px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                {/* ══════════════════════════════════════════════════════════
                    SECTION 3: MISSION, VISION & CORE VALUES
                   ══════════════════════════════════════════════════════════ */}
                <section id="mission-vision" className="scroll-mt-24 mb-20 sm:mb-28">
                    <AnimatedSection className="max-w-6xl mx-auto">
                        <SectionHeading
                            eyebrow="Our Guiding Compass"
                            title="Mission, Vision & Core Values"
                            description="The principles and aspirations that steer our programs, public service commitments, and cooperative development roadmaps."
                        />

                        {/* Mission & Vision Cards */}
                        <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-12">
                            <AnimatedItem>
                                <article className="public-card public-card-accent p-7 sm:p-10 h-full flex flex-col justify-between" data-accent="red">
                                    <div>
                                        <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center mb-6 shadow-sm">
                                            <BoltIcon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="font-outfit text-2xl font-bold text-slate-900 dark:text-white mb-4">Mission</h3>
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                                            To promote and facilitate the establishment, growth, and Sustainability of cooperatives in Opol, guided by principles of inclusivity, transparency, and community empowerment.
                                        </p>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">Action & Empowerment</span>
                                    </div>
                                </article>
                            </AnimatedItem>

                            <AnimatedItem>
                                <article className="public-card public-card-accent p-7 sm:p-10 h-full flex flex-col justify-between" data-accent="blue">
                                    <div>
                                        <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center mb-6 shadow-sm">
                                            <EyeIcon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="font-outfit text-2xl font-bold text-slate-900 dark:text-white mb-4">Vision</h3>
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                                            A cooperative sector that contributes to the economic development and social justice within the municipality.
                                        </p>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Progress & Sustainability</span>
                                    </div>
                                </article>
                            </AnimatedItem>
                        </AnimatedGrid>

                        {/* Core Values: I-SERVE */}
                        <div className="mb-8">
                            <div className="inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 px-3 py-1 rounded-full text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
                                <span>Guiding Principles & Standards</span>
                            </div>
                            <h4 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                                Core Values: The I-SERVE Framework
                            </h4>
                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
                                The Municipal Cooperative Development Office upholds the core values of <strong className="text-slate-900 dark:text-white font-semibold">I-SERVE</strong>, which embody the principles and standards that guide the Office in delivering responsive, ethical, and people-centered public service. These values reflect the Office's commitment to promoting cooperative excellence, fostering sustainable development, and building lasting partnerships with cooperatives and stakeholders.
                            </p>
                        </div>

                        <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-8">
                            {CORE_VALUES.map(({ letter, title, desc, color, accent }) => (
                                <AnimatedItem key={title}>
                                    <article className="public-card public-card-accent p-6 sm:p-7 h-full flex flex-col justify-between" data-accent={accent}>
                                        <div>
                                            <div className="flex items-center justify-between gap-3 mb-4">
                                                <div className={`w-12 h-12 rounded-2xl ${color} font-outfit font-extrabold text-xl flex items-center justify-center shadow-sm`}>
                                                    {letter}
                                                </div>
                                                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60">
                                                    I-SERVE Value
                                                </span>
                                            </div>
                                            <h5 className="font-outfit font-bold text-slate-900 dark:text-white text-lg mb-2">{title}</h5>
                                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
                                        </div>
                                    </article>
                                </AnimatedItem>
                            ))}
                        </AnimatedGrid>

                        {/* I-SERVE Summary Commitment Banner */}
                        <div className="public-card p-6 sm:p-8 bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-2xl">
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                                "Through <strong className="text-slate-900 dark:text-white font-semibold not-italic">I-SERVE</strong>, the Municipal Cooperative Development Office reaffirms its commitment to delivering quality public service, strengthening the cooperative movement, and fostering an environment where cooperatives can thrive as partners in building an inclusive, resilient, and progressive municipality. Guided by these core values, the Office remains dedicated to empowering people, promoting good governance, and creating lasting opportunities for sustainable local economic development."
                            </p>
                        </div>
                    </AnimatedSection>
                </section>

                {/* ══════════════════════════════════════════════════════════
                    SECTION 4: EXECUTIVE LEADERSHIP
                   ══════════════════════════════════════════════════════════ */}
                <section id="leadership" className="scroll-mt-24 mb-20 sm:mb-28">
                    <AnimatedSection className="max-w-6xl mx-auto">
                        <SectionHeading
                            eyebrow="Executive Direction"
                            title="Municipal Leadership"
                            description="Championing good governance, community empowerment, and cooperative growth for the Municipality of Opol."
                        />

                        {/* Premium Leadership Card — Split Layout */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-950 border border-slate-800/80">

                            {/* Ambient glow behind card */}
                            <div className={`absolute -inset-1 rounded-3xl blur-2xl opacity-20 transition-colors duration-700 pointer-events-none ${mayorActive ? 'bg-red-500' : 'bg-blue-500'}`} />

                            <div className="relative grid grid-cols-1 lg:grid-cols-2 min-h-[480px] sm:min-h-[540px]">

                                {/* ═══ LEFT: Text Content Panel ═══ */}
                                <div className="relative z-10 flex flex-col justify-between p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">

                                    {/* Decorative corner accent */}
                                    <div className={`absolute top-0 left-0 w-1.5 h-full ${mayorActive ? 'bg-gradient-to-b from-red-500 via-red-400/60 to-transparent' : 'bg-gradient-to-b from-blue-500 via-blue-400/60 to-transparent'}`} />

                                    {/* Decorative geometric shapes */}
                                    <div className="absolute top-12 right-8 w-48 h-48 rounded-full border border-white/[0.03] pointer-events-none" />
                                    <div className="absolute -bottom-16 -right-16 w-72 h-72 rounded-full border border-white/[0.02] pointer-events-none" />

                                    {/* Tab Switcher */}
                                    <div className="flex items-center gap-1 p-1 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/[0.08] w-fit mb-8 shadow-lg relative z-10">
                                        <button
                                            type="button"
                                            onClick={() => setMayorActive(true)}
                                            className={`relative px-4 py-2 rounded-xl text-[11px] font-extrabold uppercase tracking-widest transition-all duration-300 ${mayorActive
                                                ? 'text-white shadow-lg'
                                                : 'text-white/50 hover:text-white/80'
                                                }`}
                                        >
                                            {mayorActive && (
                                                <motion.span
                                                    layoutId="tab-pill"
                                                    className="absolute inset-0 rounded-xl bg-red-600/80 backdrop-blur-sm"
                                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                                />
                                            )}
                                            <span className="relative flex items-center gap-1.5">
                                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                                Mayor Bago
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setMayorActive(false)}
                                            className={`relative px-4 py-2 rounded-xl text-[11px] font-extrabold uppercase tracking-widest transition-all duration-300 ${!mayorActive
                                                ? 'text-white shadow-lg'
                                                : 'text-white/50 hover:text-white/80'
                                                }`}
                                        >
                                            {!mayorActive && (
                                                <motion.span
                                                    layoutId="tab-pill"
                                                    className="absolute inset-0 rounded-xl bg-blue-600/80 backdrop-blur-sm"
                                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                                />
                                            )}
                                            <span className="relative flex items-center gap-1.5">
                                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                                Vice Mayor Daroy
                                            </span>
                                        </button>
                                    </div>

                                    {/* Leader Info — animated cross-fade */}
                                    <AnimatePresence mode="wait">
                                        {mayorActive ? (
                                            <motion.div
                                                key="mayor-info"
                                                initial={{ opacity: 0, y: 16 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -12 }}
                                                transition={{ duration: 0.4, ease: 'easeOut' }}
                                                className="flex-1 flex flex-col justify-center relative z-10"
                                            >
                                                {/* Role badge */}
                                                <div className="inline-flex items-center gap-2 mb-4 w-fit">
                                                    <span className="w-8 h-px bg-red-400" />
                                                    <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-red-300">
                                                        Municipal Mayor
                                                    </span>
                                                </div>

                                                {/* Name */}
                                                <h3 className="font-outfit font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-4 drop-shadow-lg">
                                                    Hon. Atty.<br />
                                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-300">
                                                        Jayfrancis D. Bago
                                                    </span>
                                                </h3>

                                                {/* Description */}
                                                <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm mb-6">
                                                    Advocating for participatory local governance and robust cooperative empowerment to build a resilient, forward-looking Opol.
                                                </p>

                                                {/* Stat pills */}
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="px-3 py-1.5 rounded-xl bg-white/[0.07] backdrop-blur-sm border border-white/[0.1] text-[11px] font-bold text-white/80">
                                                        🏛 Municipality of Opol
                                                    </span>
                                                    <span className="px-3 py-1.5 rounded-xl bg-red-500/20 backdrop-blur-sm border border-red-400/30 text-[11px] font-bold text-red-200">
                                                        Bag-ong Opol Vision
                                                    </span>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="vm-info"
                                                initial={{ opacity: 0, y: 16 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -12 }}
                                                transition={{ duration: 0.4, ease: 'easeOut' }}
                                                className="flex-1 flex flex-col justify-center relative z-10"
                                            >
                                                {/* Role badge */}
                                                <div className="inline-flex items-center gap-2 mb-4 w-fit">
                                                    <span className="w-8 h-px bg-blue-400" />
                                                    <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-blue-300">
                                                        Municipal Vice Mayor
                                                    </span>
                                                </div>

                                                {/* Name */}
                                                <h3 className="font-outfit font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-4 drop-shadow-lg">
                                                    Hon.<br />
                                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-300">
                                                        Danilo E. Daroy, Jr.
                                                    </span>
                                                </h3>

                                                {/* Description */}
                                                <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm mb-6">
                                                    Spearheading legislative measures in the Sangguniang Bayan that support cooperative incentives, social enterprise, and livelihood development.
                                                </p>

                                                {/* Stat pills */}
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="px-3 py-1.5 rounded-xl bg-white/[0.07] backdrop-blur-sm border border-white/[0.1] text-[11px] font-bold text-white/80">
                                                        🏛 Municipality of Opol
                                                    </span>
                                                    <span className="px-3 py-1.5 rounded-xl bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 text-[11px] font-bold text-blue-200">
                                                        Sangguniang Bayan
                                                    </span>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Bottom decorative divider */}
                                    <div className="mt-8 flex items-center gap-3 relative z-10">
                                        <div className={`h-px flex-1 ${mayorActive ? 'bg-gradient-to-r from-red-500/60 to-transparent' : 'bg-gradient-to-r from-blue-500/60 to-transparent'}`} />
                                        <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold">LGU Opol</span>
                                    </div>
                                </div>

                                {/* ═══ RIGHT: Portrait Photo Panel ═══ */}
                                <div className="relative overflow-hidden bg-slate-900 min-h-[320px] sm:min-h-[400px] lg:min-h-0">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={mayorActive ? 'mayor-portrait' : 'vm-portrait'}
                                            initial={{ opacity: 0, scale: 1.06 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 1.06 }}
                                            transition={{ duration: 0.7, ease: 'easeInOut' }}
                                            className="absolute inset-0"
                                        >
                                            <img
                                                src={mayorActive ? jayImg : voxImg}
                                                alt={mayorActive ? 'Mayor Jay Francis D. Bago' : 'Vice Mayor Danilo E. Daroy Jr.'}
                                                className="w-full h-full object-cover"
                                                style={{ objectPosition: 'center 20%' }}
                                                onError={(e) => {
                                                    e.target.src = mayorActive
                                                        ? 'https://ui-avatars.com/api/?name=Jay+Bago&background=1d4ed8&color=fff&size=512'
                                                        : 'https://ui-avatars.com/api/?name=Danilo+Daroy&background=dc2626&color=fff&size=512';
                                                }}
                                            />
                                            {/* Gentle left edge blend — only narrow strip */}
                                            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-950/60 to-transparent" />
                                            {/* Very subtle bottom vignette */}
                                            <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-950/40 to-transparent" />
                                        </motion.div>
                                    </AnimatePresence>

                                    {/* Decorative accent ring */}
                                    <div className={`absolute -bottom-24 -right-24 w-72 h-72 rounded-full border-2 pointer-events-none transition-colors duration-700 ${mayorActive ? 'border-red-500/10' : 'border-blue-500/10'}`} />
                                    <div className={`absolute -top-16 -right-16 w-56 h-56 rounded-full border pointer-events-none transition-colors duration-700 ${mayorActive ? 'border-red-400/5' : 'border-blue-400/5'}`} />

                                    {/* Name overlay on mobile (when portrait is below) */}
                                    <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent lg:hidden">
                                        <span className={`text-[10px] font-extrabold uppercase tracking-widest ${mayorActive ? 'text-red-300' : 'text-blue-300'}`}>
                                            {mayorActive ? 'Municipal Mayor' : 'Municipal Vice Mayor'}
                                        </span>
                                        <h4 className="font-outfit font-black text-2xl text-white mt-1">
                                            {mayorActive ? 'Hon. Atty. Jay Francis D. Bago' : 'Hon. Danilo E. Daroy, Jr.'}
                                        </h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </section>


                {/* ══════════════════════════════════════════════════════════
                    SECTION 5: MCDO DEDICATED TEAM
                   ══════════════════════════════════════════════════════════ */}
                <section id="team" className="scroll-mt-24 mb-20 sm:mb-28">
                    <AnimatedSection className="max-w-6xl mx-auto">
                        <SectionHeading
                            eyebrow="Our Frontline Personnel"
                            title="MCDO Staff & Technical Team"
                            description="Meet the dedicated team working daily to assist, train, and support cooperative organizations across Opol."
                        />

                        <AnimatedGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                            {TEAM.map(({ name, role, img, fallback, tag, desc }) => (
                                <AnimatedItem key={name}>
                                    <article className="public-card p-6 text-center h-full group flex flex-col justify-between">
                                        <div>
                                            <div className="w-28 h-36 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-700 mb-4 overflow-hidden public-photo-frame border border-slate-200/80 dark:border-slate-700/60 ring-2 ring-transparent group-hover:ring-red-500/20 dark:group-hover:ring-red-400/20 transition-all duration-300 shadow-sm">
                                                <img
                                                    src={img}
                                                    alt={name}
                                                    className="w-full h-full object-cover object-top"
                                                    onError={(e) => {
                                                        e.target.src = `https://ui-avatars.com/api/?name=${fallback}&color=fff&size=300`;
                                                    }}
                                                />
                                            </div>
                                            <h3 className="font-outfit font-bold text-lg text-slate-900 dark:text-white">{name}</h3>
                                            <p className="text-[11px] uppercase tracking-wider font-bold text-red-600 dark:text-red-400 mt-1 bg-red-50 dark:bg-red-500/15 inline-block px-3 py-0.5 rounded-full">
                                                {role}
                                            </p>
                                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3 px-2">
                                                {desc}
                                            </p>
                                        </div>
                                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{tag}</span>
                                        </div>
                                    </article>
                                </AnimatedItem>
                            ))}
                        </AnimatedGrid>
                    </AnimatedSection>
                </section>

                {/* ══════════════════════════════════════════════════════════
                    SECTION 6: CALL TO ACTION & VISIT US
                   ══════════════════════════════════════════════════════════ */}
                <CtaBanner
                    title="Ready to organize or grow your cooperative in Opol?"
                    description="Visit the Municipal Cooperative Development Office at the Municipal Hall, Poblacion, Opol or submit an inquiry through our digital portal."
                    primaryHref="/contact"
                    primaryLabel="Contact MCDO Office"
                    secondaryHref="/services"
                    secondaryLabel="View Programs & Services"
                />
            </main>
        </PublicLayout>
    );
}

