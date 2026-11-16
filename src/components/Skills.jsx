import { motion } from 'framer-motion';
import skillsData from '../data/skills.js';
import SectionHeading from './SectionHeading.jsx';

const skillIcons = import.meta.glob('../assets/logo/*.svg', { eager: true, query: '?url', import: 'default' });
const getSkillIcon = (file) => skillIcons[`../assets/logo/${file}`] || null;

const categories = [
  {
    key: 'Frontend',
    label: 'Frontend',
    blurb: 'Interface, responsiveness, and modern web UI',
    accent: 'from-primary to-secondary',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    key: 'Backend',
    label: 'Backend',
    blurb: 'Server-side logic, APIs, and databases',
    accent: 'from-secondary to-accent',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    key: 'Mobile',
    label: 'Mobile',
    blurb: 'Cross-platform mobile UI with Flutter',
    accent: 'from-accent to-primary',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    key: 'Tools',
    label: 'Tools',
    blurb: 'Development, collaboration, and productivity',
    accent: 'from-primary to-accent',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.854 5.855a2.25 2.25 0 01-3.182-3.182l5.855-5.854M16.5 12l1.5-1.5a4.5 4.5 0 00-6.364-6.364L9 6.75M12 16.5l-1.5 1.5a4.5 4.5 0 106.364 6.364L21 18" />
      </svg>
    ),
  },
];

const cardFade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

function SkillIcon({ skill, size = 'md' }) {
  const url = getSkillIcon(skill.icon);
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 ${
        size === 'lg' ? 'h-9 w-9 p-1.5' : 'h-8 w-8 p-1.5'
      }`}
    >
      {url ? (
        <img src={url} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
      ) : (
        <span className="text-[10px] font-bold text-text-secondary">{skill.name[0]}</span>
      )}
    </span>
  );
}

function SkillBar({ skill, delay }) {
  const level = Math.min(100, Math.max(0, skill.level));
  return (
    <div className="group/skill">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SkillIcon skill={skill} />
          <span className="truncate text-sm font-medium text-white">{skill.name}</span>
        </div>
        <span className="shrink-0 font-heading text-sm font-bold text-primary-light">{level}%</span>
      </div>
      <div
        className="relative h-2 overflow-hidden rounded-full bg-white/[0.07] ring-1 ring-inset ring-white/5"
        role="progressbar"
        aria-label={`${skill.name} proficiency`}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-primary via-secondary to-accent shadow-[0_0_12px_rgba(124,77,255,0.5)]"
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Toolkit"
          title="Tech"
          highlight="Skills"
          description="Technologies and tools I use to build my projects. Percentages reflect my current self-assessed proficiency."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((cat, categoryIndex) => {
            const items = skillsData.filter((skill) => skill.category === cat.key);
            const measured = items.filter((skill) => typeof skill.level === 'number');
            const other = items.filter((skill) => typeof skill.level !== 'number');

            return (
              <motion.div key={cat.key} {...cardFade(categoryIndex * 0.07)} className="group relative h-full">
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                <div className="glass-card relative flex h-full flex-col p-6 md:p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent} text-white shadow-lg`}>
                      {cat.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-bold text-white">{cat.label}</h3>
                      <p className="text-xs text-text-secondary/70">{cat.blurb}</p>
                    </div>
                    <span className="ml-auto shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-text-secondary">
                      {items.length} items
                    </span>
                  </div>

                  {measured.length > 0 && (
                    <div className="mb-5 space-y-4">
                      {measured.map((skill, index) => (
                        <SkillBar key={skill.id} skill={skill} delay={index * 0.1} />
                      ))}
                    </div>
                  )}

                  <div className={`flex flex-wrap gap-2 ${measured.length > 0 ? 'mt-auto' : ''}`}>
                    {other.map((skill) => (
                      <div
                        key={skill.id}
                        className="group/chip flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-white/[0.06]"
                      >
                        <SkillIcon skill={skill} />
                        <span className="text-xs font-medium text-white sm:text-sm">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
