import type { FormEvent, ReactNode } from 'react';
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Download,
  Github,
  GraduationCap,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MoonStar,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sparkles as SparkleIcon,
  SunMedium,
  X,
} from 'lucide-react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { profile, type PortfolioProfile, type Project } from './data/profile';

const roleSequence = ['Java Full Stack Developer', 'Software Engineer', 'Backend Developer', 'Frontend Developer', 'Problem Solver'];

const sectionMotion = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage data={profile} />} />
      <Route path="*" element={<Custom404 />} />
    </Routes>
  );
}

function PortfolioPage({ data }: { data: PortfolioProfile }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [backToTopVisible, setBackToTopVisible] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [search, setSearch] = useState('');
  const [projectCategory, setProjectCategory] = useState<'All' | Project['category']>('All');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formError, setFormError] = useState('');
  const [bootDone, setBootDone] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
    const storedTheme = window.localStorage.getItem('portfolio-theme');
    setTheme(storedTheme === 'light' ? 'light' : 'dark');
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [mounted, theme]);

  useEffect(() => {
    const onScroll = () => setBackToTopVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setBootDone(true), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roleSequence.length), 2200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useLayoutEffect(() => {
    const titles = document.querySelectorAll('[data-hero-letter]');
    gsap.fromTo(
      titles,
      { opacity: 0, y: 36, rotateX: 50, filter: 'blur(10px)' },
      { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', duration: 0.95, stagger: 0.028, ease: 'power4.out' },
    );
  }, []);

  const activeProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return data.projects.filter((project) => {
      const matchesCategory = projectCategory === 'All' || project.category === projectCategory;
      const haystack = [project.title, project.summary, project.challenge, project.technologies.join(' '), project.features.join(' ')].join(' ').toLowerCase();
      const matchesSearch = !query || haystack.includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [data.projects, projectCategory, search]);

  const stats = useMemo(
    () => [
      { label: 'Projects Completed', value: data.projects.length, icon: BriefcaseBusiness },
      { label: 'Technologies Known', value: new Set(data.skills.flatMap((group) => group.items.map((item) => item.name))).size, icon: Layers3 },
      { label: 'Certifications Earned', value: data.certifications.length, icon: Award },
      { label: 'Experience Highlights', value: data.experience.length, icon: BadgeCheck },
    ],
    [data],
  );

  const socials = [
    { icon: Linkedin, href: data.linkedin, label: 'LinkedIn' },
    { icon: Instagram, href: data.instagram, label: 'Instagram' },
    { icon: Mail, href: `mailto:${data.email}`, label: 'Email' },
    { icon: Phone, href: `tel:${data.phone}`, label: 'Phone' },
  ];

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Education', '#education'],
    ['Certifications', '#certifications'],
    ['Resume', '#resume'],
    ['Contact', '#contact'],
  ];

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setFormStatus('sending');
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const message = String(form.get('message') || '').trim();

    if (!name || !email || !message) {
      setFormError('Please complete name, email, and message.');
      setFormStatus('idle');
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
    try {
      if (endpoint) {
        await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
      } else {
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
      }
      (event.currentTarget as HTMLFormElement).reset();
      setFormStatus('sent');
      window.setTimeout(() => setFormStatus('idle'), 3500);
    } catch {
      setFormError('Unable to send right now. Use the email link in the contact section.');
      setFormStatus('idle');
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <div className="pointer-events-none absolute inset-0 bg-aurora-gradient" />
      <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="noisy-overlay" />
      <MouseGlow mounted={mounted} />
      <BackgroundOrbs />

      <AnimatePresence mode="wait">
        {!bootDone ? (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black"
          >
            <div className="glass-panel-strong aurora-border rounded-[2rem] px-8 py-7 text-center shadow-glow">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5">
                <SparkleIcon className="h-8 w-8 text-orange-300" />
              </div>
              <p className="font-display text-2xl tracking-[0.24em] text-white">PRAVEEN</p>
              <p className="mt-2 text-sm text-white/60">Loading premium portfolio</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#hero" className="group flex items-center gap-3 focus-ring" aria-label="Back to top">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-purple-500 to-cyan-400 text-black shadow-glow">
              <span className="font-display text-lg font-black">PK</span>
            </div>
            <div>
              <p className="font-display text-sm tracking-[0.32em] text-white/75">PRAVEEN</p>
              <p className="text-xs text-white/45">Java Full Stack Developer</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="text-sm text-white/65 transition hover:text-white focus-ring">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-white/90 transition hover:scale-105 focus-ring"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((open) => !open)}
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full lg:hidden focus-ring"
              aria-label="Open mobile navigation"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileNavOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-white/10 bg-black/70 lg:hidden"
            >
              <div className="mx-auto grid max-w-7xl gap-3 px-4 py-4 sm:px-6">
                {nav.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMobileNavOpen(false)}
                    className="glass-panel rounded-2xl px-4 py-3 text-sm text-white/80 focus-ring"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        <section id="hero" className="relative overflow-hidden">
          <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.34em] text-white/75 backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(34,197,94,0.8)]" />
                Available for hire
              </div>
              <h1 className="font-display text-5xl font-bold leading-[0.92] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {splitLetters(data.name)}
              </h1>
              <div className="mt-6 flex items-center gap-3 text-lg text-white/78 sm:text-xl">
                <span className="font-medium text-white/55">Currently focused on</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleSequence[roleIndex]}
                    initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45 }}
                    className="text-gradient font-display font-bold"
                  >
                    {roleSequence[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">{data.headline}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] focus-ring">
                  <span>{data.cta.primary}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href={data.resumeUrl} download className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/10 focus-ring">
                  <Download className="h-4 w-4" />
                  {data.cta.secondary}
                </a>
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 px-6 py-3 text-sm font-semibold text-white/78 transition hover:border-white/25 hover:bg-white/5 focus-ring">
                  <Send className="h-4 w-4" />
                  {data.cta.primary}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {['Java', 'Spring Boot', 'MySQL', 'JavaScript', 'Responsive UI'].map((chip) => (
                  <span key={chip} className="glass-panel rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative mx-auto flex w-full max-w-xl justify-center"
            >
              <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-orange-500/20 via-purple-500/10 to-cyan-400/15 blur-3xl" />
              <div className="glass-panel-strong aurora-border relative w-full overflow-hidden rounded-[2.5rem] p-4 shadow-glow">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)]" />
                <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#060606] p-5">
                    <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,122,24,0.14),transparent_35%,rgba(129,71,255,0.14),transparent_70%,rgba(34,211,238,0.12))]" />
                    <div className="relative flex h-full flex-col justify-between gap-6">
                      <div className="flex items-center gap-4">
                        <div className="relative h-28 w-28 overflow-hidden rounded-[1.75rem] border border-white/12 bg-[linear-gradient(135deg,#ff7a18,#8147ff,#22d3ee)] p-[2px] shadow-glow">
                          <div className="flex h-full w-full items-center justify-center rounded-[1.6rem] bg-[#0a0a0a]">
                            <img src="/avatar.svg" alt={`${data.name} profile avatar`} className="h-full w-full object-cover" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm uppercase tracking-[0.3em] text-white/45">Profile</p>
                          <p className="mt-1 text-2xl font-bold text-white">{data.name}</p>
                          <p className="text-white/70">{data.location}</p>
                        </div>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <GlassStat label="Projects" value={String(data.projects.length)} />
                        <GlassStat label="Certifications" value={String(data.certifications.length)} />
                        <GlassStat label="Languages" value={String(data.languages.length)} />
                        <GlassStat label="Experience" value={String(data.experience.length)} />
                      </div>
                    </div>
                  </div>
                  <div className="relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-white/10 bg-[#07080e]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,122,24,0.18),transparent_34%),radial-gradient(circle_at_50%_50%,rgba(129,71,255,0.16),transparent_50%),radial-gradient(circle_at_50%_65%,rgba(34,211,238,0.14),transparent_48%)]" />
                    <motion.div
                      className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-orange-400/70 via-purple-500/55 to-cyan-300/60 blur-3xl"
                      animate={{ scale: [1, 1.15, 1], rotate: [0, 12, 0] }}
                      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="absolute inset-8 rounded-[2rem] border border-white/10 bg-white/4 backdrop-blur-sm"
                      animate={{ rotate: [0, 1.3, 0], y: [0, -6, 0] }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <div className="flex h-full flex-col justify-between p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.26em] text-white/65">
                            <SparkleIcon className="h-4 w-4 text-orange-300" />
                            Premium build
                          </div>
                          <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-emerald-200">
                            Recruiter ready
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {['Java', 'Spring Boot', 'MySQL', 'CRUD', 'React', 'Tailwind'].map((item, index) => (
                            <motion.div
                              key={item}
                              className="rounded-3xl border border-white/10 bg-black/25 p-4"
                              animate={{ y: [0, index % 2 === 0 ? -10 : 10, 0] }}
                              transition={{ duration: 4.5 + index, repeat: Infinity, ease: 'easeInOut' }}
                            >
                              <div className="mb-3 h-2 w-10 rounded-full bg-gradient-to-r from-orange-400 via-purple-500 to-cyan-300" />
                              <p className="text-sm font-semibold text-white">{item}</p>
                              <p className="mt-2 text-xs leading-6 text-white/50">Animated showcase tile</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                    <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                      {['Java', 'Spring Boot', 'MySQL', 'CRUD', 'Responsive UI'].map((item) => (
                        <span key={item} className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/70 backdrop-blur">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <FloatingTechCloud />
            </motion.div>
          </div>
        </section>

        <Section id="about" title="About" eyebrow="Career story">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <motion.div variants={sectionMotion} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }} className="glass-panel-strong aurora-border rounded-[2rem] p-6 sm:p-8">
              <p className="text-lg leading-8 text-white/78">{data.about}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {data.strengths.map((strength) => (
                  <div key={strength} className="glass-panel rounded-2xl px-4 py-4 text-sm text-white/78">
                    <ShieldCheck className="mb-3 h-5 w-5 text-cyan-300" />
                    {strength}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={sectionMotion} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: 0.1 }} className="glass-panel rounded-[2rem] p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3 text-white/80">
                <BookOpen className="h-5 w-5 text-orange-300" />
                <h3 className="font-display text-2xl">Career Timeline</h3>
              </div>
              <div className="space-y-5 border-l border-white/10 pl-5">
                <Timeline title="Computer Science Graduate" period="2021 - 2025" detail="B.Tech at Annamacharya Institute of Technology & Sciences, Kadapa" />
                <Timeline title="Java Full Stack Trainee" period="Jul 2025 - Jan 2026" detail="TAP Academy, Bangalore" />
                <Timeline title="Web Developer Intern" period="Jan 2024 - Apr 2024" detail="Brain O Vision, Hyderabad" />
              </div>
            </motion.div>
          </div>
        </Section>

        <Section id="skills" title="Skills" eyebrow="Technical stack">
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {data.skills.map((group, index) => (
              <motion.article
                key={group.title}
                variants={sectionMotion}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.06 }}
                className="glass-panel-strong aurora-border rounded-[1.75rem] p-5"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl text-white">{group.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/58">{group.description}</p>
                  </div>
                  <SparkleIcon className="h-5 w-5 text-orange-300" />
                </div>
                <div className="space-y-4">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="rounded-2xl border border-white/8 bg-white/4 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex items-center gap-2 text-sm font-semibold text-white">
                          <span className="text-lg">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-xs uppercase tracking-[0.26em] text-white/45">{skill.weight}%</span>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.weight}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-orange-400 via-purple-500 to-cyan-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects" eyebrow="Selected work">
          <div className="mb-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <label className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3">
              <Search className="h-5 w-5 text-white/55" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects, features, or technologies"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/35 outline-none"
              />
            </label>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {(['All', 'Java', 'Web', 'ML'] as const).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setProjectCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm transition focus-ring ${projectCategory === category ? 'bg-white text-black' : 'glass-panel text-white/75 hover:text-white'}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {activeProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project.title}
                  variants={sectionMotion}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  className="group glass-panel-strong aurora-border overflow-hidden rounded-[2rem] p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-white/50">{project.category}</span>
                      <h3 className="mt-4 font-display text-2xl text-white">{project.title}</h3>
                      {project.period ? <p className="mt-1 text-sm text-white/45">{project.period}</p> : null}
                    </div>
                    <Layers3 className="h-6 w-6 text-orange-300 transition duration-300 group-hover:rotate-12 group-hover:scale-110" />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/70">{project.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/70">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/38">Features</p>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-white/72">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/38">Challenge solved</p>
                      <p className="mt-3 text-sm leading-7 text-white/72">{project.challenge}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </Section>

        <Section id="experience" title="Experience" eyebrow="Professional timeline">
          <div className="grid gap-5">
            {data.experience.map((item, index) => (
              <motion.article
                key={item.title}
                variants={sectionMotion}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.05 }}
                className="glass-panel-strong rounded-[2rem] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-white">{item.title}</h3>
                    <p className="mt-1 text-white/58">{item.organization}</p>
                  </div>
                  <span className="inline-flex w-fit rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.26em] text-white/55">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-6 grid gap-3 md:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 rounded-2xl border border-white/8 bg-white/4 p-4 text-sm leading-7 text-white/74">
                      <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education" eyebrow="Academic timeline">
          <div className="grid gap-5 lg:grid-cols-2">
            {data.education.map((item, index) => (
              <motion.article
                key={item.title}
                variants={sectionMotion}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.05 }}
                className="glass-panel rounded-[2rem] p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl text-white">{item.title}</h3>
                    <p className="mt-1 text-white/55">{item.organization}</p>
                  </div>
                  <GraduationCap className="h-6 w-6 text-orange-300" />
                </div>
                <p className="mt-4 text-sm uppercase tracking-[0.28em] text-white/42">{item.period}</p>
                <div className="mt-6 space-y-3">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="rounded-2xl border border-white/8 bg-black/20 p-4 text-sm text-white/75">
                      {highlight}
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="certifications" title="Certifications" eyebrow="Credentials">
          <div className="grid gap-5 lg:grid-cols-3">
            {data.certifications.map((certification, index) => (
              <motion.article
                key={certification.name}
                variants={sectionMotion}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.05 }}
                className="glass-panel-strong aurora-border rounded-[1.75rem] p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/40">Certification</p>
                    <h3 className="mt-3 font-display text-2xl text-white">{certification.name}</h3>
                  </div>
                  <Award className="h-6 w-6 text-cyan-300" />
                </div>
                <p className="mt-5 text-sm text-white/65">{certification.provider}</p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.28em] text-white/60">
                  <BadgeCheck className="h-4 w-4 text-emerald-300" />
                  Verified from resume
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="achievements" title="Achievements" eyebrow="Impact snapshot">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.article
                  key={stat.label}
                  variants={sectionMotion}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.04 }}
                  className="glass-panel-strong aurora-border rounded-[1.75rem] p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-white/42">{stat.label}</p>
                      <motion.p initial={{ scale: 0.85, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mt-4 font-display text-5xl text-white">
                        {stat.value}
                      </motion.p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-orange-300">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Section>

        <Section id="github" title="GitHub" eyebrow="Integration">
          <div className="glass-panel-strong aurora-border rounded-[2rem] p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-3xl text-white">GitHub profile integration is ready for your URL.</h3>
                <p className="mt-3 text-white/70">
                  The portfolio is wired for live repository stats, contributions, and popular-language summaries once a GitHub profile is supplied in the data file.
                </p>
              </div>
              <a href={data.github || '#contact'} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black focus-ring">
                <Github className="h-4 w-4" />
                Connect GitHub
              </a>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {['Contribution graph', 'Repository statistics', 'Latest repositories'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/4 p-4 text-sm text-white/72">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="resume" title="Resume" eyebrow="Document preview">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
            <div className="glass-panel-strong aurora-border rounded-[2rem] p-6 sm:p-8">
              <h3 className="font-display text-3xl text-white">Interactive resume viewer</h3>
              <p className="mt-4 text-white/68">
                Preview the uploaded resume directly in the portfolio and download the original PDF without leaving the page.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={data.resumeUrl} download className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black focus-ring">
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <a href={data.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white focus-ring">
                  <ArrowUpRight className="h-4 w-4" />
                  Open PDF
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/25">
              <iframe title="Resume preview" src={data.resumeUrl} className="h-[36rem] w-full" />
            </div>
          </div>
        </Section>

        <Section id="contact" title="Contact" eyebrow="Let’s talk">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="glass-panel-strong aurora-border rounded-[2rem] p-6 sm:p-8">
              <h3 className="font-display text-3xl text-white">Reach out directly</h3>
              <p className="mt-4 text-white/68">Recruiters and hiring teams can use any of the links below, or send a message through the form.</p>
              <div className="mt-6 space-y-4">
                <ContactLink icon={Mail} label="Email" value={data.email} href={`mailto:${data.email}`} />
                <ContactLink icon={Linkedin} label="LinkedIn" value={data.linkedin.replace('https://', '')} href={data.linkedin} />
                <ContactLink icon={Github} label="GitHub" value={data.github || 'Not linked yet'} href={data.github || '#github'} />
                <ContactLink icon={Instagram} label="Instagram" value={data.instagram.replace('https://www.', '').replace('https://', '')} href={data.instagram} />
                <ContactLink icon={Phone} label="Phone" value={data.phone} href={`tel:${data.phone}`} />
              </div>
            </div>

            <form onSubmit={submitContact} className="glass-panel-strong aurora-border rounded-[2rem] p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name" name="name" placeholder="Enter your name" />
                <Field label="Your email" name="email" type="email" placeholder="you@company.com" />
              </div>
              <div className="mt-4">
                <label className="mb-2 block text-sm text-white/68" htmlFor="message">
                  Message
                </label>
                <textarea id="message" name="message" rows={7} placeholder="Tell me about the role, project, or opportunity." className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/25 focus:bg-white/8" />
              </div>
              {formError ? <p className="mt-4 text-sm text-rose-300">{formError}</p> : null}
              {formStatus === 'sent' ? <p className="mt-4 text-sm text-emerald-300">Message sent. If email service is not configured, your mail app was opened with a prefilled draft.</p> : null}
              <button type="submit" disabled={formStatus === 'sending'} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 focus-ring">
                <Send className="h-4 w-4" />
                {formStatus === 'sending' ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </div>
        </Section>
      </main>

      <FloatingSocialDock socials={socials} />

      <footer className="relative z-10 border-t border-white/10 bg-black/65">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="text-sm text-white/52">© {new Date().getFullYear()} {data.name}. Built with React, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Three.js.</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/62">
            <span>{data.location}</span>
            <span>•</span>
            <a href={`mailto:${data.email}`} className="focus-ring hover:text-white">
              {data.email}
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {backToTopVisible ? (
          <motion.button
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 flex h-13 items-center gap-2 rounded-full border border-white/12 bg-black/75 px-4 py-3 text-sm text-white shadow-glow backdrop-blur-xl focus-ring"
          >
            <ArrowUpRight className="h-4 w-4 rotate-[-45deg]" />
            Back to top
          </motion.button>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={sectionMotion} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65 }} className="mb-8">
        <p className="mb-3 text-xs uppercase tracking-[0.38em] text-white/42">{eyebrow}</p>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}

function MouseGlow({ mounted }: { mounted: boolean }) {
  return (
    <div
      className={`mask-glow pointer-events-none fixed inset-0 z-[1] transition-opacity duration-500 ${mounted ? 'opacity-100' : 'opacity-0'}`}
      style={{
        background:
          'radial-gradient(circle 420px at var(--pointer-x, 50%) var(--pointer-y, 40%), rgba(255, 122, 24, 0.12), transparent 44%), radial-gradient(circle 280px at calc(var(--pointer-x, 50%) + 120px) calc(var(--pointer-y, 40%) + 70px), rgba(34, 211, 238, 0.1), transparent 38%)',
      }}
    />
  );
}

function BackgroundOrbs() {
  return (
    <>
      <motion.div className="pointer-events-none absolute left-[-8rem] top-[-8rem] h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" animate={{ x: [0, 40, 0], y: [0, 18, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="pointer-events-none absolute right-[-6rem] top-[18rem] h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" animate={{ x: [0, -24, 0], y: [0, -24, 0] }} transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="pointer-events-none absolute bottom-[18rem] left-[36%] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" animate={{ x: [0, 26, 0], y: [0, 16, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
    </>
  );
}

function FloatingTechCloud() {
  const items = ['Java', 'Spring Boot', 'MySQL', 'JavaScript', 'REST APIs', 'CRUD', 'HTML5', 'CSS3'];
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block">
      {items.map((item, index) => {
        const top = [10, 18, 12, 24, 68, 76, 56, 22][index];
        const left = [0, 78, 62, 16, 4, 80, 42, 55][index];
        return (
          <motion.span
            key={item}
            className="glass-panel absolute rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/75"
            style={{ top: `${top}%`, left: `${left}%` }}
            animate={{ y: [0, -10, 0], x: [0, 8, 0] }}
            transition={{ duration: 6 + index, repeat: Infinity, ease: 'easeInOut' }}
          >
            {item}
          </motion.span>
        );
      })}
    </div>
  );
}

function GlassStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.28em] text-white/45">{label}</p>
      <p className="mt-3 font-display text-3xl text-white">{value}</p>
    </div>
  );
}

function Timeline({ title, period, detail }: { title: string; period: string; detail: string }) {
  return (
    <div className="relative pl-6 before:absolute before:left-[-9px] before:top-2 before:h-4 before:w-4 before:rounded-full before:border before:border-white/20 before:bg-gradient-to-br before:from-orange-400 before:to-cyan-300">
      <p className="text-sm uppercase tracking-[0.28em] text-white/40">{period}</p>
      <h3 className="mt-2 font-display text-2xl text-white">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-white/66">{detail}</p>
    </div>
  );
}

function ContactLink({ icon: Icon, label, value, href }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href: string }) {
  return (
    <a href={href} className="glass-panel flex items-center gap-4 rounded-2xl px-4 py-4 transition hover:bg-white/10 focus-ring">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8 text-orange-300">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-xs uppercase tracking-[0.28em] text-white/38">{label}</span>
        <span className="block text-sm text-white/82">{value}</span>
      </span>
      <ArrowUpRight className="ml-auto h-4 w-4 text-white/35" />
    </a>
  );
}

function Field({ label, name, type = 'text', placeholder }: { label: string; name: string; type?: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-white/68">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/25 focus:bg-white/8"
      />
    </label>
  );
}

function FloatingSocialDock({ socials }: { socials: Array<{ icon: React.ComponentType<{ className?: string }>; href: string; label: string }> }) {
  return (
    <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/12 bg-black/70 px-3 py-2 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:translate-x-0 sm:flex-col sm:rounded-[2rem] sm:px-2 sm:py-3">
      {socials.map(({ icon: Icon, href, label }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white focus-ring">
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

function splitLetters(text: string) {
  return text.split('').map((letter, index) => (
    <span key={`${letter}-${index}`} data-hero-letter className={letter === ' ' ? 'inline-block w-[0.42em]' : 'inline-block'}>
      {letter}
    </span>
  ));
}

function Custom404() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 text-center">
      <div className="pointer-events-none absolute inset-0 bg-aurora-gradient" />
      <div className="glass-panel-strong aurora-border relative max-w-xl rounded-[2rem] p-8">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">404</p>
        <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl">This page does not exist.</h1>
        <p className="mt-4 text-white/68">Return to the portfolio home or download the resume directly.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black focus-ring">
            Go home
          </Link>
          <a href={profile.resumeUrl} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white focus-ring">
            Open resume
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default App;