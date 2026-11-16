import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectCarousel from './ProjectCarousel.jsx';
import { galleryFit } from '../lib/gallery.js';
import useModalFocus from '../lib/useModalFocus.js';
import { CloseIcon, GithubIcon, ExternalLinkIcon } from './icons.jsx';

function ProjectDetailModal({ project, onClose }) {
  const dialogRef = useModalFocus(Boolean(project), onClose);

  useEffect(() => {
    if (!project) return undefined;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#060B1F]/95 p-3 backdrop-blur-xl sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ scale: 0.94, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(event) => event.stopPropagation()}
            className="relative my-6 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#10162E]/95 shadow-[0_20px_80px_rgba(0,0,0,0.6)] outline-none"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-primary"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <div className="p-4 sm:p-6 md:p-8">
              <div className="mb-5 pr-10">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-light">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-light">
                      Featured
                    </span>
                  )}
                </div>
                <h3 id="project-modal-title" className="font-heading text-2xl font-bold text-white md:text-3xl">
                  {project.title}
                </h3>
              </div>

              <div className="mb-6 w-full">
                <ProjectCarousel
                  images={project.images}
                  alt={project.title}
                  isMobileApp={project.isMobileApp}
                  rounded="rounded-xl"
                  fit={galleryFit(project)}
                />
              </div>

              <p className="mb-5 text-sm leading-relaxed text-text-secondary md:text-base">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary-light"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.github && project.github !== '#' && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm text-text-secondary transition-all duration-300 hover:border-primary/50 hover:bg-white/5 hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                    View on GitHub
                  </a>
                )}
                {project.demo && project.demo !== '#' && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(79,124,255,0.4)]"
                  >
                    Live Demo
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectDetailModal;
