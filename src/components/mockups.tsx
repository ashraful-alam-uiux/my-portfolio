import { useEffect, useState } from "react";
import type { Project } from "@/lib/data";

/**
 * Intentional CSS/SVG interface mockups — no stock photos, no fake
 * screenshots. Each variant sketches the kind of interface designed.
 */

function Bar({
  w,
  className = "bg-white/25",
  h = "h-1.5",
}: {
  w: string;
  className?: string;
  h?: string;
}) {
  return <div className={`${h} ${w} rounded-full ${className}`} aria-hidden />;
}

function BrowserChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#17171a] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="ml-3 h-3.5 flex-1 rounded bg-white/10" />
      </div>
      <div className="flex-1 p-4">{children}</div>
    </div>
  );
}

function DesignPreview({
  accent,
  file,
  label,
  alt,
  durationClass,
}: {
  accent: string;
  file: string;
  label: string;
  alt: string;
  durationClass: string;
}) {
  const src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/projects/${file}`;
  return (
    <a
      href={src}
      target="_blank"
      rel="noreferrer"
      aria-label={`View the full design: ${alt}`}
      className="block h-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#17171a] shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 flex h-3.5 flex-1 items-center rounded bg-white/10 px-2 font-mono text-[8px] tracking-wider text-white/50">
            {label}
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[8px] font-bold text-black"
            style={{ background: accent }}
          >
            FULL DESIGN ↗
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          {/* Full-length design export from Adobe XD. Hovering the card
              slowly scrolls through the whole page; clicking opens the
              full-size image. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className={`absolute top-0 left-0 w-full transition-transform ${durationClass} ease-linear group-hover:-translate-y-[calc(100%-150px)] motion-reduce:transition-none sm:group-hover:-translate-y-[calc(100%-285px)]`}
            loading="lazy"
          />
          <span className="absolute right-2 bottom-2 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[9px] tracking-wider text-white/85 uppercase backdrop-blur">
            Hover to scroll
          </span>
        </div>
      </div>
    </a>
  );
}

function LandingMockup({ accent }: { accent: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const slides = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
    (n) => `${base}/projects/speak-sections/${n}.jpg`,
  );
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      2600,
    );
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <a
      href={`${base}/projects/speak-like-a-ceo.jpg?v=hd2`}
      target="_blank"
      rel="noreferrer"
      aria-label="View the full Speak Like a CEO landing page design"
      className="block h-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#17171a] shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 flex h-3.5 flex-1 items-center rounded bg-white/10 px-2 font-mono text-[8px] tracking-wider text-white/50">
            speak-like-a-ceo — landing page
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[8px] font-bold text-black"
            style={{ background: accent }}
          >
            FULL DESIGN ↗
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden bg-black">
          {slides.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={
                i === 0
                  ? "Speak Like a CEO — brand landing page design by Md. Ashraful Alam"
                  : ""
              }
              aria-hidden={i !== 0}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                i === active
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
          <span className="absolute right-2 bottom-2 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[9px] tracking-wider text-white/85 uppercase backdrop-blur">
            {active + 1} / {slides.length}
          </span>
          <span className="absolute bottom-2 left-2 flex gap-1" aria-hidden>
            {slides.map((src, i) => (
              <span
                key={src}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? "w-4" : "w-1.5 bg-white/40"
                }`}
                style={i === active ? { background: accent } : undefined}
              />
            ))}
          </span>
        </div>
      </div>
    </a>
  );
}

function CommerceMockup({ accent }: { accent: string }) {
  const tiles = ["#1e293b", "#312e2b", "#1c2b26", "#2b2135", "#26221a", "#1a2634"];
  return (
    <BrowserChrome>
      <div className="flex items-center justify-between" aria-hidden>
        <Bar w="w-12" className="bg-white/70" h="h-2" />
        <div className="flex h-5 w-32 items-center rounded-full border border-white/15 px-2">
          <Bar w="w-10" />
        </div>
        <span
          className="flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-black"
          style={{ background: accent }}
        >
          3
        </span>
      </div>
      <div className="mt-4 flex gap-1.5" aria-hidden>
        {["All", "New", "Sale", "Best"].map((t, i) => (
          <span
            key={t}
            className={`rounded-full px-2.5 py-1 text-[8px] font-semibold ${
              i === 0 ? "text-black" : "border border-white/15 text-white/60"
            }`}
            style={i === 0 ? { background: accent } : undefined}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5" aria-hidden>
        {tiles.map((c, i) => (
          <div key={i}>
            <div
              className="relative aspect-[4/3] rounded-lg"
              style={{ background: `linear-gradient(140deg, ${c}, #17171a)` }}
            >
              <span className="absolute top-1.5 left-1.5 h-2.5 w-2.5 rounded-full bg-white/30" />
              {i === 1 && (
                <span
                  className="absolute right-1.5 bottom-1.5 rounded px-1 text-[7px] font-bold text-black"
                  style={{ background: accent }}
                >
                  -20%
                </span>
              )}
            </div>
            <div className="mt-1.5">
              <Bar w="w-4/5" />
            </div>
            <div className="mt-1 flex items-center justify-between">
              <Bar w="w-6" className="bg-white/60" />
              <span
                className="rounded px-1.5 py-0.5 text-[7px] font-bold text-black"
                style={{ background: accent }}
              >
                ADD
              </span>
            </div>
          </div>
        ))}
      </div>
    </BrowserChrome>
  );
}

function MobileMockup({ accent }: { accent: string }) {
  return (
    <div className="flex h-full items-center justify-center gap-4" aria-hidden>
      {[0, 1].map((phone) => (
        <div
          key={phone}
          className={`w-[38%] max-w-[150px] rounded-[1.6rem] border border-white/20 bg-[#17171a] p-2.5 shadow-2xl ${
            phone === 1 ? "mt-10 hidden sm:block" : ""
          }`}
        >
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" />
          {phone === 0 ? (
            <div className="space-y-2.5 px-1">
              <Bar w="w-3/5" className="bg-white/80" h="h-2.5" />
              <Bar w="w-2/5" />
              <div
                className="rounded-xl p-2.5"
                style={{ background: `linear-gradient(135deg, ${accent}33, transparent)` }}
              >
                <Bar w="w-1/2" className="bg-white/60" />
                <div className="mt-2">
                  <Bar w="w-3/4" className="bg-white/85" h="h-2.5" />
                </div>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="h-6 w-6 shrink-0 rounded-lg bg-white/12" />
                  <div className="flex-1 space-y-1">
                    <Bar w="w-4/5" />
                    <Bar w="w-3/5" />
                  </div>
                </div>
              ))}
              <div
                className="rounded-full py-1.5 text-center text-[8px] font-bold text-black"
                style={{ background: accent }}
              >
                CONTINUE
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 px-1">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-fuchsia-400/40 via-purple-500/25 to-transparent" />
              <Bar w="w-4/5" className="bg-white/80" h="h-2.5" />
              <Bar w="w-3/5" />
              <Bar w="w-2/3" />
              <div className="flex gap-1.5 pt-1">
                <span className="flex-1 rounded-full border border-white/20 py-1.5 text-center text-[8px] font-semibold text-white/70">
                  SAVE
                </span>
                <span
                  className="flex-1 rounded-full py-1.5 text-center text-[8px] font-bold text-black"
                  style={{ background: accent }}
                >
                  BOOK
                </span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function AuthMockup({ accent }: { accent: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const slides = [1, 2].map((n) => `${base}/projects/auth-sections/${n}.jpg`);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      3000,
    );
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <a
      href={`${base}/projects/sign-in-sign-up.jpg?v=hd2`}
      target="_blank"
      rel="noreferrer"
      aria-label="View the full Sign In and Sign Up design"
      className="block h-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#17171a] shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 flex h-3.5 flex-1 items-center rounded bg-white/10 px-2 font-mono text-[8px] tracking-wider text-white/50">
            sign-in / sign-up — auth flow
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[8px] font-bold text-black"
            style={{ background: accent }}
          >
            FULL DESIGN ↗
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden bg-black">
          {slides.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={
                i === 0
                  ? "Sign In screen — dark theme with purple waves, designed by Md. Ashraful Alam"
                  : "Sign Up screen — Create Your Account, designed by Md. Ashraful Alam"
              }
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
                i === active
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
          <span className="absolute right-2 bottom-2 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[9px] tracking-wider text-white/85 uppercase backdrop-blur">
            {active === 0 ? "Sign In" : "Sign Up"} · {active + 1} / {slides.length}
          </span>
          <span className="absolute bottom-2 left-2 flex gap-1" aria-hidden>
            {slides.map((src, i) => (
              <span
                key={src}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? "w-4" : "w-1.5 bg-white/40"
                }`}
                style={i === active ? { background: accent } : undefined}
              />
            ))}
          </span>
        </div>
      </div>
    </a>
  );
}

export function ProjectMockup({ project }: { project: Project }) {
  switch (project.variant) {
    case "landing":
      return <LandingMockup accent={project.accent} />;
    case "commerce":
      return <CommerceMockup accent={project.accent} />;
    case "mobile":
      return <MobileMockup accent={project.accent} />;
    case "auth":
      return <AuthMockup accent={project.accent} />;
  }
}
