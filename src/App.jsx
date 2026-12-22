import React, { useEffect, useMemo, useState, useCallback, useRef, Suspense, lazy } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  ExternalLink,
  Menu,
  X,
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
  ArrowRight,
  Sparkles,
  Leaf,
  Target,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  CheckCircle2,
  Info,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { PROFILE, PROJECTS, CATEGORIES, SERVICES, PROCESS, TIMELINE, SKILLS } from "./data.js";

/* ------------------------------------------------------------------ */
/*  Helpers                                                             */
/* ------------------------------------------------------------------ */

const ICONS = {
  bolt: Zap,
  shield: ShieldCheck,
  leaf: Leaf,
  sparkles: Sparkles,
  brain: BrainCircuit,
  chart: LineChart,
  database: Database,
  wrench: Wrench,
  target: Target,
};

const CAT_STYLE = {
  automation: { label: "Automation", text: "text-cyan-300", bg: "bg-cyan-400/10", ring: "ring-cyan-400/30", dot: "bg-cyan-400" },
  food: { label: "Food Tech", text: "text-emerald-300", bg: "bg-emerald-400/10", ring: "ring-emerald-400/30", dot: "bg-emerald-400" },
  agents: { label: "Agentic AI", text: "text-pink-300", bg: "bg-pink-400/10", ring: "ring-pink-400/30", dot: "bg-pink-400" },
  nlp: { label: "NLP & LLM", text: "text-violet-300", bg: "bg-violet-400/10", ring: "ring-violet-400/30", dot: "bg-violet-400" },
  ml: { label: "ML & Risk", text: "text-amber-300", bg: "bg-amber-400/10", ring: "ring-amber-400/30", dot: "bg-amber-400" },
  analytics: { label: "Analytics", text: "text-sky-300", bg: "bg-sky-400/10", ring: "ring-sky-400/30", dot: "bg-sky-400" },
};

const img = (p, name) => `/projects/${p.slug}/${name}.webp`;
const cover = (p) => `/projects/${p.slug}/cover.webp`;
const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));

const EASE = [0.16, 1, 0.3, 1];

function Reveal({ children, delay = 0, y = 22, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <Reveal className={`mb-12 ${center ? "text-center" : ""}`}>
      <div className={`mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-6 bg-emerald-300/60" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 ${center ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}

function CategoryPill({ category, className = "" }) {
  const c = CAT_STYLE[category];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] ring-1 ${c.bg} ${c.text} ${c.ring} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}


/* ------------------------------------------------------------------ */
/*  3D tilt: cards lean toward the pointer, with a soft glare           */
/* ------------------------------------------------------------------ */

function Tilt({ children, className = "", max = 9, glare = true }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 220, damping: 22 });
  const sy = useSpring(my, { stiffness: 220, damping: 22 });
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const glareBg = useTransform([sx, sy], ([x, y]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.16), transparent 55%)`);
  const [active, setActive] = useState(false);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
    setActive(false);
  };

  return (
    <motion.div
      ref={ref}
      className={`relative h-full ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
      onPointerLeave={reset}
    >
      {children}
      {glare && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{ background: glareBg, opacity: active ? 1 : 0 }}
        />
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  3D tag sphere (CSS transforms, no WebGL)                            */
/* ------------------------------------------------------------------ */

function TagSphere({ tags, radius = 190 }) {
  const box = useRef(null);
  const nodes = useRef([]);
  const pts = useMemo(() => {
    const n = tags.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return tags.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
  }, [tags]);

  useEffect(() => {
    let raf;
    let ax = 0.0016;
    let ay = 0.0032;
    let tx = ax;
    let ty = ay;
    let visible = true;
    const rot = pts.map((p) => [...p]);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (box.current) io.observe(box.current);

    const onMove = (e) => {
      const r = box.current.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      ty = dx * 0.02;
      tx = -dy * 0.02;
    };
    const onLeave = () => {
      tx = 0.0016;
      ty = 0.0032;
    };
    const el = box.current;
    el?.addEventListener("pointermove", onMove);
    el?.addEventListener("pointerleave", onLeave);

    const draw = () => {
      ax += (tx - ax) * 0.05;
      ay += (ty - ay) * 0.05;
      const cx = Math.cos(ax), sxn = Math.sin(ax), cy = Math.cos(ay), syn = Math.sin(ay);
      rot.forEach((p, i) => {
        let [x, y, z] = p;
        let y1 = y * cx - z * sxn;
        let z1 = y * sxn + z * cx;
        let x2 = x * cy + z1 * syn;
        let z2 = -x * syn + z1 * cy;
        p[0] = x2;
        p[1] = y1;
        p[2] = z2;
        const node = nodes.current[i];
        if (!node) return;
        const scale = 0.6 + ((z2 + 1) / 2) * 0.6;
        node.style.transform = `translate(-50%, -50%) translate3d(${x2 * radius}px, ${y1 * radius}px, 0) scale(${scale})`;
        node.style.opacity = String(0.25 + ((z2 + 1) / 2) * 0.75);
        node.style.zIndex = String(Math.round((z2 + 1) * 100));
      });
    };
    draw();
    const loop = () => {
      if (visible && !reduce) draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el?.removeEventListener("pointermove", onMove);
      el?.removeEventListener("pointerleave", onLeave);
    };
  }, [pts, radius]);

  return (
    <div ref={box} className="relative mx-auto aspect-square w-full max-w-[460px] select-none" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-emerald-500/10 to-sky-500/10 blur-2xl" />
      <div className="absolute inset-[18%] rounded-full border border-white/5" />
      {tags.map((t, i) => (
        <span
          key={t}
          ref={(el) => (nodes.current[i] = el)}
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[12px] text-slate-200 ring-1 ring-white/10 will-change-transform"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Nav                                                                 */
/* ------------------------------------------------------------------ */

const NAV = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/5 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button onClick={() => go("top")} className="flex items-center gap-2.5 font-display text-[15px] font-semibold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-400 to-sky-500 font-mono text-xs font-bold text-ink">
            DC
          </span>
          Digvijay Chauhan
        </button>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} className="text-[13px] font-medium text-slate-400 transition-colors hover:text-white">
              {n.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Hire me
          </button>
        </nav>

        <button className="text-slate-300 md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/5 bg-ink/95 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4 py-4">
              {[...NAV, { id: "contact", label: "Contact" }].map((n) => (
                <button key={n.id} onClick={() => go(n.id)} className="text-left text-sm text-slate-300">
                  {n.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                                */
/* ------------------------------------------------------------------ */

const HERO_STATS = [
  { value: String(PROJECTS.length), label: "end-to-end projects on GitHub" },
  { value: String(PROJECTS.filter((p) => p.category === "automation").length), label: "business automation builds" },
  { value: "−29%", label: "food waste in kitchen tests" },
  { value: "97.4%", label: "GST fraud caught" },
];

const HeroScene = lazy(() => import("./three/HeroScene.jsx"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

function useMedia(q) {
  const [m, setM] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const h = () => setM(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, [q]);
  return m;
}

const HERO_SCREENS = ["whatsapp-ai-sales-bot", "gst-invoice-fraud-detector", "food-adulteration-detection", "invoice-extraction-pipeline"];

function Hero3D() {
  const wide = useMedia("(min-width: 1024px)");
  const [gl] = useState(hasWebGL);
  const screens = HERO_SCREENS.map((s) => ({ slug: s, title: bySlug[s].title, url: cover(bySlug[s]) }));
  const openProject = (slug) => window.dispatchEvent(new CustomEvent("open-project", { detail: slug }));
  if (!gl) return wide ? <div className="absolute right-6 top-28 w-[46%]"><HeroCollage /></div> : null;
  return (
    <motion.div
      className={wide ? "absolute inset-0" : "relative -mb-6 h-[340px] w-full"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.2 }}
    >
      <Suspense fallback={null}>
        <HeroScene screens={screens} onOpen={openProject} compact={!wide} />
      </Suspense>
    </motion.div>
  );
}

function HeroCollage() {
  const picks = ["food-waste-advisor", "gst-invoice-fraud-detector", "food-adulteration-detection"].map((s) => bySlug[s]);
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[420px]">
      {picks.map((p, i) => {
        const pos = [
          "left-0 top-6 w-[78%] rotate-[-4deg] z-10",
          "right-0 top-0 w-[70%] rotate-[3deg] z-20",
          "left-[12%] bottom-0 w-[74%] rotate-[-1deg] z-30",
        ][i];
        return (
          <motion.button
            key={p.slug}
            onClick={() => window.dispatchEvent(new CustomEvent("open-project", { detail: p.slug }))}
            className={`absolute overflow-hidden rounded-xl border border-white/10 bg-panel shadow-2xl shadow-black/60 ${pos}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: EASE }}
            whileHover={{ y: -6, rotate: 0, zIndex: 40 }}
          >
            <div className="flex items-center gap-1.5 border-b border-white/5 bg-black/40 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              <span className="ml-2 truncate font-mono text-[10px] text-slate-500">{p.slug}</span>
            </div>
            <img src={cover(p)} alt={p.title} className="block w-full" loading="eager" />
          </motion.button>
        );
      })}
      <motion.div
        className="absolute -bottom-4 -right-2 z-40 rounded-xl border border-emerald-400/30 bg-ink/90 px-4 py-3 shadow-xl backdrop-blur"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Food waste advisor</div>
        <div className="font-display text-xl font-semibold text-emerald-300">≈ ₹7.8 L / outlet / yr</div>
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:min-h-[760px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-sky-500/15 blur-[120px]" />
        <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      </div>
      <div className="absolute inset-0 z-0 hidden lg:block">
        <Hero3D />
      </div>

      <div className="pointer-events-none relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        <div className="pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 font-mono text-xs text-emerald-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for freelance projects &amp; full-time roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            className="font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl"
          >
            I turn messy data into{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-transparent">
              tools people actually use.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            className="mt-6 max-w-xl text-[16px] leading-relaxed text-slate-400"
          >
            I'm <span className="font-medium text-slate-200">{PROFILE.name}</span>, a data scientist and ML engineer
            with a <span className="text-emerald-300">Food Technology</span> degree. I build predictive models, NLP and
            LLM apps, and dashboards end to end: from raw data to a tested, documented app with measured results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => scrollToId("work")}
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-sky-400 px-5 py-3 text-sm font-semibold text-ink shadow-lg shadow-emerald-500/20 transition-transform hover:-translate-y-0.5"
            >
              See my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={`mailto:${PROFILE.email}?subject=Project%20enquiry`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              Start a project
            </a>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 text-slate-400 hover:text-white">
              <Github className="h-5 w-5" />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 text-slate-400 hover:text-white">
              <Linkedin className="h-5 w-5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4"
          >
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-semibold text-white">{s.value}</div>
                <div className="mt-1 text-xs leading-snug text-slate-500">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="pointer-events-auto lg:hidden">
          <Hero3D />
        </div>
      </div>

      <div className="relative border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6 py-4 font-mono text-xs text-slate-500">
          {["Python", "SQL", "PostgreSQL", "scikit-learn", "XGBoost", "LangGraph", "Claude API", "FastAPI", "Next.js", "Streamlit", "OpenCV", "WhatsApp API"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Work                                                                */
/* ------------------------------------------------------------------ */

function ProjectCard({ p, onOpen, large = false }) {
  return (
    <Tilt>
    <button
      onClick={() => onOpen(p.slug)}
      className="card-glow group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-panel text-left shadow-xl shadow-black/30 transition-colors hover:border-emerald-300/30"
    >
      <div className={`relative overflow-hidden bg-black/40 ${large ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <img
          src={cover(p)}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/10 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-ink/90 backdrop-blur">
            <CategoryPill category={p.category} />
          </span>
          {p.demo && (
            <span className="rounded-full bg-emerald-400/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">Live</span>
          )}
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <div className="inline-flex rounded-md bg-ink/85 px-2.5 py-1 font-mono text-[11px] text-emerald-200 ring-1 ring-white/10 backdrop-blur">
            {p.impact}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className={`font-display font-semibold leading-snug text-white ${large ? "text-xl" : "text-[17px]"}`}>{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-400">{p.tagline}</p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {p.metrics.map((m) => (
            <div key={m.label} className="rounded-lg bg-white/[0.03] px-2 py-2.5 ring-1 ring-white/5">
              <div className="font-display text-[15px] font-semibold text-white">{m.value}</div>
              <div className="mt-0.5 line-clamp-2 text-[10.5px] leading-tight text-slate-500">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="flex flex-wrap gap-1.5">
            {p.stack.slice(0, 3).map((t) => (
              <span key={t} className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10.5px] text-slate-400">
                {t}
              </span>
            ))}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-300 group-hover:text-white">
            Details <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </button>
    </Tilt>
  );
}

function Work({ onOpen }) {
  const [cat, setCat] = useState("all");
  const list = useMemo(() => (cat === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === cat)), [cat]);
  const counts = useMemo(() => {
    const c = { all: PROJECTS.length };
    PROJECTS.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, []);

  return (
    <section id="work" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title={`${PROJECTS.length} projects, each with a real problem and a measured result`}
          subtitle="Every project ships as a working app with a README, screenshots, tests and CI. Click any card for the problem, the approach, the numbers and more screenshots."
        />

        <Reveal className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${
                cat === c.id ? "bg-white text-ink" : "bg-white/5 text-slate-400 ring-1 ring-white/10 hover:text-white"
              }`}
            >
              {c.label}
              <span className={`ml-1.5 font-mono text-[11px] ${cat === c.id ? "text-slate-500" : "text-slate-600"}`}>{counts[c.id]}</span>
            </button>
          ))}
        </Reveal>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <ProjectCard p={p} onOpen={onOpen} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Project modal                                                       */
/* ------------------------------------------------------------------ */

function ProjectModal({ slug, onClose, onNavigate }) {
  const p = slug ? bySlug[slug] : null;
  const [idx, setIdx] = useState(0);

  useEffect(() => setIdx(0), [slug]);

  const step = useCallback(
    (d) => {
      const i = PROJECTS.findIndex((x) => x.slug === slug);
      onNavigate(PROJECTS[(i + d + PROJECTS.length) % PROJECTS.length].slug);
    },
    [slug, onNavigate]
  );

  useEffect(() => {
    if (!p) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % p.images.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + p.images.length) % p.images.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [p, onClose]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={p.title}
        >
          <motion.div
            key={p.slug}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-10 rounded-full bg-ink/80 p-2 text-slate-300 ring-1 ring-white/10 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* gallery */}
            <div className="relative bg-black/50">
              <div className="flex max-h-[62vh] items-start justify-center overflow-y-auto">
                <img src={img(p, p.images[idx])} alt={`${p.title} screenshot ${idx + 1}`} className="w-full" />
              </div>
              <button
                onClick={() => setIdx((i) => (i - 1 + p.images.length) % p.images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/80 p-2 text-white ring-1 ring-white/10"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIdx((i) => (i + 1) % p.images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/80 p-2 text-white ring-1 ring-white/10"
                aria-label="Next screenshot"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto border-b border-white/5 bg-black/30 p-3">
              {p.images.map((name, i) => (
                <button
                  key={name}
                  onClick={() => setIdx(i)}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded-md ring-2 transition ${i === idx ? "ring-emerald-400" : "ring-transparent opacity-60 hover:opacity-100"}`}
                >
                  <img src={img(p, name)} alt="" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>

            {/* body */}
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <CategoryPill category={p.category} />
                <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{p.tagline}</p>

                <div className="mt-6 space-y-5">
                  <div>
                    <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-rose-300/80">The problem</div>
                    <p className="text-sm leading-relaxed text-slate-400">{p.problem}</p>
                  </div>
                  <div>
                    <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300/80">How I solved it</div>
                    <p className="text-sm leading-relaxed text-slate-400">{p.solution}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/5">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">Results</div>
                  <div className="space-y-3">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="flex items-baseline justify-between gap-4">
                        <span className="text-sm text-slate-400">{m.label}</span>
                        <span className="font-display text-lg font-semibold text-white">{m.value}</span>
                      </div>
                    ))}
                    <div className="flex items-start gap-2 border-t border-white/5 pt-3 text-sm text-emerald-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      {p.impact}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">Stack</div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-slate-300 ring-1 ring-white/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="flex gap-2 text-xs leading-relaxed text-slate-500">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {p.data}
                </p>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-ink"
                  >
                    <Github className="h-4 w-4" /> Code &amp; README
                  </a>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-ink"
                    >
                      <ExternalLink className="h-4 w-4" /> Live demo
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 px-6 py-4 text-sm sm:px-8">
              <button onClick={() => step(-1)} className="inline-flex items-center gap-1 text-slate-400 hover:text-white">
                <ChevronLeft className="h-4 w-4" /> Previous project
              </button>
              <button onClick={() => step(1)} className="inline-flex items-center gap-1 text-slate-400 hover:text-white">
                Next project <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Food-tech edge                                                      */
/* ------------------------------------------------------------------ */

function FoodEdge({ onOpen }) {
  const food = PROJECTS.filter((p) => p.category === "food");
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-gradient-to-b from-emerald-950/30 to-transparent py-24">
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
            <FlaskConical className="h-4 w-4" /> My unfair advantage
          </div>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            A food technologist who writes production-grade ML.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-400">
            Most data scientists have never heard of water activity, hurdle technology or ICMR-NIN targets. My B.Tech
            in Food Technology means I can talk to QA, R&amp;D and kitchen teams in their language, and put real
            food-science models inside the ML, not just generic features.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
            {[
              "Predictive microbiology (Ratkowsky model, hurdle concept) in shelf-life prediction",
              "FSSAI-style rapid tests suggested next to every adulteration result",
              "Hot-holding and food-safety limits built into kitchen prep plans",
              "Real IFCT 2017 nutrient data and ICMR-NIN 2020 targets for diet planning",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {food.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <button
                onClick={() => onOpen(p.slug)}
                className="group block w-full overflow-hidden rounded-xl border border-white/10 bg-panel text-left transition-colors hover:border-emerald-400/40"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={cover(p)} alt={p.title} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-3.5">
                  <div className="text-[13px] font-semibold leading-snug text-white">{p.title}</div>
                  <div className="mt-1 font-mono text-[11px] text-emerald-300">
                    {p.metrics[0].value} · {p.metrics[0].label}
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Services                                                            */
/* ------------------------------------------------------------------ */

function Services({ onOpen }) {
  return (
    <section id="services" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What I can build for you"
          title="Services"
          subtitle="Freelance and contract work for startups, food businesses, agencies and analytics teams. Each service links to a project that already does it."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 2) * 0.08} className={`h-full ${i < 2 ? "md:col-span-2" : ""}`}>
                <Tilt max={4}>
                <div className={`card-glow flex h-full flex-col rounded-2xl border bg-panel p-6 ${i === 0 ? "border-cyan-300/20 bg-gradient-to-br from-cyan-500/[0.07] to-emerald-500/[0.04]" : "border-white/[0.07]"}`}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-400/20 to-sky-400/20 ring-1 ring-white/10">
                      <Icon className="h-5 w-5 text-emerald-300" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{s.blurb}</p>
                  <div className="mt-auto pt-5">
                    <div className="mb-2 font-mono text-[10.5px] uppercase tracking-wider text-slate-600">Proof</div>
                    <div className="flex flex-wrap gap-2">
                      {s.proof.map((slug) => (
                        <button
                          key={slug}
                          onClick={() => onOpen(slug)}
                          className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          {bySlug[slug].short}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                </Tilt>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16">
          <h3 className="mb-6 font-display text-xl font-semibold text-white">How I work</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((s) => (
              <div key={s.step} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                <div className="font-mono text-xs text-emerald-300">{s.step}</div>
                <div className="mt-2 font-semibold text-white">{s.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  About                                                               */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading eyebrow="About" title="From food labs to data products" />
          <Reveal delay={0.05}>
            <div className="space-y-4 text-[15px] leading-[1.8] text-slate-400">
              <p>
                I studied Food Technology at Zakir Husain College of Engineering &amp; Technology, AMU, and moved into
                data science and generative AI through self-directed, end-to-end builds. I don't stop at notebooks: every
                project here ends as a working app, API or dashboard with tests, CI and an honest results section.
              </p>
              <p>
                I've built agentic pipelines with LangGraph, RAG assistants with FAISS and Llama 3.3, LLM features with the
                Claude API, classic ML behind Flask and FastAPI, and optimisation models with SciPy. I've completed virtual
                job simulations with Tata iQ (GenAI Data Analytics) and BCG X (Data Science), and hold IBM certifications in
                Machine Learning and Python for Data Science.
              </p>
              <p>
                I'm open to freelance projects and to entry-level Data Science, ML and AI roles (remote or on-site), where I
                can keep turning raw data into decision-ready tools.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="self-center">
          <div className="rounded-2xl border border-white/10 bg-panel p-6 font-mono text-[13px] leading-relaxed">
            <div className="mb-4 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 text-[11px] text-slate-500">profile.json</span>
            </div>
            {[
              ["name", `"${PROFILE.name}"`],
              ["degree", '"B.Tech Food Technology, AMU"'],
              ["focus", '["Applied ML", "NLP & LLMs", "Food analytics"]'],
              ["projects", String(PROJECTS.length)],
              ["based_in", '"Aligarh, India (works remote)"'],
              ["status", '"open_to_freelance_and_roles"'],
            ].map(([k, v], i, arr) => (
              <div key={k} className="pl-3">
                <span className="text-sky-300">"{k}"</span>
                <span className="text-slate-600">: </span>
                <span className={k === "status" ? "text-emerald-300" : "text-amber-200/90"}>{v}</span>
                {i < arr.length - 1 && <span className="text-slate-600">,</span>}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Experience                                                          */
/* ------------------------------------------------------------------ */

function typeMeta(type) {
  if (type === "education") return { icon: GraduationCap, label: "Education", c: "text-sky-300 bg-sky-400/10" };
  if (type === "experience") return { icon: Briefcase, label: "Experience", c: "text-emerald-300 bg-emerald-400/10" };
  return { icon: Award, label: "Certification", c: "text-amber-300 bg-amber-400/10" };
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Path" title="Experience & education" subtitle="Degree, simulated industry experience and certifications." />
        <div className="grid gap-5 md:grid-cols-2">
          {TIMELINE.map((item, i) => {
            const m = typeMeta(item.type);
            const Icon = m.icon;
            return (
              <Reveal key={item.title} delay={(i % 2) * 0.06} className={item.points.length ? "md:row-span-1" : ""}>
                <div className="h-full rounded-2xl border border-white/[0.07] bg-panel p-6">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wide ${m.c}`}>
                      <Icon className="h-3 w-3" /> {m.label}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{item.duration}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.org}</p>
                  {item.points.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex gap-2 text-sm leading-relaxed text-slate-400">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Skills                                                              */
/* ------------------------------------------------------------------ */

const SPHERE_TAGS = ["Python", "SQL", "PostgreSQL", "DuckDB", "pandas", "scikit-learn", "XGBoost", "CatBoost", "SHAP", "OpenCV", "SciPy", "LangGraph", "LangChain", "RAG", "FAISS", "Qdrant", "BM25", "Claude API", "Llama 3.3", "FastAPI", "Flask", "Next.js", "React", "Streamlit", "Plotly", "Power BI", "Tesseract", "WhatsApp API", "Playwright", "MCP", "Twilio", "Docker", "pytest", "GitHub Actions", "OpenTelemetry"];

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Toolbox" title="Skills, as used in the projects above" subtitle="Move your mouse over the sphere to spin it." />
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <TagSphere tags={SPHERE_TAGS} />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {SKILLS.map((g, gi) => {
              const Icon = ICONS[g.icon];
              return (
                <Reveal key={g.category} delay={(gi % 2) * 0.06} className="h-full">
                  <Tilt max={5}>
                    <div className="card-glow h-full rounded-2xl border border-white/[0.07] bg-panel p-5">
                      <div className="mb-3 flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-emerald-300" />
                        <h3 className="text-sm font-semibold text-white">{g.category}</h3>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {g.items.map((s) => (
                          <span key={s} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-slate-300 ring-1 ring-white/5">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact                                                             */
/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-white/5">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>
      <Reveal className="relative mx-auto max-w-3xl px-6 py-28 text-center">
        <div className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">Let's work together</div>
        <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Have data and a decision to make?</h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400">
          Tell me what you're trying to decide and what data you have. I'll reply with how I'd approach it, usually within a day.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PROFILE.email}?subject=Project%20enquiry`}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-sky-400 px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-emerald-500/20"
          >
            <Mail className="h-4 w-4" /> {PROFILE.email}
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" /> {PROFILE.phone}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
          </span>
        </div>
      </Reveal>
      <footer className="relative border-t border-white/5 px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>Built with React, Three.js, Tailwind CSS and Framer Motion</span>
        </div>
      </footer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Root                                                                */
/* ------------------------------------------------------------------ */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-emerald-400 to-sky-400" style={{ scaleX }} />;
}

export default function App() {
  const [openSlug, setOpenSlug] = useState(() => {
    const h = window.location.hash.replace("#project/", "");
    return bySlug[h] ? h : null;
  });

  const open = useCallback((slug) => {
    setOpenSlug(slug);
    history.replaceState(null, "", `#project/${slug}`);
  }, []);
  const close = useCallback(() => {
    setOpenSlug(null);
    history.replaceState(null, "", window.location.pathname);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#project/", "");
      if (bySlug[h]) setOpenSlug(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const h = (e) => open(e.detail);
    window.addEventListener("open-project", h);
    return () => window.removeEventListener("open-project", h);
  }, [open]);

  return (
    <div className="min-h-screen bg-ink font-sans text-slate-200 antialiased">
      <ScrollProgress />
      <NavBar />
      <main>
        <Hero />
        <Work onOpen={open} />
        <FoodEdge onOpen={open} />
        <Services onOpen={open} />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <ProjectModal slug={openSlug} onClose={close} onNavigate={open} />
    </div>
  );
}
