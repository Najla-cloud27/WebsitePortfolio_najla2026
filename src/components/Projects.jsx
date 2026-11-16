import { useState } from 'react';
import { motion } from 'framer-motion';
import projectsData from '../data/projects.js';
import { siteInfo } from '../data/site.js';
import ProjectCarousel from './ProjectCarousel.jsx';
import { galleryFit } from '../lib/gallery.js';
import ProjectDetailModal from './ProjectDetailModal.jsx';
import { GithubIcon, ExternalLinkIcon, GridIcon } from './icons.jsx';
import SectionHeading from './SectionHeading.jsx';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

function ProjectLinks({ project, small = false }) {
  const links = [];
  if (project.github && project.github !== '#') links.push('github');
  if (project.demo && project.demo !== '#') links.push('demo');

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {links.includes('github') && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          className={`inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] text-text-secondary transition-all duration-300 hover:border-primary/50 hover:bg-white/5 hover:text-white ${
            small ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-sm'
          }`}
        >
          <GithubIcon className="h-4 w-4" />
          GitHub
        </a>
      )}
      {links.includes('demo') && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(79,124,255,0.4)]"
        >
          Live Demo
          <ExternalLinkIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

function FeaturedProject({ project, index, onOpen }) {
  const reversed = index % 2 === 1;
  return (
    <motion.article {...fadeUp(index * 0.06)} className="group relative">
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-primary/30 via-secondary/25 to-accent/30 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
      <div className="glass-card relative grid items-center gap-6 overflow-hidden rounded-3xl p-4 sm:p-6 md:p-8 lg:grid-cols-2 lg:gap-10">
        <div className={`relative ${reversed ? 'lg:col-start-2' : ''}`}>
          <ProjectCarousel
            images={project.images}
            alt={project.title}
            isMobileApp={project.isMobileApp}
            fit={galleryFit(project)}
            rounded="rounded-2xl"
          />
        </div>

        <div className={`relative ${reversed ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 right-0 font-heading text-7xl font-bold text-white/[0.035] md:text-8xl"
          >
            0{index + 1}
          </span>

          <div className="relative flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-light">
              {project.category}
            </span>
            <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-light">
              Featured
            </span>
          </div>

          <h3 className="relative mt-4 font-heading text-2xl font-bold text-white md:text-3xl">
            {project.title}
          </h3>

          <p className="relative mt-3 text-sm leading-relaxed text-text-secondary md:text-[15px]">
            {project.description}
          </p>

          <div className="relative mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-primary-light"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="relative mt-6 flex flex-wrap items-center gap-3">
            <ProjectLinks project={project} />
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-2 rounded-xl border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-300 hover:border-primary/60 hover:bg-primary/10"
            >
              <GridIcon className="h-4 w-4" />
              View Details
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.article {...fadeUp(index * 0.06)} className="group relative h-full">
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary/25 via-secondary/20 to-accent/25 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
      <div
        onClick={() => onOpen(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onOpen(project);
          }
        }}
        className="glass-card relative flex h-full cursor-pointer flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
      >
        <ProjectCarousel
          images={project.images}
          alt={project.title}
          isMobileApp={project.isMobileApp}
          rounded="rounded-none"
          fit={galleryFit(project)}
        />

        <div className="flex flex-grow flex-col p-5 md:p-6">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-light">
              {project.category}
            </span>
          </div>
          <h3 className="font-heading text-lg font-bold text-white md:text-xl">{project.title}</h3>
          <p className="mt-2 flex-grow text-sm leading-relaxed text-text-secondary">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary-light"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-4 border-t border-white/[0.06] pt-4">
            <ProjectLinks project={project} small />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  const [selected, setSelected] = useState(null);
  const featured = projectsData.filter((project) => project.featured);
  const others = projectsData.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-shell">
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/3 left-0 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Works"
          title="Featured"
          highlight="Projects"
          description="A selection of web and mobile projects I have built — click any project to see more screenshots and details."
        />

        <div className="space-y-7 md:space-y-8">
          {featured.map((project, index) => (
            <FeaturedProject key={project.id} project={project} index={index} onOpen={setSelected} />
          ))}
        </div>

        <div className="mt-8 flex items-center gap-4 md:mt-10">
          <h3 className="font-heading text-lg font-bold text-white md:text-xl">More Projects</h3>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" aria-hidden="true" />
          <span className="text-xs text-text-secondary/60">{others.length} projects</span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {others.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={featured.length + index}
              onOpen={setSelected}
            />
          ))}
        </div>

        <motion.div {...fadeUp(0.1)} className="mt-10 text-center">
          <a
            href={siteInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <GithubIcon className="h-4 w-4" />
            See more on GitHub
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

export default Projects;
