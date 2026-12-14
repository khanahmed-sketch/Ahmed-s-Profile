import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_RECORD, JOURNEY_MILESTONES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function TimelineSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-wider text-cyan-400">
              04. Education &amp; Learning Journey
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
              Academic path and engineering progression
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Education Vertical Card */}
          <div className="lg:col-span-5">
            <Reveal direction="left">
              <div className="glass-surface rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3 text-cyan-300">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono-tabular text-xs font-medium uppercase tracking-wider">
                    Education
                  </span>
                </div>

                {/* Vertical timeline node inside Education */}
                <div className="relative mt-6 pl-6">
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-blue-500 via-cyan-400/50 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 h-3 w-3 rounded-full border-2 border-cyan-300 bg-[#080B14]"
                  />

                  <p className="font-mono-tabular text-xs text-cyan-300">
                    Expected Graduation: {EDUCATION_RECORD.expectedGraduation} ·{' '}
                    {EDUCATION_RECORD.currentStatus}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold text-slate-50">
                    {EDUCATION_RECORD.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-200">
                    {EDUCATION_RECORD.institution}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>{EDUCATION_RECORD.location}</span>
                  </p>

                  <div className="mt-6 border-t border-slate-800/80 pt-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                      <BookOpen className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>Core Academic Focus</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {EDUCATION_RECORD.focusAreas.map((area) => (
                        <li key={area} className="text-sm text-slate-400">
                          · {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Experience / Learning Journey Timeline */}
          <div className="lg:col-span-7">
            <Reveal delayMs={60}>
              <div className="mb-6 flex items-baseline justify-between border-b border-slate-800/80 pb-3">
                <h3 className="font-display text-xl font-semibold text-slate-100">
                  Learning &amp; Engineering Journey
                </h3>
                <span className="font-mono-tabular text-xs text-slate-400">
                  5 Milestones
                </span>
              </div>
            </Reveal>

            <ol className="relative space-y-5 pl-7">
              {/* Vertical rail */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[11px] w-px bg-gradient-to-b from-blue-500/80 via-cyan-400/50 to-violet-500/30"
              />

              {JOURNEY_MILESTONES.map((milestone, index) => (
                <Reveal key={milestone.id} delayMs={index * 80}>
                  <li className="relative">
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-blue-400/80 bg-[#080B14]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    </span>

                    <div className="glass-surface glass-surface-hover rounded-xl p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-mono-tabular text-xs font-medium text-cyan-300">
                          {milestone.step}. {milestone.period}
                        </span>
                        <span className="font-mono-tabular text-xs text-slate-400">
                          {milestone.focus}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-lg font-semibold text-slate-100">
                        {milestone.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {milestone.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
