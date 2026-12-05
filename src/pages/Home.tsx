import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { profilePhotoDataUri } from "../assets/profilePhoto";
import { hack0to100_1, hack0to100_2, hack0to100_3 } from "../assets/hackGallery";

const info = portfolioData.personalInfo;

/* ------------------------------ brand icons ------------------------------- */

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28 1.06.78 2.14 0 1.54-.01 1.08-.01 2.18 0 .21.14.46.8.38A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  );
}

/* ------------------------------- reveal ----------------------------------- */

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-muted">{sub}</p>}
    </Reveal>
  );
}

/* --------------------------------- page ----------------------------------- */

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const GALLERY = [
  { src: hack0to100_1, caption: "locked in — code on both screens" },
  { src: hack0to100_2, caption: "team.exe — building together" },
  { src: hack0to100_3, caption: "0 to 100 — shipped under deadline" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* ------------------------------- header ------------------------------ */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-ink-950/90 shadow-[0_10px_36px_-16px_rgba(0,0,0,0.8)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-deep to-accent font-display text-sm font-extrabold text-white shadow-lg">
              GG
            </span>
            <span className="font-display text-base font-bold tracking-tight text-white">
              Guruprasad G
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-4">
            <a
              href={info.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-white sm:flex"
            >
              <GithubIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={info.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-white sm:flex"
            >
              <LinkedinIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={info.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-accent-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent md:inline-flex"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-paper lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-line bg-ink-950/95 px-4 py-3 backdrop-blur-md lg:hidden">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-white/5"
              >
                {n.label}
              </a>
            ))}
            <a
              href={info.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center gap-2 rounded-xl bg-accent-deep px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </nav>
        )}
      </header>

      {/* -------------------------------- hero ------------------------------- */}
      <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-accent-dark/25 via-transparent to-transparent" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to new opportunities
            </span>
            <h1 className="font-display mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Guruprasad G
            </h1>
            <p className="mt-4 bg-gradient-to-r from-accent to-gold bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
              {info.headline}
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-accent" />
                {info.title} at {info.company} · AI Champion
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" />
                Ballari, Karnataka, India
              </span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                View Projects <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn-ghost">
                Contact Me
              </a>
              <a
                href={info.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={info.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub — github.com/GuruPrasad403"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-white"
              >
                <GithubIcon />
              </a>
              <a
                href={info.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn — linkedin.com/in/guruprasad-g-react"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-white"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${info.email}`}
                aria-label={`Email — ${info.email}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </Reveal>

          <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 via-accent-deep/20 to-gold/25 blur-xl" />
              <img
                src={profilePhotoDataUri}
                alt="Guruprasad G"
                className="relative aspect-[4/5] w-full rounded-[2rem] border border-line object-cover shadow-2xl"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-ink-950/80 px-4 py-3 backdrop-blur-md">
                <p className="font-display text-sm font-bold text-white">
                  {info.title} · {info.company}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted">
                  <Sparkles className="h-3.5 w-3.5 text-gold" /> {info.leadership}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------- about ------------------------------ */}
      <section id="about" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading kicker="About" title="About Me" />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <Reveal className="card p-7 sm:p-9">
              <p className="text-base leading-[1.85] text-paper/90">{info.bio}</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">
                Stack of choice
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["React", "Node.js", "TypeScript", "MongoDB", "AEM", "GenAI tooling"].map(
                  (s) => (
                    <span key={s} className="chip !px-3.5 !py-1.5 !text-sm !text-paper">
                      {s}
                    </span>
                  )
                )}
              </div>
            </Reveal>
            <div className="grid gap-4">
              <Reveal className="card p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Current Role
                </p>
                <p className="font-display mt-2 text-lg font-bold text-white">{info.title}</p>
                <p className="mt-1 text-sm text-muted">{info.company}</p>
              </Reveal>
              <Reveal className="card p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Leadership
                </p>
                <p className="font-display mt-2 text-lg font-bold text-white">{info.leadership}</p>
                <p className="mt-1 text-sm text-muted">
                  Mentoring 30+ employees monthly on practical AI adoption.
                </p>
              </Reveal>
              <Reveal className="card p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Location
                </p>
                <p className="font-display mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                  <MapPin className="h-5 w-5 text-accent" /> {info.location}
                </p>
                <p className="mt-1 text-sm text-muted">Karnataka, India</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------- skills ----------------------------- */}
      <section id="skills" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            kicker="Skills"
            title="What I Work With"
            sub="The technologies I use every day to build enterprise web experiences and full-stack products."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {portfolioData.skills.map((group) => (
              <Reveal key={group.category} className="card p-7">
                <h3 className="font-display text-lg font-bold text-white">{group.category}</h3>
                <div className="mt-6 space-y-5">
                  {group.skills.map((s) => (
                    <div key={s.name}>
                      <div className="mb-1.5 flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-paper">{s.name}</span>
                        <span className="text-xs font-semibold text-accent">{s.level}%</span>
                      </div>
                      <div className="skill-track">
                        <div className="skill-fill" style={{ width: `${s.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted">
              Full toolbox
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {portfolioData.techStack.map((t) => (
                <span key={t} className="chip !px-3.5 !py-1.5 !text-sm">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------- experience ---------------------------- */}
      <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <SectionHeading kicker="Experience" title="My Journey So Far" />
          <div className="relative mt-14 space-y-8 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-line sm:before:left-[9px]">
            {portfolioData.experience.map((e) => (
              <Reveal key={e.id} className="relative pl-10 sm:pl-12">
                <span className="absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-[3px] border-accent bg-ink-950 sm:h-[19px] sm:w-[19px]" />
                <article className="card p-7 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{e.role}</h3>
                      <p className="mt-1 font-medium text-accent">{e.company}</p>
                    </div>
                    <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                      {e.period}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {e.achievements.map((a, i) => (
                      <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ projects ----------------------------- */}
      <section id="projects" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            kicker="Projects"
            title="Things I've Built"
            sub="Full-stack products and tools — from enterprise QA automation to AI-powered apps."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {portfolioData.projects.map((p) => (
              <Reveal key={p.id} className="card flex flex-col overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.longDescription}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.techStack.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-paper transition-colors hover:border-accent/60 hover:text-white"
                    >
                      <GithubIcon className="h-4 w-4" /> GitHub
                    </a>
                    {p.liveUrl && p.liveUrl !== "#" && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent"
                      >
                        <ExternalLink className="h-4 w-4" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* AEM production work */}
          <Reveal className="mt-14">
            <div className="text-center">
              <p className="section-kicker">At Indegene</p>
              <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                Production AEM Work
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
                Production AEM sites I build and maintain at Indegene:
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.aemProjects.map((a) => (
              <Reveal key={a.id} className="card p-6">
                {a.url ? (
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 font-display text-lg font-bold text-white transition-colors hover:text-accent"
                  >
                    {a.title}
                    <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ) : (
                  <h4 className="font-display text-lg font-bold text-white">{a.title}</h4>
                )}
                {a.domain && <p className="mt-1 text-xs font-medium text-accent">{a.domain}</p>}
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{a.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------- hackathons ---------------------------- */}
      <section id="hackathons" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            kicker="Hackathons"
            title="Built Under Deadline"
            sub="Hackathons where I shipped real products against the clock."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {portfolioData.education.hackathons.map((h) => (
              <Reveal key={h.id} className="card flex flex-col overflow-hidden">
                {h.image && (
                  <img
                    src={h.image}
                    alt={h.title}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold leading-snug text-white">
                    {h.title}
                  </h3>
                  <p className="mt-3 inline-flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                      <Trophy className="h-3.5 w-3.5" /> {h.result}
                    </span>
                    {h.prize && (
                      <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
                        {h.prize}
                      </span>
                    )}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                    <MapPin className="h-3.5 w-3.5" /> {h.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{h.description}</p>
                  <div className="mt-auto flex flex-wrap gap-4 pt-5">
                    {h.githubUrl && (
                      <a
                        href={h.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-white"
                      >
                        <GithubIcon className="h-4 w-4" /> GitHub
                      </a>
                    )}
                    {h.videoUrl && (
                      <a
                        href={h.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" /> Demo Video
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* gallery */}
          <Reveal className="mt-14 text-center">
            <h3 className="font-display text-2xl font-bold text-white">From the 0 to 100 Hackathon</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
              0 to 100 Online Global Hackathon — two developers, two laptops, one deadline:
            </p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {GALLERY.map((g) => (
              <Reveal key={g.caption} className="card overflow-hidden">
                <img
                  src={g.src}
                  alt={g.caption}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
                <p className="px-5 py-4 text-sm text-muted">{g.caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- certifications -------------------------- */}
      <section id="certifications" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading kicker="Certifications" title="Credentials & Awards" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {portfolioData.certifications.map((c) => (
              <Reveal key={c.id} className="card flex flex-col p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Award className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-lg font-bold leading-snug text-white">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {c.issuer} · {c.date}
                </p>
                {c.image && (
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="mt-5 max-h-80 w-full rounded-2xl border border-line object-contain"
                  />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ education ---------------------------- */}
      <section id="education" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <SectionHeading kicker="Education" title="Education" />
          <Reveal className="card mt-12 p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {portfolioData.education.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {portfolioData.education.institution}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                {portfolioData.education.period}
              </span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {portfolioData.education.concurrentWork}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {portfolioData.education.campusActivities}
            </p>
            <div className="mt-6 rounded-2xl border border-line bg-ink-800/60 px-5 py-4">
              <p className="text-sm leading-relaxed text-paper/90">
                Currently pursuing{" "}
                <span className="font-semibold text-white">MCA (2025–27)</span>
                {" — "}Bangalore University, VSIMS Bengaluru.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------- contact ----------------------------- */}
      <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <SectionHeading
            kicker="Contact"
            title="Get in Touch"
            sub="Fastest way to reach me: email or LinkedIn. I reply fast."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <Reveal className="card p-6">
              <a href={`mailto:${info.email}`} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Mail className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    Email
                  </span>
                  <span className="mt-1 block font-display text-base font-bold text-white">
                    {info.email}
                  </span>
                </span>
              </a>
            </Reveal>
            <Reveal className="card p-6">
              <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Phone className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    Phone
                  </span>
                  <span className="mt-1 block font-display text-base font-bold text-white">
                    {info.phone}
                  </span>
                </span>
              </a>
            </Reveal>
            <Reveal className="card p-6">
              <a
                href={info.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <GithubIcon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    GitHub
                  </span>
                  <span className="mt-1 block font-display text-base font-bold text-white">
                    github.com/GuruPrasad403
                  </span>
                </span>
              </a>
            </Reveal>
            <Reveal className="card p-6">
              <a
                href={info.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <LinkedinIcon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    LinkedIn
                  </span>
                  <span className="mt-1 block font-display text-base font-bold text-white">
                    linkedin.com/in/guruprasad-g-react
                  </span>
                </span>
              </a>
            </Reveal>
          </div>
          <Reveal className="mt-8 text-center">
            <a href={info.resumeUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <Download className="h-4 w-4" /> Download My Resume
            </a>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------- footer ----------------------------- */}
      <footer className="border-t border-line bg-ink-900/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-deep to-accent font-display text-sm font-extrabold text-white">
              GG
            </span>
            <span className="font-display text-base font-bold text-white">Guruprasad G</span>
          </a>
          <p className="text-sm text-muted">
            {info.title} · {info.company} · {info.location}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={info.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={info.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${info.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
          <p className="text-xs text-muted/70">© 2026 Guruprasad G. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
