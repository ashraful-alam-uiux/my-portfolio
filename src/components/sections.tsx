"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Languages,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  experience,
  process as processSteps,
  profile,
  projects,
  services,
  skillGroups,
  stats,
} from "@/lib/data";
import { ProjectMockup } from "./mockups";
import { LineReveal, Reveal, SectionHeading } from "./ui";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-canvas/75 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <a
          href="#top"
          className="font-display text-base font-bold tracking-tight"
          aria-label="Ashraful Alam — back to top"
        >
          ASHRAFUL<span className="text-accent">.</span>
          <span className="ml-2 hidden font-mono text-[10px] font-normal tracking-[0.25em] text-muted uppercase sm:inline">
            UI/UX Designer
          </span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
        >
          Let&apos;s talk
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </a>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[11px] tracking-[0.2em] uppercase">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
            {profile.availability}
          </p>
        </Reveal>

        <h1 className="font-display mt-8 text-[15vw] leading-[0.92] font-bold tracking-[-0.03em] uppercase sm:text-[11vw] lg:text-[9.5rem]">
          <LineReveal delay={0.05}>UI/UX</LineReveal>
          <LineReveal delay={0.15}>
            <span className="text-outline">Designer</span>
            <span className="text-accent">.</span>
          </LineReveal>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="max-w-2xl text-xl leading-relaxed text-balance text-ink/90 sm:text-2xl">
              I&apos;m <strong className="font-semibold">{profile.name}</strong> —{" "}
              {profile.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.2} className="lg:col-span-5">
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-black transition-transform hover:scale-[1.03]"
              >
                See selected work
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden
                />
              </a>
              <a
                href={profile.links.upwork}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                Hire me on Upwork
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.25}>
          <dl className="mt-16 grid grid-cols-2 border-t border-line lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border-b border-line px-1 py-6 pr-4 lg:border-b-0"
              >
                <dt className="order-2 mt-1 block text-sm text-muted">{stat.label}</dt>
                <dd className="font-display order-1 text-4xl font-bold tracking-tight">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-8 flex items-center justify-between font-mono text-[11px] tracking-[0.3em] text-muted uppercase">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
            Dhaka, BD
          </span>
          <span aria-hidden>Scroll ↓</span>
          <span className="hidden sm:inline">Portfolio © 2026</span>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [
    "E-commerce",
    "Landing Pages",
    "Mobile Apps",
    "Figma",
    "Wireframing",
    "Prototyping",
    "User Research",
    "Brand Design",
  ];
  const row = [...items, ...items];
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-line bg-surface py-4 select-none"
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="font-display flex items-center gap-8 text-lg font-semibold tracking-wide whitespace-nowrap uppercase"
              >
                {item}
                <Sparkles className="h-4 w-4 text-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="work-heading">
          <SectionHeading
            index="01"
            label="Selected Work"
            title={
              <>
                Work that moves <span className="text-accent">people</span> to act.
              </>
            }
          />
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.index} delay={(i % 2) * 0.12}>
              <article className="group h-full overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-white/25">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0e0e10] p-5 sm:p-7">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(600px circle at 50% 0%, ${project.accent}26, transparent 65%)`,
                    }}
                  />
                  <div className="relative h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <ProjectMockup project={project} />
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.25em] text-muted uppercase">
                    <span>
                      {project.index} — {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-bold tracking-tight">
                    {project.title}
                  </h3>

                  <dl className="mt-5 space-y-3 text-[15px] leading-relaxed text-muted">
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.25em] text-accent uppercase">
                        Problem
                      </dt>
                      <dd className="mt-1">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.25em] text-accent uppercase">
                        Process
                      </dt>
                      <dd className="mt-1">{project.process}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.25em] text-accent uppercase">
                        Outcome
                      </dt>
                      <dd className="mt-1 text-ink/85">{project.outcome}</dd>
                    </div>
                  </dl>

                  <ul aria-label="Tools used" className="mt-6 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[11px] tracking-wide text-muted"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>

                  {project.designFile && (
                    <a
                      href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/projects/${project.designFile}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
                    >
                      View full design
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-t border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="services-heading">
          <SectionHeading
            index="02"
            label="Services"
            title={
              <>
                What I can do <span className="text-outline">for your product</span>
              </>
            }
          />
        </div>

        <div className="mt-14">
          {services.map((service) => (
            <Reveal key={service.index}>
              <article className="group grid gap-4 border-t border-line py-8 transition-colors last:border-b hover:bg-surface/60 sm:grid-cols-12 sm:items-baseline sm:px-4">
                <span className="font-mono text-sm text-accent sm:col-span-1">
                  {service.index}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:col-span-4 sm:text-3xl">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-muted sm:col-span-4">
                  {service.description}
                </p>
                <ul
                  aria-label={`${service.title} includes`}
                  className="flex flex-wrap gap-2 sm:col-span-3 sm:justify-end"
                >
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-24">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.3em] text-accent uppercase">
              How I work
            </p>
          </Reveal>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.step} className="bg-canvas p-7">
                <Reveal delay={i * 0.1}>
                  <span className="font-display text-5xl font-bold text-outline">
                    {step.step}
                  </span>
                  <h3 className="font-display mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-t border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="experience-heading">
          <SectionHeading
            index="03"
            label="Experience"
            title={
              <>
                Agency, e-commerce <span className="text-accent">&amp;</span> freelance.
              </>
            }
          />
        </div>

        <ol className="relative mt-16 space-y-0 border-l border-line pl-8 sm:ml-4">
          {experience.map((job) => (
            <li key={`${job.company}-${job.role}`} className="relative pb-12 last:pb-0">
              <span
                aria-hidden
                className={`absolute top-2 -left-[37px] h-3 w-3 rounded-full border-2 border-canvas ${
                  job.current ? "bg-accent" : "bg-muted"
                }`}
              />
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.25em] text-muted uppercase">
                  {job.period}
                  {job.current && <span className="ml-3 text-accent">● Current</span>}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  {job.role}
                  <span className="text-muted"> — {job.company}</span>
                </h3>
                <p className="mt-2.5 max-w-2xl leading-relaxed text-muted">{job.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-line bg-surface p-7">
                <h3 className="font-mono text-xs tracking-[0.3em] text-accent uppercase">
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-canvas px-3.5 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const facts = [
    {
      icon: GraduationCap,
      label: "Education",
      value: "BBA in Accounting — Govt. Bangla College (Dhaka Central University), studying since 2024",
    },
    {
      icon: Briefcase,
      label: "Currently",
      value: "UX/UI Designer at Splice Marketing, plus freelance UI/UX on Upwork",
    },
    {
      icon: Languages,
      label: "Languages",
      value: "Bangla (native) · English (conversational)",
    },
    {
      icon: MapPin,
      label: "Based in",
      value: "Farmgate, Dhaka, Bangladesh — working with clients remotely",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="about-heading">
          <SectionHeading
            index="04"
            label="About"
            title={
              <>
                Design that serves <span className="text-accent">both sides</span> —
                client &amp; user.
              </>
            }
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I&apos;m a UI/UX designer focused on{" "}
                <strong className="font-semibold text-ink">
                  e-commerce and brand landing page design
                </strong>
                . I turn user needs and business goals into interfaces that look
                good and work well, using Figma and Adobe XD.
              </p>
              <p>
                My work covers the full journey — user research, wireframes, user
                flows, visual design, and prototyping for websites and mobile
                apps. Strong problem-solving and a learning-focused attitude to
                feedback keep every project clear, consistent, and easy to use.
              </p>
              <p>
                Alongside design, I&apos;m studying for a BBA in Accounting —
                which means I think about conversion and business outcomes, not
                just pixels.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-line bg-surface p-6">
                  <fact.icon className="h-6 w-6 text-accent" aria-hidden />
                  <h3 className="mt-4 font-mono text-[11px] tracking-[0.3em] text-muted uppercase">
                    {fact.label}
                  </h3>
                  <p className="mt-2 leading-relaxed">{fact.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const channels = [
    { label: "LinkedIn", note: "Connect & message me", href: profile.links.linkedin },
    { label: "Upwork", note: "Hire me for freelance UI/UX", href: profile.links.upwork },
    { label: "GitHub", note: "See my code & this site", href: profile.links.github },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden border-t border-line py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.3em] text-accent uppercase">
            05 / Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display mx-auto mt-6 max-w-4xl text-5xl leading-[0.95] font-bold tracking-tight text-balance uppercase sm:text-7xl"
          >
            Let&apos;s build something people{" "}
            <span className="text-accent">love to use</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Have a landing page, store, or app that needs to convert better?
            I&apos;m open to freelance projects and UI/UX opportunities.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 text-left sm:grid-cols-3">
          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 0.1}>
              <a
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent"
                aria-label={`${channel.label} — ${channel.note} (opens in a new tab)`}
              >
                <span className="flex items-start justify-between">
                  <span className="font-display text-2xl font-bold">{channel.label}</span>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </span>
                <span className="mt-8 text-sm text-muted">{channel.note}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 font-mono text-[11px] tracking-[0.25em] text-muted uppercase sm:flex-row sm:px-8">
        <p>© 2026 Md. Ashraful Alam</p>
        <p>Designed in Figma · Built with Next.js</p>
        <a href="#top" className="transition-colors hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
