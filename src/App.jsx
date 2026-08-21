import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Terminal,
  Database,
  BrainCircuit,
  LineChart,
  Wrench,
  GraduationCap,
  Briefcase,
  Award,
  MapPin,
  Phone,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  FONTS — Space Grotesk (display) / Inter (body) / JetBrains Mono    */
/* ------------------------------------------------------------------ */

const FONTS = {
  display: "'Space Grotesk', 'Inter', sans-serif",
  body: "'Inter', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
};

function FontLoader() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
      html { scroll-behavior: smooth; }
      ::selection { background: rgba(56,189,248,0.28); }
      @keyframes blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
      .caret { animation: blink 1s step-end infinite; }
      @keyframes rise {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .rise { animation: rise 0.7s cubic-bezier(0.16,1,0.3,1) both; }
      @media (prefers-reduced-motion: reduce) {
        .caret, .rise { animation: none !important; }
      }
    `}</style>
  );
}

/* ------------------------------------------------------------------ */
/*  DATA — extracted from resume                                       */
/* ------------------------------------------------------------------ */

const PROFILE = {
  name: "Digvijay Singh Chauhan",
  role: "Data Scientist · Machine Learning Engineer · Generative AI",
  location: "Aligarh, Uttar Pradesh, India",
  phone: "+91 6396121602",
  email: "digvijaychauhan219@gmail.com",
  github: "https://github.com/digvijay-data",
  linkedin: "https://linkedin.com/in/digvijaychauhan219",
  pitch:
    "Recent B.Tech graduate who builds end-to-end ML and GenAI systems — from agentic pipelines to production-ready RAG assistants. Focused on turning messy data into deployed, decision-ready tools.",
};

const NAV = ["About", "Projects", "Experience", "Skills", "Contact"];

const PROJECTS = [
  {
    title: "AIVOA",
    subtitle: "AI-Powered Complaint Management System",
    stack: ["React", "FastAPI", "LangGraph", "Groq", "PostgreSQL"],
    problem:
      "Manual complaint triage is slow and inconsistent — no structured extraction, no risk scoring, no automated routing.",
    method:
      "Built an end-to-end agentic pipeline (React → FastAPI → LangGraph → Groq → PostgreSQL) running a 3-stage workflow: complaint extraction, risk assessment, and structured JSON generation.",
    metrics: [
      { label: "Form population", value: "100%" },
      { label: "Fields extracted", value: "10+" },
      { label: "API endpoints", value: "4" },
    ],
    github: "https://github.com/digvijay-data/aivoa-complaint-system",
    demo: null,
    accent: "indigo",
  },
  {
    title: "Churn Predictor",
    subtitle: "End-to-End ML Web Application",
    stack: ["Scikit-learn", "Flask", "Pandas", "ColumnTransformer"],
    problem:
      "Telecom providers need to flag at-risk customers early, using messy, mixed categorical/numeric account data.",
    method:
      "Built a full pipeline on 7,043 customer records (19 features) using Scikit-learn Pipelines, One-Hot Encoding, and StandardScaler; benchmarked 7 classifiers and tuned Logistic Regression.",
    metrics: [
      { label: "Accuracy", value: "82.11%" },
      { label: "Records", value: "7,043" },
      { label: "Models tested", value: "7" },
    ],
    github: "https://github.com/digvijay-data/customer-churn-prediction",
    demo: null,
    accent: "cyan",
  },
  {
    title: "Churn AI Assistant",
    subtitle: "Retrieval-Augmented Generation + LLM",
    stack: ["LangChain", "FAISS", "Llama 3.3", "Groq API", "Flask"],
    problem:
      "Stakeholders need to ask natural-language questions about churn drivers without digging through dashboards or notebooks.",
    method:
      "Implemented a full RAG workflow — document chunking, Hugging Face embeddings, FAISS retrieval, and prompt engineering — served through Llama 3.3 70B via Groq for hallucination-reduced answers.",
    metrics: [
      { label: "Vector store", value: "FAISS" },
      { label: "LLM", value: "Llama 3.3" },
      { label: "Interface", value: "Flask" },
    ],
    github: "https://github.com/digvijay-data/customer-churn-llm",
    demo: null,
    accent: "emerald",
  },
  {
    title: "Amazon Analytics",
    subtitle: "Scraping & Interactive Dashboard",
    stack: ["Requests", "BeautifulSoup", "Pandas", "Streamlit"],
    problem:
      "Tracking competitor pricing and product trends on Amazon requires repeatable, structured data collection.",
    method:
      "Automated scraping of product listings with Requests + BeautifulSoup, cleaned and explored the data, then shipped an interactive Streamlit dashboard with KPIs, search, and filtering.",
    metrics: [
      { label: "Listings", value: "238" },
      { label: "Dashboard", value: "Streamlit" },
      { label: "Pipeline", value: "3-stage" },
    ],
    github: "https://github.com/digvijay-data/amazon-nestle-web-scraping",
    demo: "streamlit",
    accent: "indigo",
  },
];

const TIMELINE = [
  {
    type: "education",
    title: "B.Tech, Food Technology",
    org: "Zakir Husain College of Engineering & Technology, AMU",
    duration: "Sep 2022 – Jun 2026",
    points: [
      "CGPA 7.26/10",
      "Coursework: Machine Learning, Statistics, Data Analysis (via IBM certification)",
      "4 deployed end-to-end ML/GenAI projects alongside coursework",
    ],
  },
  {
    type: "experience",
    title: "Tata GenAI-Powered Data Analytics Job Simulation",
    org: "Tata iQ (Forage)",
    duration: "2026",
    points: [
      "Performed EDA using GenAI tools to assess data quality and identify customer risk indicators for the Financial Services team",
      "Designed a predictive modeling framework for customer delinquency risk",
      "Proposed an AI-driven collections strategy incorporating ethical AI principles and automation",
    ],
  },
  {
    type: "experience",
    title: "BCG X Data Science Job Simulation",
    org: "BCG X (Forage)",
    duration: "2026",
    points: [
      "Built a Random Forest classifier for customer churn prediction at a major utility company",
      "Ran EDA and feature engineering to surface churn drivers",
      "Delivered an executive summary with actionable business recommendations",
    ],
  },
  {
    type: "certification",
    title: "IBM Machine Learning Professional Certificate",
    org: "Coursera",
    duration: "2026",
    points: [],
  },
  {
    type: "certification",
    title: "Python for Data Science, AI & Development",
    org: "IBM · Coursera",
    duration: "2026",
    points: [],
  },
];

const SKILLS = [
  {
    category: "Languages & Databases",
    icon: Database,
    accent: "cyan",
    items: ["Python", "SQL", "PostgreSQL", "SQLite", "MySQL", "SQLAlchemy", "Git", "GitHub"],
  },
  {
    category: "Machine Learning",
    icon: BrainCircuit,
    accent: "indigo",
    items: [
      "Scikit-learn",
      "Logistic Regression",
      "Classification",
      "Feature Engineering",
      "Model Evaluation",
      "ML Pipelines",
      "Hyperparameter Tuning",
      "Cross-Validation",
    ],
  },
  {
    category: "Generative AI & LLMs",
    icon: Sparkles,
    accent: "emerald",
    items: [
      "LangChain",
      "LangGraph",
      "RAG",
      "FAISS",
      "HF Embeddings",
      "Llama 3.3",
      "Prompt Engineering",
      "Agentic AI",
      "Groq API",
    ],
  },
  {
    category: "Data Analysis & Visualization",
    icon: LineChart,
    accent: "cyan",
    items: ["Pandas", "NumPy", "Matplotlib", "EDA", "Data Cleaning", "Power BI", "Excel"],
  },
  {
    category: "Deployment & Tools",
    icon: Wrench,
    accent: "indigo",
    items: ["Flask", "FastAPI", "Streamlit", "REST APIs", "React (basics)", "Jupyter", "VS Code"],
  },
];

/* ------------------------------------------------------------------ */
/*  ACCENT MAP                                                          */
/* ------------------------------------------------------------------ */

const ACCENTS = {
  indigo: {
    text: "text-indigo-400",
    bgSoft: "bg-indigo-500/10",
    border: "border-indigo-500/25",
    borderHover: "hover:border-indigo-400/50",
    glow: "hover:shadow-[0_0_0_1px_rgba(99,102,241,0.15),0_20px_40px_-20px_rgba(99,102,241,0.35)]",
    dot: "bg-indigo-400",
    grad: "from-indigo-500 to-indigo-300",
  },
  cyan: {
    text: "text-cyan-400",
    bgSoft: "bg-cyan-500/10",
    border: "border-cyan-500/25",
    borderHover: "hover:border-cyan-400/50",
    glow: "hover:shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_20px_40px_-20px_rgba(34,211,238,0.35)]",
    dot: "bg-cyan-400",
    grad: "from-cyan-500 to-cyan-300",
  },
  emerald: {
    text: "text-emerald-400",
    bgSoft: "bg-emerald-500/10",
    border: "border-emerald-500/25",
    borderHover: "hover:border-emerald-400/50",
    glow: "hover:shadow-[0_0_0_1px_rgba(52,211,153,0.15),0_20px_40px_-20px_rgba(52,211,153,0.35)]",
    dot: "bg-emerald-400",
    grad: "from-emerald-500 to-emerald-300",
  },
};

/* ------------------------------------------------------------------ */
/*  BACKDROP — restrained node lattice, not a light show                */
/* ------------------------------------------------------------------ */

function NeuralBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.22]"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="fade" cx="62%" cy="28%" r="60%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.14" />
            <stop offset="55%" stopColor="#6366f1" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="700" fill="url(#fade)" />
        {Array.from({ length: 18 }).map((_, i) => {
          const x1 = (i * 173) % 1200;
          const y1 = (i * 251) % 700;
          const x2 = ((i + 5) * 137) % 1200;
          const y2 = ((i + 3) * 191) % 700;
          return (
            <line key={`l-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#334155" strokeWidth="1" opacity="0.5" />
          );
        })}
        {Array.from({ length: 22 }).map((_, i) => {
          const cx = (i * 113) % 1200;
          const cy = (i * 197) % 700;
          const colors = ["#22d3ee", "#818cf8", "#34d399"];
          return <circle key={`n-${i}`} cx={cx} cy={cy} r={(i % 3) + 1.2} fill={colors[i % 3]} opacity="0.6" />;
        })}
      </svg>
      <svg className="absolute inset-0 h-full w-full opacity-[0.05]">
        <defs>
          <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse">
            <path d="M 42 0 L 0 0 0 42" fill="none" stroke="#94a3b8" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  NAV                                                                 */
/* ------------------------------------------------------------------ */

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-100"
          style={{ fontFamily: FONTS.display }}
        >
          <Terminal className="h-4 w-4 text-cyan-400" strokeWidth={2.25} />
          <span>
            Digvijay<span className="text-cyan-400">.</span>Chauhan
          </span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="text-[13px] font-medium text-slate-400 transition-colors hover:text-slate-100"
            >
              {item}
            </button>
          ))}
          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-full border border-slate-700 bg-slate-900 px-4 py-1.5 text-[13px] font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
          >
            Contact
          </a>
        </nav>

        <button className="text-slate-300 md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV.map((item) => (
              <button key={item} onClick={() => scrollTo(item)} className="text-left text-sm text-slate-300">
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO — copy left, terminal-style readout right (signature element) */
/* ------------------------------------------------------------------ */

function HeroTerminal() {
  const lines = [
    { k: "candidate", v: '"Digvijay Singh Chauhan"' },
    { k: "role", v: '"Data Scientist / ML Engineer"' },
    { k: "focus", v: "[GenAI, RAG, Applied ML]" },
    { k: "churn_model.accuracy", v: "0.8211" },
    { k: "projects.deployed", v: "4" },
    { k: "status", v: '"open_to_work"' },
  ];
  return (
    <div className="rise relative w-full max-w-md overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950/70 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 text-[11px] text-slate-500" style={{ fontFamily: FONTS.mono }}>
          profile.json
        </span>
      </div>
      <div className="p-5 text-[13px] leading-relaxed" style={{ fontFamily: FONTS.mono }}>
        <div className="text-slate-500">{"{"}</div>
        {lines.map((l, i) => (
          <div key={l.k} className="pl-4">
            <span className="text-indigo-300">"{l.k}"</span>
            <span className="text-slate-600">: </span>
            <span className={l.k === "status" ? "text-emerald-400" : "text-cyan-300"}>{l.v}</span>
            {i < lines.length - 1 && <span className="text-slate-600">,</span>}
          </div>
        ))}
        <div className="text-slate-500">
          {"}"}
          <span className="caret text-cyan-400">▍</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-slate-800/60">
      <NeuralBackdrop />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-32">
        <div>
          <div className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1 text-xs text-slate-400" style={{ fontFamily: FONTS.mono }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            open to remote Data Science / ML internships
          </div>

          <h1
            className="rise max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem]"
            style={{ fontFamily: FONTS.display, animationDelay: "0.05s" }}
          >
            {PROFILE.name}
          </h1>
          <p
            className="rise mt-4 max-w-lg text-base text-cyan-300 sm:text-lg"
            style={{ fontFamily: FONTS.mono, animationDelay: "0.1s" }}
          >
            {PROFILE.role}
          </p>
          <p className="rise mt-6 max-w-lg text-[15px] leading-relaxed text-slate-400" style={{ animationDelay: "0.15s" }}>
            {PROFILE.pitch}
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.2s" }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-5 py-2.5 text-sm font-medium text-indigo-300 transition-colors hover:bg-indigo-500/20"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-2 text-xs text-slate-500" style={{ fontFamily: FONTS.mono }}>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" /> {PROFILE.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" /> {PROFILE.email}
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION HEADING — numbered eyebrow + rule                          */
/* ------------------------------------------------------------------ */

function SectionHeading({ index, eyebrow, title, subtitle }) {
  return (
    <div className="mb-12 flex items-start gap-4">
      <span
        className="mt-1 shrink-0 text-2xl font-semibold text-slate-800"
        style={{ fontFamily: FONTS.mono }}
      >
        {index}
      </span>
      <div>
        <div className="mb-1.5 text-xs font-medium uppercase tracking-[0.18em] text-indigo-400" style={{ fontFamily: FONTS.mono }}>
          {eyebrow}
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl" style={{ fontFamily: FONTS.display }}>
          {title}
        </h2>
        {subtitle && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-400">{subtitle}</p>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                               */
/* ------------------------------------------------------------------ */

function About() {
  const stats = [
    { label: "Deployed projects", value: "4" },
    { label: "Churn model accuracy", value: "82.11%" },
    { label: "Job simulations", value: "2" },
    { label: "Core stack", value: "Python · SQL · LangChain" },
  ];
  return (
    <section id="about" className="border-b border-slate-800/60 bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading index="01" eyebrow="About" title="Background" />
        <div className="grid gap-12 lg:grid-cols-5">
          <p className="text-[15px] leading-[1.8] text-slate-400 lg:col-span-3">
            I'm a recent B.Tech graduate (Food Technology, Zakir Husain College of Engineering
            &amp; Technology, AMU) who pivoted deliberately into data science and generative AI
            through self-directed, end-to-end builds. Rather than stopping at notebooks, I ship —
            agentic pipelines with LangGraph, RAG assistants backed by FAISS and Llama 3.3, and
            classic ML pipelines deployed behind Flask and FastAPI. I've completed virtual job
            simulations with Tata iQ (GenAI Data Analytics) and BCG X (Data Science), and hold IBM
            certifications in Machine Learning and Python for Data Science. I'm looking for an
            entry-level Data Science / ML / AI role where I can keep building things that go from
            raw data to a working, decision-ready product.
          </p>
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition-colors hover:border-slate-700">
                <div className="text-2xl font-semibold text-cyan-300" style={{ fontFamily: FONTS.display }}>
                  {s.value}
                </div>
                <div className="mt-1.5 text-xs text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROJECTS                                                            */
/* ------------------------------------------------------------------ */

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const a = ACCENTS[project.accent];

  return (
    <div
      className={`group relative flex flex-col rounded-2xl border ${a.border} ${a.borderHover} ${a.glow} bg-slate-900/40 p-6 transition-all duration-300`}
    >
      <div className={`absolute -top-px left-6 h-px w-14 bg-gradient-to-r ${a.grad}`} />

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-100" style={{ fontFamily: FONTS.display }}>
          {project.title}
        </h3>
      </div>
      <p className="mt-0.5 text-sm text-slate-500">{project.subtitle}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span key={t} className={`rounded-full ${a.bgSoft} px-2.5 py-0.5 text-[11px] ${a.text}`} style={{ fontFamily: FONTS.mono }}>
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {project.metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-slate-800/80 bg-slate-950/50 p-2.5 text-center">
            <div className="text-sm font-semibold text-slate-100" style={{ fontFamily: FONTS.mono }}>
              {m.value}
            </div>
            <div className="mt-0.5 text-[10px] leading-tight text-slate-500">{m.label}</div>
          </div>
        ))}
      </div>

      <button
        onClick={() => setExpanded((e) => !e)}
        className={`mt-5 flex items-center gap-1 text-xs font-medium ${a.text} focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-current`}
      >
        <ChevronRight className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-90" : ""}`} />
        {expanded ? "Hide details" : "Problem & approach"}
      </button>

      {expanded && (
        <div className="mt-3 space-y-3 border-t border-slate-800 pt-4 text-sm">
          <div>
            <div className="mb-1 text-[11px] uppercase tracking-wide text-slate-500" style={{ fontFamily: FONTS.mono }}>
              Problem
            </div>
            <p className="leading-relaxed text-slate-400">{project.problem}</p>
          </div>
          <div>
            <div className="mb-1 text-[11px] uppercase tracking-wide text-slate-500" style={{ fontFamily: FONTS.mono }}>
              Approach
            </div>
            <p className="leading-relaxed text-slate-400">{project.method}</p>
          </div>
        </div>
      )}

      <div className="mt-5 flex items-center gap-4 border-t border-slate-800 pt-4">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-slate-100"
        >
          <Github className="h-4 w-4" />
          Repo
        </a>
        {project.demo ? (
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
            <ExternalLink className="h-4 w-4" />
            Demo below ↓
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
            <ExternalLink className="h-4 w-4" />
            Notebook in repo
          </span>
        )}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-b border-slate-800/60 bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          index="02"
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="End-to-end builds spanning agentic AI, classic ML, RAG, and data engineering."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  DATA APP SHOWCASE                                                   */
/* ------------------------------------------------------------------ */

function MockBarChart() {
  const bars = [62, 88, 45, 70, 95, 38, 55, 80, 42, 66];
  return (
    <div className="flex h-40 items-end gap-2">
      {bars.map((h, i) => (
        <div key={i} className="flex-1">
          <div
            className="rounded-t-sm bg-gradient-to-t from-indigo-500/70 to-cyan-400/70 transition-all duration-700"
            style={{ height: `${h}%` }}
          />
        </div>
      ))}
    </div>
  );
}

function DataAppShowcase() {
  return (
    <section className="border-b border-slate-800/60 bg-gradient-to-b from-slate-950 to-slate-900/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          index="03"
          eyebrow="Live Data App"
          title="Interactive Analytics Dashboard"
          subtitle="A Streamlit dashboard built on 238 scraped Amazon product listings — KPIs, search, filtering, and visual EDA."
        />

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 shadow-xl shadow-black/20">
          <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950/70 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 text-[11px] text-slate-500" style={{ fontFamily: FONTS.mono }}>
              localhost:8501 — amazon-analytics-dashboard
            </span>
          </div>

          <div className="grid gap-6 p-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-5 lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs text-slate-500" style={{ fontFamily: FONTS.mono }}>
                  price_distribution_by_category
                </span>
                <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 text-[10px] text-cyan-300" style={{ fontFamily: FONTS.mono }}>
                  preview
                </span>
              </div>
              <MockBarChart />
            </div>

            <div className="flex flex-col gap-4">
              {[
                { label: "Listings scraped", value: "238" },
                { label: "Avg. rating", value: "4.2 ★" },
                { label: "Categories tracked", value: "12" },
              ].map((k) => (
                <div key={k.label} className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                  <div className="text-xl font-semibold text-emerald-300" style={{ fontFamily: FONTS.display }}>
                    {k.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">{k.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 px-6 py-4">
            <p className="text-xs text-slate-500">
              Static preview — open the repo for the full interactive Streamlit app and source.
            </p>
            <a
              href="https://github.com/digvijay-data/amazon-nestle-web-scraping"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500"
            >
              <Github className="h-3.5 w-3.5" />
              View source
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  EXPERIENCE / TIMELINE                                               */
/* ------------------------------------------------------------------ */

function typeMeta(type) {
  if (type === "education") return { icon: GraduationCap, accent: "indigo", label: "Education" };
  if (type === "experience") return { icon: Briefcase, accent: "cyan", label: "Experience" };
  return { icon: Award, accent: "emerald", label: "Certification" };
}

function Timeline() {
  return (
    <section id="experience" className="border-b border-slate-800/60 bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          index="04"
          eyebrow="Path"
          title="Experience & Education"
          subtitle="Coursework, simulated industry experience, and certifications."
        />

        <div className="relative ml-3 border-l border-slate-800 pl-8">
          {TIMELINE.map((item, i) => {
            const meta = typeMeta(item.type);
            const a = ACCENTS[meta.accent];
            const Icon = meta.icon;
            return (
              <div key={i} className="relative pb-12 last:pb-0">
                <span className={`absolute -left-[41px] flex h-7 w-7 items-center justify-center rounded-full border ${a.border} bg-slate-950`}>
                  <Icon className={`h-3.5 w-3.5 ${a.text}`} />
                </span>

                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full ${a.bgSoft} px-2 py-0.5 text-[10px] uppercase tracking-wide ${a.text}`} style={{ fontFamily: FONTS.mono }}>
                    {meta.label}
                  </span>
                  <span className="text-xs text-slate-500" style={{ fontFamily: FONTS.mono }}>
                    {item.duration}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-100" style={{ fontFamily: FONTS.display }}>
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500">{item.org}</p>

                {item.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {item.points.map((pt, j) => (
                      <li key={j} className="flex gap-2 text-sm leading-relaxed text-slate-400">
                        <span className={`mt-2 h-1 w-1 shrink-0 rounded-full ${a.dot}`} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SKILLS                                                              */
/* ------------------------------------------------------------------ */

function Skills() {
  return (
    <section id="skills" className="border-b border-slate-800/60 bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading index="05" eyebrow="Toolbox" title="Skills Matrix" />
        <div className="grid gap-5 md:grid-cols-2">
          {SKILLS.map((group) => {
            const a = ACCENTS[group.accent];
            const Icon = group.icon;
            return (
              <div key={group.category} className={`rounded-2xl border ${a.border} bg-slate-900/30 p-6 transition-colors hover:bg-slate-900/50`}>
                <div className="mb-4 flex items-center gap-2.5">
                  <span className={`rounded-lg ${a.bgSoft} p-2`}>
                    <Icon className={`h-4 w-4 ${a.text}`} />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-100" style={{ fontFamily: FONTS.display }}>
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-950/50 px-2.5 py-1 text-xs text-slate-300"
                      style={{ fontFamily: FONTS.mono }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT + FOOTER                                                    */
/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950">
      <NeuralBackdrop />
      <div className="relative mx-auto max-w-6xl px-6 py-28 text-center">
        <div className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-indigo-400" style={{ fontFamily: FONTS.mono }}>
          06 — Get in touch
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl" style={{ fontFamily: FONTS.display }}>
          Let's build something with data.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400">
          Open to remote Data Science, Machine Learning, and AI internship roles. Reach out —
          I usually reply within a day.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-cyan-400"
          >
            <Mail className="h-4 w-4" />
            {PROFILE.email}
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-cyan-300">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-cyan-300">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <span className="flex items-center gap-1.5 text-sm text-slate-500">
            <Phone className="h-4 w-4" /> {PROFILE.phone}
          </span>
        </div>
      </div>

      <footer className="relative border-t border-slate-800/70 px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind.
          </span>
          <span style={{ fontFamily: FONTS.mono }}>{PROFILE.location}</span>
        </div>
      </footer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT                                                                */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 antialiased" style={{ fontFamily: FONTS.body }}>
      <FontLoader />
      <NavBar />
      <Hero />
      <About />
      <Projects />
      <DataAppShowcase />
      <Timeline />
      <Skills />
      <Contact />
    </div>
  );
}
