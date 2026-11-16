import { motion } from 'framer-motion';
import { siteInfo, cvUrl, profileImg, getAge } from '../data/site.js';
import education from '../data/education.js';
import projectsData from '../data/projects.js';
import certificatesData from '../data/certificates.js';
import { GithubIcon, LinkedinIcon, DownloadIcon, MapPinIcon, CalendarIcon, EmailIcon } from './icons.jsx';
import SectionHeading from './SectionHeading.jsx';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const interests = [
  'Website Development',
  'Frontend Development',
  'Backend Development',
  'Flutter Mobile UI',
  'UI Development',
  'Database Design',
];

function About() {
  const age = getAge();

  const personalInfo = [
    { label: 'Domicile', value: siteInfo.domicile },
    { label: 'Place of Birth', value: siteInfo.birthPlace },
    { label: 'Date of Birth', value: siteInfo.birthDate },
    { label: 'Age', value: `${age} years old` },
    { label: 'Education', value: 'D4 Teknologi Rekayasa Perangkat Lunak' },
    { label: 'Campus', value: 'Politeknik IDN Bogor' },
  ];

  const stats = [
    { value: `${projectsData.length}`, label: 'Projects' },
    { value: `${certificatesData.length}`, label: 'Certificates' },
    { value: `${age}`, label: 'Years Old' },
  ];

  return (
    <section id="about" className="section-shell">
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/3 right-0 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Get to Know"
          highlight="Me"
          description="A software engineering student who enjoys turning ideas into clean, responsive, and usable digital products."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[390px_minmax(0,1fr)]">
          {/* Profile card */}
          <motion.aside {...fadeUp(0.05)} className="group relative lg:sticky lg:top-28">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-70" aria-hidden="true" />
            <div className="glass-card relative overflow-hidden p-5 sm:p-6">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-primary/60 via-white/10 to-accent/50 p-[1.5px]">
                <div className="overflow-hidden rounded-[calc(1rem-1px)]">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={profileImg}
                      alt={`Portrait of ${siteInfo.name}`}
                      width={960}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 text-center">
                <h3 className="font-heading text-xl font-bold text-white">{siteInfo.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{siteInfo.role}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-text-secondary">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {siteInfo.location}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-3 text-center">
                    <div className="font-heading text-lg font-bold text-white">{stat.value}</div>
                    <div className="mt-0.5 text-[10px] uppercase tracking-wider text-text-secondary/60">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-center gap-2.5">
                <a href={siteInfo.github} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label="GitHub profile">
                  <GithubIcon />
                </a>
                <a href={siteInfo.linkedin} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label="LinkedIn profile">
                  <LinkedinIcon />
                </a>
                <a href={siteInfo.emailMailto} className="icon-button" aria-label="Send an email">
                  <EmailIcon />
                </a>
              </div>

              <a href={cvUrl} download className="btn-primary mt-5 w-full">
                <DownloadIcon className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.aside>

          {/* Details */}
          <div className="space-y-6">
            <motion.div {...fadeUp(0.1)} className="glass-card p-6 md:p-8">
              <h3 className="font-heading text-2xl font-bold text-white">Who I Am</h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-text-secondary md:text-[15px]">
                <p>
                  I&apos;m <span className="font-medium text-white">{siteInfo.name}</span>, a student of{' '}
                  <span className="font-medium text-white">D4 Teknologi Rekayasa Perangkat Lunak</span> at{' '}
                  <span className="font-medium text-white">Politeknik IDN Bogor</span>. I previously studied
                  Rekayasa Perangkat Lunak (RPL) at SMK IT Assalam Karawang.
                </p>
                <p>
                  I&apos;m interested in web and mobile application development. I build interfaces with HTML,
                  CSS, JavaScript, React, and Tailwind CSS, develop application logic and data flows with PHP,
                  Laravel, and MySQL, and create mobile UI with Flutter.
                </p>
                <p>
                  My hands-on experience comes from academic and personal projects: responsive interfaces,
                  CRUD features, REST API integration, and database-driven applications. Administrative
                  internships also trained me to keep documents and files organised — a habit I bring into how
                  I structure a project.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary-light"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.16)} className="glass-card p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <CalendarIcon className="h-4 w-4" />
                </span>
                <h3 className="font-heading text-xl font-bold text-white">Personal Information</h3>
              </div>
              <dl className="grid gap-3 sm:grid-cols-2">
                {personalInfo.map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-text-secondary/60">{item.label}</dt>
                    <dd className="mt-1.5 break-words text-sm font-medium leading-snug text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            <motion.div {...fadeUp(0.22)} className="glass-card p-6 md:p-8">
              <h3 className="font-heading text-xl font-bold text-white">Education</h3>
              <ol className="mt-5 space-y-5">
                {education.map((item) => (
                  <li key={item.id} className="relative flex gap-4 pl-1">
                    <div className="flex flex-col items-center">
                      <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${item.current ? 'bg-primary shadow-[0_0_12px_rgba(79,124,255,0.9)]' : 'bg-white/25'}`} />
                      {item.id !== education[education.length - 1].id && (
                        <span className="mt-1 w-px flex-1 bg-gradient-to-b from-white/15 to-transparent" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 pb-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="text-sm font-semibold leading-snug text-white">{item.school}</div>
                        <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${item.current ? 'bg-primary/15 text-primary' : 'bg-white/5 text-text-secondary'}`}>
                          {item.period}
                        </span>
                      </div>
                      {item.degree && <p className="mt-0.5 text-sm text-text-secondary">{item.degree}</p>}
                      {item.note && <p className="mt-0.5 text-xs text-text-secondary/60">{item.note}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
