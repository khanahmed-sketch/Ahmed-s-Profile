import React, { useState } from 'react';
import { Compass, GraduationCap, Layers, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

const PILLARS = [
  {
    icon: GraduationCap,
    title: 'Academic Foundation',
    copy: 'Pursuing a Bachelor of Science in Software Engineering at the University of Central Punjab (UCP), Lahore (Expected Graduation: 2029).',
  },
  {
    icon: Terminal,
    title: 'Programming Journey',
    copy: 'Started with core logic and Java Object-Oriented Programming, building structured academic systems before expanding into modern frontend web engineering.',
  },
  {
    icon: Compass,
    title: 'Future AI Engineering Goals',
    copy: 'Actively studying Python, Artificial Intelligence, and Machine Learning concepts to build intelligent, real-world software products.',
  },
  {
    icon: Layers,
    title: 'Problem-Solving Approach',
    copy: 'I break complex requirements into clean, modular components, validate edge cases early, and prioritize readable, maintainable implementations.',
  },
];

export function AboutSection() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imageError, setImageError] = useState(false);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-yRatio * 9).toFixed(2)),
      rotateY: Number((xRatio * 9).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-wider text-cyan-400">
              01. About Me
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
              Engineering fundamentals today, intelligent systems tomorrow
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 3D Tilt Profile Card */}
          <Reveal className="lg:col-span-5" direction="left">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              className="glass-surface h-full rounded-2xl p-3"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0C1222] lg:h-full lg:aspect-auto lg:min-h-[440px]">
                {!imageError ? (
                  <img
                    src={PROFILE.aboutVisual}
                    alt="Minimalist dark software engineering workstation displaying code and node graph architecture"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 to-blue-950 p-6 text-center">
                    <span className="font-display text-2xl font-bold text-slate-200">
                      {PROFILE.name}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/35 to-transparent"
                />

                <div className="absolute inset-x-5 bottom-5">
                  <p className="font-display text-xl font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    {PROFILE.degree}
                  </p>
                  <p className="mt-2 font-mono-tabular text-xs text-cyan-300">
                    UCP Lahore · Undergraduate · Class of 2029
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Structured Narrative & Pillars */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <Reveal delayMs={80}>
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                <p>
                  I&apos;m <strong className="font-semibold text-slate-100">Ahmad Ali Khan</strong>,
                  an undergraduate Software Engineering student at the{' '}
                  <strong className="font-semibold text-slate-100">
                    University of Central Punjab (UCP), Lahore
                  </strong>
                  . My curiosity for how software shapes everyday tools led me from writing my
                  first programs to building full academic applications and responsive web
                  experiences.
                </p>
                <p>
                  While strengthening my core in Java Object-Oriented Programming and frontend
                  development, I am steadily working toward my primary career goal: becoming an{' '}
                  <strong className="font-semibold text-cyan-300">AI Engineer</strong> who builds
                  practical, dependable technology products.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delayMs={120 + index * 70}>
                    <article className="glass-surface glass-surface-hover h-full rounded-xl p-5">
                      <Icon className="h-5 w-5 text-blue-400" aria-hidden="true" />
                      <h3 className="font-display mt-3 text-base font-semibold text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {pillar.copy}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
