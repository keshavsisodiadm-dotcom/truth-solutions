"use client";

import Image from "next/image";
import {
  Building2,
  CalendarClock,
  Camera,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Factory,
  GraduationCap,
  Headphones,
  HeartPulse,
  Hotel,
  Landmark,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Radio,
  Satellite,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  Siren,
  Sun,
  Upload,
  UserCheck,
  Users,
  Warehouse,
  X
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type IconItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const navItems = [
  ["Home", "home"],
  ["About Us", "about"],
  ["Services", "services"],
  ["Clients", "clients"],
  ["Industries We Serve", "industries"],
  ["Technology", "technology"],
  ["Careers", "careers"],
  ["Contact", "contact"]
];

const trustIndicators = [
  { label: "Pan India Operations", icon: MapPin },
  { label: "24/7 Monitoring", icon: Clock3 },
  { label: "Professional Security Staff", icon: UserCheck },
  { label: "Advanced Technology Integration", icon: Camera }
];

const services: IconItem[] = [
  {
    title: "Residential Society Security",
    description:
      "Gate control, visitor screening, patrolling, incident reporting, and resident-focused safety protocols.",
    icon: Building2
  },
  {
    title: "Hospital Security Services",
    description:
      "Calm, trained teams for emergency areas, patient zones, parking, entry points, and sensitive departments.",
    icon: HeartPulse
  },
  {
    title: "Corporate Office Security",
    description:
      "Front desk security, employee access checks, executive floors, surveillance coordination, and asset protection.",
    icon: ClipboardCheck
  },
  {
    title: "Industrial Security",
    description:
      "Factory perimeter control, material movement checks, shift-based patrols, and safety-compliant operations.",
    icon: Factory
  },
  {
    title: "Warehouse Security",
    description:
      "Inventory protection, loading dock monitoring, gate pass control, vehicle logs, and night surveillance.",
    icon: Warehouse
  },
  {
    title: "Event Security",
    description:
      "Crowd management, access zoning, VIP movement, emergency response planning, and event command support.",
    icon: Users
  },
  {
    title: "Mall & Retail Security",
    description:
      "Retail loss prevention, public-area patrols, CCTV response, emergency coordination, and customer-safe presence.",
    icon: ShoppingBag
  },
  {
    title: "Educational Institution Security",
    description:
      "Student-safe gate procedures, campus patrols, transport area control, and visitor identity verification.",
    icon: GraduationCap
  },
  {
    title: "VIP Protection Services",
    description:
      "Discreet close protection, route planning, venue advance checks, and trained escort teams.",
    icon: ShieldCheck
  },
  {
    title: "Access Control Management",
    description:
      "Credential checks, visitor passes, movement registers, escalation protocols, and secure entry management.",
    icon: LockKeyhole
  }
];

const technologies: IconItem[] = [
  {
    title: "Drone Surveillance",
    description:
      "Aerial monitoring for large campuses, events, construction sites, and industrial perimeters.",
    icon: Satellite
  },
  {
    title: "Walkie Talkie Systems",
    description:
      "Fast command communication for supervisors, gate teams, patrol teams, and response units.",
    icon: Radio
  },
  {
    title: "CCTV Monitoring",
    description:
      "Camera-led observation, escalation logs, and incident coordination for sensitive facilities.",
    icon: Camera
  },
  {
    title: "24/7 Control Room",
    description:
      "Continuous surveillance support, call coordination, and emergency response tracking.",
    icon: Headphones
  },
  {
    title: "Visitor Management",
    description:
      "Structured entry workflows, verification, badges, and digital movement history.",
    icon: SearchCheck
  },
  {
    title: "Emergency Response Teams",
    description:
      "Prepared teams with escalation playbooks for medical, fire, intrusion, and public safety incidents.",
    icon: Siren
  }
];

const industries = [
  "Residential Societies",
  "Hospitals",
  "Factories",
  "Warehouses",
  "Corporate Offices",
  "Schools",
  "Colleges",
  "Shopping Malls",
  "Hotels",
  "Government Institutions",
  "Construction Sites",
  "Events & Exhibitions"
];

const testimonials = [
  {
    quote:
      "Truth Solutions built a disciplined security process for our residential complex, including gate checks, night patrols, and crisp daily reporting.",
    name: "Operations Head",
    role: "Premium Housing Society, Delhi NCR"
  },
  {
    quote:
      "Their supervisors respond quickly, the guards are well briefed, and the team understands the pressure of healthcare security.",
    name: "Facility Manager",
    role: "Multi-speciality Hospital"
  },
  {
    quote:
      "We needed warehouse protection with CCTV coordination and vehicle logs. Their team brought structure from the first week.",
    name: "Regional Admin Lead",
    role: "Logistics & Warehousing Client"
  }
];

const stats = [
  { label: "Pan India Coverage", value: 28, suffix: "+ states" },
  { label: "Support Availability", value: 24, suffix: "/7" },
  { label: "Response Coordination", value: 15, suffix: " min" },
  { label: "Client Sectors Served", value: 12, suffix: "+" }
];

const clientLogos = [
  { name: "IIM Sirmaur", src: "/images/clients/iim-sirmaur.jpg" },
  { name: "DRDO", src: "/images/clients/drdo.png" },
  { name: "HDFC Bank", src: "/images/clients/hdfc-bank.jpg" },
  { name: "IDBI Bank", src: "/images/clients/idbi-bank.png" },
  { name: "All India Radio", src: "/images/clients/all-india-radio.webp" },
  { name: "Indian Meteorological Department", src: "/images/clients/imd.jpg" },
  { name: "EPFO", src: "/images/clients/epfo.png" },
  { name: "ESIC", src: "/images/clients/esic.png" },
  { name: "UPPCL", src: "/images/clients/uppcl.png" },
  { name: "Central Sheep & Wool Research Institute", src: "/images/clients/cswri.png" },
  { name: "Holy Trinity Church School", src: "/images/clients/holy-trinity.png" },
  { name: "Satyawadi Raja Harishchandra Hospital", src: "/images/clients/srhc.gif" },
  { name: "Ortho Plus Hospital", src: "/images/clients/orthoplus.png" },
  { name: "Boodmo", src: "/images/clients/boodmo.jpg" },
  { name: "IB Monotaro", src: "/images/clients/ib-monotaro.avif" },
  { name: "Life Line Hospital", src: "/images/clients/life-line-hospital.avif" },
  { name: "ICAR", src: "/images/clients/icar.webp" },
  { name: "Delhi State AIDS Control Society", src: "/images/clients/delhi-aids.jpg" },
  { name: "Army Medical Corps", src: "/images/clients/army-medical-corps.png" },
  { name: "Ministry of Health", src: "/images/clients/ministry-health.svg" }
];

const featuredClients = [
  {
    name: "DRDO",
    sector: "Defence & Research",
    src: "/images/clients/drdo.png",
    accent: "from-blue-600 to-cyan-500"
  },
  {
    name: "HDFC Bank",
    sector: "Banking Security",
    src: "/images/clients/hdfc-bank.jpg",
    accent: "from-red-600 to-blue-700"
  },
  {
    name: "IDBI Bank",
    sector: "Branch Operations",
    src: "/images/clients/idbi-bank.png",
    accent: "from-emerald-600 to-orange-500"
  },
  {
    name: "IIM Sirmaur",
    sector: "Education Campus",
    src: "/images/clients/iim-sirmaur.jpg",
    accent: "from-sky-600 to-indigo-600"
  },
  {
    name: "All India Radio",
    sector: "Public Institution",
    src: "/images/clients/all-india-radio.webp",
    accent: "from-indigo-600 to-blue-500"
  },
  {
    name: "ESIC",
    sector: "Government Healthcare",
    src: "/images/clients/esic.png",
    accent: "from-red-700 to-amber-500"
  }
];

const clientSectors = [
  { label: "Government", icon: Landmark, tone: "bg-sky-100 text-sky-900" },
  { label: "Defence", icon: ShieldCheck, tone: "bg-indigo-100 text-indigo-900" },
  { label: "Healthcare", icon: HeartPulse, tone: "bg-rose-100 text-rose-900" },
  { label: "Banking", icon: LockKeyhole, tone: "bg-emerald-100 text-emerald-900" },
  { label: "Education", icon: GraduationCap, tone: "bg-amber-100 text-amber-900" },
  { label: "Warehousing", icon: Warehouse, tone: "bg-cyan-100 text-cyan-900" }
];

const clientProofImages = [
  {
    title: "Institutional Security",
    subtitle: "Government and research facilities",
    src: "/images/clients/nbpgr.avif"
  },
  {
    title: "Healthcare Control",
    subtitle: "Hospitals and emergency-sensitive sites",
    src: "/images/clients/life-line-hospital.avif"
  },
  {
    title: "Warehouse Protection",
    subtitle: "Industrial and logistics environments",
    src: "/images/clients/ib-monotaro.avif"
  }
];

const clients = [
  "National Bureau of Plant Genetic Research",
  "Directorate of Maize Research",
  "Ch. Brahm Prakash Ayurvedic Charak Sansthan",
  "Army Hospital R&R",
  "Central Office, IARI",
  "Employee Provident Fund Office",
  "Employee State Insurance Corporation National Training Centre",
  "Ayush Ayurvedic Sansthan",
  "Life Line Hospital",
  "Sarthak Medical Hospital",
  "Orthoplus Hospital",
  "Satyawadi Raja Harishchandra Hospital",
  "Cambridge Foundation School",
  "Holy Trinity Church School",
  "Vardhman Mall",
  "CIPHET",
  "Army Brigade Headquarter",
  "Uttar Pradesh Power Corporation Ltd.",
  "Central Sheep and Wool Research Institute",
  "Income Tax Office, Guwahati",
  "Indian Meteorological Department, Kolkata",
  "Indian Meteorological Department, Sikkim",
  "13 BRD, Air Force Station Palam",
  "All India Radio",
  "Army Selection Centre",
  "Air Force Station, Bhowali",
  "Smart Parts Pvt. Ltd. Boodmo Warehouse, Bangalore",
  "Smart Parts Pvt. Ltd. Boodmo Warehouse, Jaipur",
  "Smart Parts Pvt. Ltd. Boodmo Warehouse, Mundka",
  "I.B. Monotaro Pvt. Ltd.",
  "Emtex Engineering Pvt. Ltd.",
  "Indolog Logistic Pvt. Ltd.",
  "Bizkon Innovation Pvt. Ltd. Yozak",
  "HDFC Bank, 15 Branches in Delhi NCR",
  "IDBI Bank, 25 Branches in Delhi NCR",
  "KYODO Pvt. Ltd.",
  "Pushpdeep Buildtech Pvt. Ltd.",
  "Kamakhya Villas RWA",
  "Dream Apartment RWA",
  "DGS Apartment RWA",
  "Guru Ramdas Apartment RWA",
  "Beverly Park Apartment RWA",
  "Chitrakoot Apartment RWA",
  "Dwarka Dham Apartment RWA",
  "Park Royal Apartment RWA",
  "Abhiyan Apartment RWA",
  "Sekhon Vihar RWA",
  "Shankar Vihar RWA",
  "Vikram Vihar RWA",
  "Tarapur Enclave RWA",
  "Military Hospital, Varanasi Cantt.",
  "Income Tax Office, Muzaffarnagar",
  "Kendriya Vidyalaya, Karauli",
  "Kendriya Vidyalaya, Gurgaon",
  "DOERA, S P Marg RWA",
  "D.R.D.O. Timarpur",
  "Delhi State AIDS Control Society",
  "Indian Institute of Handloom Technology",
  "Shivam Apartment CGHS",
  "Shubham Apartment CGHS",
  "Park View Apartment CGHS",
  "Antriksh Apartment CGHS",
  "Indian Institute of Management, Sirmaur"
];

const registeredAddress =
  "466E/1 Sayad Wali Gali, Azad Pur Village, Delhi - 110033";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  registeredAddress
)}`;
const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  registeredAddress
)}&output=embed`;

const heroImage =
  "/images/security-operations-hero.png";
const controlRoomImage =
  "/images/surveillance-control-room.png";

export default function CorporateSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setDarkMode(window.localStorage.getItem("truth-solutions-theme") === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    window.localStorage.setItem(
      "truth-solutions-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5fbff] text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <main>
        <Hero />
        <About />
        <Services />
        <Technology />
        <WhyChooseUs />
        <ClientPortfolio />
        <Industries />
        <Consultation />
        <Testimonials />
        <Careers />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

function Header({
  menuOpen,
  setMenuOpen,
  darkMode,
  setDarkMode
}: {
  menuOpen: boolean;
  setMenuOpen: (value: boolean) => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sky-100 bg-white/95 shadow-[0_12px_36px_rgba(10,77,157,0.1)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/92">
      <nav className="section-shell flex h-24 items-center justify-between gap-4">
        <a href="#home" className="focus-ring flex min-w-0 items-center gap-3 rounded-md">
          <Image
            src="/images/company-logo.avif"
            alt="TRUTH SOLUTIONS PRIVATE LIMITED logo"
            width={76}
            height={76}
            className="h-16 w-16 object-contain sm:h-20 sm:w-20"
            priority
          />
          <span className="hidden min-w-0 flex-col sm:flex">
            <span className="text-base font-extrabold leading-tight text-brand-900 dark:text-white">
              TRUTH SOLUTIONS
            </span>
            <span className="text-xs font-bold uppercase tracking-normal text-slate-600 dark:text-slate-300">
              Private Limited
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="focus-ring rounded-md px-3 py-2 text-sm font-bold text-slate-800 transition hover:bg-sky-50 hover:text-brand-800 dark:text-slate-100 dark:hover:bg-slate-900"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeButton darkMode={darkMode} setDarkMode={setDarkMode} />
          <a
            href="#consultation"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-brand-800 to-signal px-4 py-3 text-sm font-extrabold text-white shadow-glow transition hover:scale-[1.02]"
          >
            Request Security Consultation
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeButton darkMode={darkMode} setDarkMode={setDarkMode} />
          <button
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 xl:hidden"
          >
            <div className="section-shell grid gap-2 py-4">
              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="focus-ring rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-brand-50 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  {label}
                </a>
              ))}
              <a
                href="#consultation"
                onClick={() => setMenuOpen(false)}
                className="focus-ring mt-2 rounded-md bg-brand-800 px-4 py-3 text-center text-sm font-bold text-white"
              >
                Request Security Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ThemeButton({
  darkMode,
  setDarkMode
}: {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}) {
  return (
    <button
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      onClick={() => setDarkMode(!darkMode)}
      className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition hover:border-brand-300 hover:text-brand-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden bg-[radial-gradient(circle_at_15%_18%,#ffffff_0,#eef9ff_28%,#dff4ff_48%,#ffffff_100%)] pt-24">
      <img
        src={heroImage}
        alt="Professional security operations team"
        className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-30 lg:w-[70%] lg:opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,rgba(246,252,255,0.98)_34%,rgba(220,244,255,0.75)_62%,rgba(255,255,255,0.18)_100%)]" />
      <div className="absolute left-0 top-24 h-40 w-40 rounded-full bg-signal/10 blur-3xl" />
      <div className="absolute bottom-10 right-20 h-64 w-64 rounded-full bg-[#f3b344]/20 blur-3xl" />
      <div className="section-shell relative flex min-h-[calc(92vh-6rem)] items-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl text-slate-950"
        >
          <span className="inline-flex items-center gap-2 rounded-md border border-sky-200 bg-white/85 px-3 py-2 text-sm font-extrabold text-brand-900 shadow-sm backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-signal" />
            Pan India Security & Surveillance Services
          </span>
          <h1 className="mt-7 text-4xl font-black leading-tight text-brand-950 sm:text-5xl lg:text-7xl">
            India&apos;s Trusted Security & Surveillance Partner
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700 sm:text-xl">
            Providing highly trained security personnel, advanced surveillance
            systems, drone monitoring, and 24/7 security solutions across India.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#consultation"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-brand-800 to-signal px-6 py-4 text-sm font-extrabold text-white shadow-glow transition hover:scale-[1.02]"
            >
              Request Consultation
              <CalendarClock className="h-5 w-5" />
            </a>
            <a
              href="tel:+919555188000"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-brand-200 bg-white px-6 py-4 text-sm font-extrabold text-brand-900 shadow-sm transition hover:border-brand-500 hover:bg-sky-50"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </a>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustIndicators.map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-sky-200 bg-white/88 p-4 shadow-sm backdrop-blur"
              >
                <item.icon className="h-5 w-5 text-brand-800" />
                <p className="mt-3 text-sm font-extrabold leading-5 text-slate-800">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-normal text-brand-700 dark:text-brand-300">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </div>
  );
}

function About() {
  const pillars = [
    "Experienced security professionals",
    "Director-led operational discipline",
    "Nationwide deployment capability",
    "Customized security plans",
    "Client-centric reporting and review"
  ];

  return (
    <section id="about" className="bg-white py-24 dark:bg-slate-950">
      <div className="section-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <ScrollReveal>
          <p className="text-sm font-bold uppercase tracking-normal text-brand-700 dark:text-brand-300">
            About the Company
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            Security operations shaped around discipline, accountability, and
            client confidence.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
            TRUTH SOLUTIONS PRIVATE LIMITED provides reliable security and
            surveillance support for institutions, businesses, residential
            communities, and high-footfall facilities across India. Every
            deployment is planned around site risk, client workflows, reporting
            expectations, and rapid escalation.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div key={pillar} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-signal" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {pillar}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex items-center gap-5">
              <div className="relative h-28 w-28 flex-none overflow-hidden rounded-md border border-white bg-slate-200 shadow-glow dark:border-slate-800">
                <Image
                  src="/images/director-shivom-sisodia.jpeg"
                  alt="Shivom Sisodia, Director of TRUTH SOLUTIONS PRIVATE LIMITED"
                  fill
                  sizes="112px"
                  className="object-cover object-[50%_34%]"
                />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-normal text-brand-700 dark:text-brand-300">
                  Director
                </p>
                <h3 className="mt-1 text-2xl font-bold">Shivom Sisodia</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Leading deployment quality, service responsiveness, and
                  client-aligned security planning.
                </p>
              </div>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                Director oversight keeps the company focused on practical
                security outcomes: trained manpower, clear communication, and
                site-specific operating procedures that clients can trust.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[linear-gradient(180deg,#f7fcff_0%,#eef8ff_48%,#fffaf0_100%)] py-24 dark:bg-slate-900">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Security Services"
          title="End-to-end manpower and surveillance support for complex sites"
          description="From front-gate operations to sensitive zone protection, each service is delivered with trained personnel, supervisor checks, and reporting discipline."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.03}>
              <article className="group flex h-full flex-col rounded-md border border-sky-100 bg-white p-5 shadow-[0_14px_45px_rgba(10,77,157,0.08)] transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-premium dark:border-slate-800 dark:bg-slate-950">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-brand-50 to-emerald-50 text-brand-800 transition group-hover:bg-brand-800 group-hover:from-brand-800 group-hover:to-signal group-hover:text-white dark:bg-brand-950 dark:text-brand-200">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>
                <a
                  href="#consultation"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-800 dark:text-brand-300"
                >
                  Learn More
                  <ChevronRight className="h-4 w-4" />
                </a>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
  return (
    <section id="technology" className="bg-[radial-gradient(circle_at_80%_10%,rgba(14,165,164,0.14),transparent_24rem),#ffffff] py-24 dark:bg-slate-950">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <ScrollReveal>
          <div className="relative min-h-[420px] overflow-hidden rounded-md">
            <img
              src={controlRoomImage}
              alt="Surveillance control room with CCTV monitors"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-900/45" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-normal text-brand-100">
                Integrated Monitoring
              </p>
              <h2 className="mt-2 text-3xl font-bold">
                Technology that improves visibility and response.
              </h2>
            </div>
          </div>
        </ScrollReveal>
        <div>
          <SectionHeading
            eyebrow="Technology & Surveillance"
            title="Modern tools for stronger security command"
            description="Truth Solutions combines trained personnel with practical surveillance systems so every site has better visibility, faster communication, and stronger escalation control."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {technologies.map((tech, index) => (
              <ScrollReveal key={tech.title} delay={index * 0.04}>
                <div className="rounded-md border border-sky-100 bg-white p-5 shadow-[0_16px_42px_rgba(10,77,157,0.08)] dark:border-slate-800 dark:bg-slate-900">
                  <tech.icon className="h-7 w-7 text-brand-700 dark:text-brand-300" />
                  <h3 className="mt-4 text-lg font-bold">{tech.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {tech.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-[radial-gradient(circle_at_15%_20%,rgba(14,165,164,0.35),transparent_24rem),linear-gradient(135deg,#06172c_0%,#0a4d9d_58%,#0b7e90_100%)] py-24 text-white">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-normal text-brand-200">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Reliable security teams backed by structured supervision.
            </h2>
            <p className="mt-5 text-base leading-8 text-brand-100">
              Our service model prioritizes site assessment, trained deployment,
              clear communication, incident documentation, and quick supervisor
              action when conditions change.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-white/15 bg-white/14 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.2)] backdrop-blur"
              >
                <div className="text-4xl font-bold">
                  <Counter value={stat.value} />
                  <span className="text-brand-100">{stat.suffix}</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-brand-100">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientPortfolio() {
  const marqueeLogos = [...clientLogos, ...clientLogos];
  const reverseLogos = [...clientLogos].reverse().concat([...clientLogos].reverse());

  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_12%_12%,rgba(14,165,164,0.22),transparent_28rem),radial-gradient(circle_at_88%_8%,rgba(243,179,68,0.28),transparent_26rem),linear-gradient(135deg,#06172c_0%,#0a4d9d_48%,#0ea5a4_100%)] py-24 text-white"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-300 via-cyan-200 to-emerald-300" />
      <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
      <div className="absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="section-shell">
        <div className="relative grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/12 px-3 py-2 text-sm font-black uppercase tracking-normal text-cyan-100 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-amber-200" />
              Client Portfolio
            </p>
            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
              A trust wall built from real deployments, not decorative claims.
            </h2>
          </div>
          <div className="rounded-md border border-white/15 bg-white/12 p-6 shadow-[0_24px_90px_rgba(0,0,0,0.22)] backdrop-blur">
            <p className="text-base font-medium leading-8 text-sky-50">
              Truth Solutions has protected sensitive government offices,
              defence-linked facilities, hospitals, banks, schools, warehouses,
              malls, and high-density residential communities. The portfolio
              gives buyers instant confidence that the company can handle real
              operational pressure.
            </p>
          </div>
        </div>

        <div className="relative mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ["63+", "client/project deployments listed"],
            ["25+", "bank branches protected across Delhi NCR"],
            ["Pan India", "government, defence, healthcare, industry"]
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-md border border-white/20 bg-white p-5 text-slate-950 shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
            >
              <p className="text-4xl font-black text-brand-900">{value}</p>
              <p className="mt-2 text-sm font-bold text-slate-700">{label}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {clientSectors.map((sector) => (
            <div
              key={sector.label}
              className={`flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-black shadow-sm ${sector.tone}`}
            >
              <sector.icon className="h-4 w-4" />
              {sector.label}
            </div>
          ))}
        </div>

        <div className="relative mt-12 grid gap-5 lg:grid-cols-6">
          {featuredClients.map((client) => (
            <article
              key={client.name}
              className="group overflow-hidden rounded-md border border-white/18 bg-white text-slate-950 shadow-[0_24px_90px_rgba(0,0,0,0.26)] transition hover:-translate-y-1"
            >
              <div className={`h-2 bg-gradient-to-r ${client.accent}`} />
              <div className="flex h-32 items-center justify-center p-5">
                <img
                  src={client.src}
                  alt={`${client.name} logo`}
                  className="max-h-24 max-w-full object-contain transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-slate-100 bg-slate-50 p-4">
                <h3 className="text-sm font-black text-slate-950">
                  {client.name}
                </h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-normal text-slate-500">
                  {client.sector}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="relative mt-12 grid gap-5 lg:grid-cols-3">
          {clientProofImages.map((item) => (
            <article
              key={item.title}
              className="relative min-h-[260px] overflow-hidden rounded-md border border-white/18 shadow-[0_24px_90px_rgba(0,0,0,0.28)]"
            >
              <img
                src={item.src}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/86 via-slate-950/28 to-transparent" />
              <div className="absolute bottom-0 p-5">
                <h3 className="text-xl font-black">{item.title}</h3>
                <p className="mt-2 text-sm font-semibold text-sky-100">
                  {item.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="relative mt-12 space-y-4 rounded-md border border-white/15 bg-white/12 py-5 shadow-[0_24px_90px_rgba(0,0,0,0.24)] backdrop-blur">
          <div className="client-marquee flex w-max gap-5">
            {marqueeLogos.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex h-24 w-44 shrink-0 items-center justify-center rounded-md border border-slate-100 bg-white p-4 shadow-[0_12px_36px_rgba(0,0,0,0.18)]"
              >
                <img
                  src={client.src}
                  alt={`${client.name} logo`}
                  className="max-h-16 max-w-32 object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div className="client-marquee-reverse flex w-max gap-5">
            {reverseLogos.map((client, index) => (
              <div
                key={`reverse-${client.name}-${index}`}
                className="flex h-20 w-40 shrink-0 items-center justify-center rounded-md border border-slate-100 bg-white p-4 shadow-[0_12px_36px_rgba(0,0,0,0.16)]"
              >
                <img
                  src={client.src}
                  alt={`${client.name} logo`}
                  className="max-h-14 max-w-28 object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-10 rounded-md border border-white/16 bg-white p-5 shadow-[0_26px_90px_rgba(0,0,0,0.25)]">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-normal text-brand-700">
                Complete client/project roster
              </p>
              <h3 className="mt-2 text-2xl font-black text-slate-950">
                63 listed deployments from the official company client sheet
              </h3>
            </div>
            <a
              href="/truth-solutions-client-list.pdf"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-brand-900 to-signal px-5 py-3 text-sm font-extrabold text-white shadow-glow"
            >
              Official PDF
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-5 grid max-h-[620px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client) => (
            <div
              key={client}
              className="group flex items-start gap-3 rounded-md border border-slate-200 bg-gradient-to-br from-white to-sky-50 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-premium"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-signal" />
              <span className="text-sm font-bold leading-6 text-slate-800">
                {client}
              </span>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section id="industries" className="bg-[linear-gradient(180deg,#fffaf0_0%,#f5fbff_100%)] py-24 dark:bg-slate-900">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Security plans for facilities with real operational pressure"
          description="Our teams support public-facing, industrial, institutional, and residential environments where trust, access discipline, and fast escalation matter."
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <div
              key={industry}
              className="flex items-center gap-3 rounded-md border border-sky-100 bg-white p-4 text-sm font-bold text-slate-800 shadow-[0_12px_34px_rgba(10,77,157,0.08)] transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-premium dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-signal" />
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consultation() {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const response = await fetch("/api/consultation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      window.location.href = "/success?type=consultation";
      return;
    }

    setStatus("error");
  }

  return (
    <section id="consultation" className="bg-[radial-gradient(circle_at_12%_12%,rgba(243,179,68,0.16),transparent_28rem),radial-gradient(circle_at_88%_18%,rgba(14,165,164,0.13),transparent_28rem),#ffffff] py-24 dark:bg-slate-950">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-brand-700 dark:text-brand-300">
            Security Consultation
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            Book a site assessment or manpower consultation.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
            Share your property type, location, guard requirement, and
            surveillance needs. Our team will review the details and recommend a
            practical operating plan for your facility.
          </p>
          <div className="mt-8 rounded-md border border-brand-100 bg-brand-50 p-5 dark:border-brand-900 dark:bg-brand-950/60">
            <p className="text-sm font-bold text-brand-900 dark:text-brand-100">
              For urgent deployment support
            </p>
            <a
              href="tel:+919555188000"
              className="mt-3 inline-flex items-center gap-2 text-lg font-bold text-brand-800 dark:text-brand-200"
            >
              <Phone className="h-5 w-5" />
              +91 9555188000
            </a>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="grid gap-4 rounded-md border border-sky-100 bg-white p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2"
        >
          <input className="hidden" name="website" tabIndex={-1} autoComplete="off" />
          <Input name="fullName" label="Full Name" required />
          <Input name="companyName" label="Company Name" required />
          <Input name="contactNumber" label="Contact Number" type="tel" required />
          <Input name="email" label="Email Address" type="email" required />
          <Select
            name="propertyType"
            label="Property Type"
            options={[
              "Residential Society",
              "Hospital",
              "Corporate Office",
              "Factory",
              "Warehouse",
              "School or College",
              "Mall or Retail",
              "Event Site",
              "Other"
            ]}
          />
          <Input name="city" label="City" required />
          <label className="grid gap-2 sm:col-span-2">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Full Address
            </span>
            <textarea name="address" required rows={3} className="form-field" />
          </label>
          <label className="grid gap-2 sm:col-span-2">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Security Requirement Description
            </span>
            <textarea
              name="requirement"
              required
              rows={4}
              className="form-field"
            />
          </label>
          <Input
            name="guardsRequired"
            label="Number of Guards Required"
            type="number"
            min="1"
            required
          />
          <Select name="needCctv" label="Need CCTV Support?" options={["Yes", "No"]} />
          <Select
            name="needDrone"
            label="Need Drone Surveillance?"
            options={["No", "Yes"]}
          />
          <Input
            name="preferredDate"
            label="Preferred Meeting Date"
            type="date"
            required
          />
          <Input
            name="preferredTime"
            label="Preferred Meeting Time"
            type="time"
            required
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="focus-ring sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand-800 px-6 py-4 text-sm font-bold text-white shadow-glow transition hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70"
          >
            {status === "loading" ? "Submitting..." : "Submit Consultation Request"}
            <ChevronRight className="h-5 w-5" />
          </button>
          {status === "error" && (
            <p className="sm:col-span-2 text-sm font-semibold text-red-600 dark:text-red-300">
              Something went wrong. Please check the form and try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % testimonials.length),
      5000
    );
    return () => window.clearInterval(timer);
  }, []);

  const testimonial = testimonials[active];

  return (
    <section className="bg-slate-50 py-24 dark:bg-slate-900">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Client Confidence"
          title="Trusted by teams that need accountable security"
          description="Our clients value responsive supervision, disciplined guards, and practical security processes that make daily operations smoother."
        />
        <div className="mx-auto mt-12 max-w-4xl rounded-md border border-slate-200 bg-white p-8 shadow-premium dark:border-slate-800 dark:bg-slate-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.name + active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-xl font-semibold leading-9 text-slate-800 dark:text-slate-100">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="mt-8 flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
                <div className="flex gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.role}
                      aria-label={`Show testimonial ${index + 1}`}
                      onClick={() => setActive(index)}
                      className={`h-2.5 rounded-full transition ${
                        active === index
                          ? "w-8 bg-brand-800"
                          : "w-2.5 bg-slate-300 dark:bg-slate-700"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Careers() {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const response = await fetch("/api/careers", {
      method: "POST",
      body: new FormData(event.currentTarget)
    });

    if (response.ok) {
      window.location.href = "/success?type=career";
      return;
    }

    setStatus("error");
  }

  return (
    <section id="careers" className="bg-white py-24 dark:bg-slate-950">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-brand-700 dark:text-brand-300">
            Careers
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            Apply for security guard and field operations roles.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
            Truth Solutions welcomes disciplined candidates with professional
            conduct, alertness, and a service mindset. Experienced candidates
            can share their details and resume for review.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="grid gap-4 rounded-md border border-slate-200 bg-slate-50 p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2"
        >
          <Input name="name" label="Name" required />
          <Input name="mobile" label="Mobile Number" type="tel" required />
          <Input name="city" label="City" required />
          <Input name="experience" label="Experience" placeholder="Example: 3 years" required />
          <label className="grid gap-2 sm:col-span-2">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Resume Upload
            </span>
            <span className="flex items-center gap-3 rounded-md border border-dashed border-brand-300 bg-white p-4 dark:border-brand-800 dark:bg-slate-950">
              <Upload className="h-5 w-5 text-brand-700 dark:text-brand-300" />
              <input
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                className="w-full text-sm"
              />
            </span>
          </label>
          <button
            type="submit"
            disabled={status === "loading"}
            className="focus-ring sm:col-span-2 rounded-md bg-brand-800 px-6 py-4 text-sm font-bold text-white shadow-glow transition hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70"
          >
            {status === "loading" ? "Submitting..." : "Submit Application"}
          </button>
          {status === "error" && (
            <p className="sm:col-span-2 text-sm font-semibold text-red-600 dark:text-red-300">
              Please review the form and try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-slate-50 py-24 dark:bg-slate-900">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-brand-700 dark:text-brand-300">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            Speak with TRUTH SOLUTIONS PRIVATE LIMITED.
          </h2>
          <div className="mt-8 space-y-4">
            <ContactLine icon={UserCheck} label="Director" value="Shivom Sisodia" />
            <ContactLine icon={Phone} label="Phone" value="9555188000" href="tel:+919555188000" />
            <ContactLine
              icon={Mail}
              label="Email"
              value="truthsolutions@gmail.com"
              href="mailto:truthsolutions@gmail.com"
            />
            <ContactLine icon={MapPin} label="Registered Address" value={registeredAddress} href={mapsUrl} />
            <ContactLine icon={MapPin} label="Service Area" value="Pan India" />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+919555188000"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-brand-800 px-5 py-3 text-sm font-bold text-white"
            >
              <Phone className="h-4 w-4" />
              Click to Call
            </a>
            <a
              href="mailto:truthsolutions@gmail.com"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <Mail className="h-4 w-4" />
              Email Us
            </a>
          </div>
        </div>
        <div className="min-h-[390px] rounded-md border border-slate-200 bg-white p-5 shadow-premium dark:border-slate-800 dark:bg-slate-950">
          <iframe
            title="TRUTH SOLUTIONS PRIVATE LIMITED registered address map"
            src={mapsEmbedUrl}
            loading="lazy"
            className="h-full min-h-[350px] w-full rounded-md border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-800 dark:text-brand-300"
          >
            <MapPin className="h-4 w-4" />
            Open registered address in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-white">
      <div className="section-shell grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-md bg-white">
              <Image
                src="/images/company-logo.avif"
                alt="TRUTH SOLUTIONS PRIVATE LIMITED logo"
                fill
                sizes="48px"
                className="object-contain p-1"
              />
            </span>
            <div>
              <p className="font-bold">TRUTH SOLUTIONS</p>
              <p className="text-xs text-slate-400">Private Limited</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Enterprise-grade security and surveillance services across India.
          </p>
        </div>
        <FooterGroup title="Quick Links" items={["About Us", "Services", "Technology", "Careers"]} />
        <FooterGroup
          title="Services"
          items={["Corporate Security", "Hospital Security", "Warehouse Security", "CCTV Monitoring"]}
        />
        <div>
          <p className="font-bold">Contact Information</p>
          <p className="mt-4 text-sm text-slate-400">Phone: 9555188000</p>
          <p className="mt-2 text-sm text-slate-400">truthsolutions@gmail.com</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {registeredAddress}
          </p>
          <p className="mt-2 text-sm text-slate-400">Pan India Operations</p>
          <div className="mt-5 flex gap-2">
            {["in", "f", "x"].map((item) => (
              <span
                key={item}
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-xs font-bold uppercase"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
        Copyright {new Date().getFullYear()} TRUTH SOLUTIONS PRIVATE LIMITED.
        All rights reserved.
      </div>
    </footer>
  );
}

function FooterGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-bold">{title}</p>
      <div className="mt-4 grid gap-2">
        {items.map((item) => (
          <a key={item} href="#home" className="text-sm text-slate-400 transition hover:text-white">
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/919555188000"
        aria-label="Contact on WhatsApp"
        className="focus-ring flex h-12 w-12 items-center justify-center rounded-md bg-emerald-600 text-white shadow-premium transition hover:bg-emerald-500"
      >
        <Mail className="h-5 w-5" />
      </a>
      <a
        href="tel:+919555188000"
        aria-label="Call Truth Solutions"
        className="focus-ring flex h-12 w-12 items-center justify-center rounded-md bg-brand-800 text-white shadow-premium transition hover:bg-brand-700"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}

function ContactLine({
  icon: Icon,
  label,
  value,
  href
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <Icon className="mt-1 h-5 w-5 flex-none text-brand-700 dark:text-brand-300" />
      <div>
        <p className="text-xs font-bold uppercase tracking-normal text-slate-500">
          {label}
        </p>
        <p className="mt-1 font-bold">{value}</p>
      </div>
    </div>
  );

  return href ? <a href={href}>{content}</a> : content;
}

function Input({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
        {label}
      </span>
      <input {...props} className="form-field" />
    </label>
  );
}

function Select({
  label,
  name,
  options
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
        {label}
      </span>
      <select name={name} required className="form-field">
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function ScrollReveal({
  children,
  delay = 0
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [current, setCurrent] = useState(0);

  const steps = useMemo(() => Math.max(18, Math.min(42, value * 2)), [value]);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / steps, 1);
      setCurrent(Math.round(value * progress));
      if (progress === 1) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [inView, steps, value]);

  return <span ref={ref}>{current}</span>;
}
