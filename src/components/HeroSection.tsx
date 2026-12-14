import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, Code2, Cpu, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { ParticleField } from './ParticleField';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState<string>(PROFILE.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [visualError, setVisualError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedText(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && typedText === currentRole) {
      delay = 2600;
    } else if (isDeleting && typedText === '') {
      delay = 140;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
      } else if (isDeleting) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Animated gradient mesh & particle background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[960px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 30% 35%, rgba(59,130,246,0.34), transparent 55%), radial-gradient(ellipse at 70% 60%, rgba(139,92,246,0.24), transparent 55%), radial-gradient(ellipse at 50% 80%, rgba(34,211,238,0.18), transparent 60%)',
        }}
      />
      <ParticleField />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hero Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-cyan-300/90">
              Software Engineering Student · University of Central Punjab (UCP), Lahore
            </p>

            <h1 className="font-display mt-4 text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-balance">
              <span className="gradient-text-primary">{PROFILE.name}</span>
            </h1>

            <p className="mt-4 text-base font-medium text-slate-300 sm:text-lg">
              {PROFILE.title}
            </p>

            {/* Typing animation showcase */}
            <div className="mt-5 flex items-center gap-3">
              <span className="text-sm text-slate-400">Focused on</span>
              <span
                aria-live="polite"
                data-testid="typing-role"
                className="font-mono-tabular inline-flex min-h-[28px] items-center text-base font-medium text-cyan-300 sm:text-lg"
              >
                {typedText}
                <span
                  aria-hidden="true"
                  className="animate-caret ml-0.5 inline-block h-5 w-[2px] bg-cyan-400"
                />
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-[17px]">
              {PROFILE.summary}
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                as="a"
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 hover:from-blue-500 hover:to-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
              >
                <span>Let&apos;s Connect</span>
                <ArrowDownRight className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Abstract 3D Developer Visual Column */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            {/* Subtle 3D floating geometric glass planes */}
            <div
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute -top-4 -right-2 z-20 hidden h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/25 bg-[#0E1528]/85 backdrop-blur-md sm:flex"
            >
              <Cpu className="h-7 w-7 text-cyan-300" />
            </div>

            <div
              aria-hidden="true"
              className="animate-float-reverse pointer-events-none absolute top-12 -left-5 z-20 hidden h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/25 bg-[#0E1528]/85 backdrop-blur-md sm:flex"
            >
              <Code2 className="h-6 w-6 text-violet-300" />
            </div>

            <div className="glass-surface relative w-full overflow-hidden rounded-2xl p-2 sm:p-3 lg:h-full">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#0B1020] lg:h-full lg:aspect-auto lg:min-h-[380px]">
                {!visualError ? (
                  <img
                    src={PROFILE.heroVisual}
                    alt="Abstract 3D obsidian glass and geometric neural wireframe visual representing software architecture and AI engineering"
                    referrerPolicy="no-referrer"
                    onError={() => setVisualError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-[#0C152B] to-indigo-950 p-6 text-center">
                    <Sparkles className="h-10 w-10 text-cyan-400" />
                    <p className="font-display text-lg font-semibold text-slate-200">
                      Software &amp; AI Engineering
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/80 via-transparent to-transparent"
                />

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 border-t border-slate-700/50 pt-3 text-xs text-slate-300">
                  <span className="font-mono-tabular">Lahore, Pakistan</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-mono-tabular text-cyan-300">
                    BS SE Class of 2029
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width quiet architectural strip below split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-4">
          <div>
            <p className="font-mono-tabular text-xl font-semibold text-slate-100 sm:text-2xl">
              04 Projects
            </p>
            <p className="mt-1 text-xs text-slate-400">Academic &amp; web builds</p>
          </div>
          <div>
            <p className="font-mono-tabular text-xl font-semibold text-slate-100 sm:text-2xl">
              Java &amp; Web
            </p>
            <p className="mt-1 text-xs text-slate-400">OOP, HTML5, CSS3, JS</p>
          </div>
          <div>
            <p className="font-mono-tabular text-xl font-semibold text-slate-100 sm:text-2xl">
              UCP Lahore
            </p>
            <p className="mt-1 text-xs text-slate-400">BS Software Engineering</p>
          </div>
          <div>
            <p className="font-mono-tabular text-xl font-semibold text-cyan-300 sm:text-2xl">
              AI &amp; ML Track
            </p>
            <p className="mt-1 text-xs text-slate-400">Python &amp; AI foundations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
