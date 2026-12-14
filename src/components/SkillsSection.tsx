import { BrainCircuit, Code, GitBranch, Globe } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';
import { Reveal } from './Reveal';

const GROUP_ICONS: Record<SkillGroup['id'], typeof Code> = {
  programming: Code,
  development: GitBranch,
  learning: BrainCircuit,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs font-medium tracking-wider text-cyan-400">
                02. Technical Skills
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
                Core foundations and active AI learning tracks
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-400">
              An honest snapshot of the languages I build with today and the AI engineering
              skills I am actively developing.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const GroupIcon = GROUP_ICONS[group.id] ?? Globe;
            const isLearning = group.id === 'learning';

            return (
              <Reveal key={group.id} delayMs={groupIdx * 90} className="h-full">
                <section
                  aria-labelledby={`skill-group-${group.id}`}
                  className="glass-surface flex h-full flex-col rounded-2xl p-6"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                    <div>
                      <h3
                        id={`skill-group-${group.id}`}
                        className="font-display text-xl font-semibold text-slate-100"
                      >
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">{group.subtitle}</p>
                    </div>
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isLearning
                          ? 'border-violet-400/25 bg-violet-500/10 text-violet-300'
                          : 'border-blue-400/25 bg-blue-500/10 text-blue-300'
                      }`}
                    >
                      <GroupIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col divide-y divide-slate-800/60">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group py-3.5 first:pt-0 last:pb-0 transition-transform duration-200 hover:translate-x-1"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="text-sm font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </h4>
                          <span
                            className={`font-mono-tabular text-[11px] whitespace-nowrap shrink-0 ${
                              isLearning ? 'text-violet-300/90' : 'text-cyan-300/85'
                            }`}
                          >
                            {skill.stage}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {skill.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
