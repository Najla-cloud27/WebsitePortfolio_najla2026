import { motion } from 'framer-motion';
import experienceData from '../data/experience.js';
import { BriefcaseIcon, MapPinIcon, CalendarIcon } from './icons.jsx';
import SectionHeading from './SectionHeading.jsx';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const accents = ['from-primary to-secondary', 'from-secondary to-accent'];

function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/3 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="My"
          highlight="Journey"
          description="Administrative and document-management internships that shaped how I stay organised and accurate."
        />

        <div className="grid gap-6 md:gap-7 lg:grid-cols-2">
          {experienceData.map((exp, index) => (
            <motion.article key={exp.id} {...fadeUp(index * 0.08)} className="group relative h-full">
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary/25 via-secondary/20 to-accent/25 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
              <div className="glass-card relative flex h-full flex-col overflow-hidden p-6 md:p-7">
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accents[index % accents.length]} opacity-70`}
                />
                <div className="mb-5 flex items-start gap-3">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accents[index % accents.length]} text-white shadow-lg`}>
                    <BriefcaseIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-bold tracking-[0.22em] text-text-secondary/50">
                        EXPERIENCE 0{index + 1}
                      </span>
                      {exp.current && (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                          Present
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-white md:text-xl">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-primary">{exp.company}</p>
                    {exp.division && (
                      <p className="mt-0.5 text-xs leading-relaxed text-text-secondary/70">{exp.division}</p>
                    )}
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-text-secondary/80">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon className="h-3.5 w-3.5" />
                    {exp.location}
                  </span>
                </div>

                <ul className="flex-grow space-y-2.5">
                  {exp.description.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
