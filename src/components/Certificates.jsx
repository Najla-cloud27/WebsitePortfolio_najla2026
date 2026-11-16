import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import certificatesData from '../data/certificates.js';
import CertificateModal from './CertificateModal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { EyeIcon } from './icons.jsx';

const certificatePdfs = import.meta.glob('../assets/documents/certificates/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
});

const getPdfUrl = (filePath) => certificatePdfs[`../assets/${filePath}`] || '';

const categoryIcons = {
  Frontend: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  Programming: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
    </svg>
  ),
  Career: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  ),
};

const getCategoryIcon = (category) => categoryIcons[category] || categoryIcons.Frontend;

const cardMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: Math.min(index, 8) * 0.05, ease: [0.22, 1, 0.36, 1] },
  }),
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

function Certificates() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [preview, setPreview] = useState(null);

  const categories = useMemo(() => {
    const unique = [];
    certificatesData.forEach((certificate) => {
      if (certificate.category && !unique.includes(certificate.category)) unique.push(certificate.category);
    });
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(
    () => (activeCategory === 'All'
      ? certificatesData
      : certificatesData.filter((certificate) => certificate.category === activeCategory)),
    [activeCategory]
  );

  return (
    <section id="certificates" className="section-shell">
      <div className="pointer-events-none absolute left-1/3 top-0 h-80 w-80 rounded-full bg-secondary/10 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-1/3 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="My"
          highlight="Certificates"
          description="Courses and learning programs I have completed. Every certificate can be previewed or opened as a PDF."
        />

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => {
            const count = category === 'All'
              ? certificatesData.length
              : certificatesData.filter((certificate) => certificate.category === category).length;
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                  active
                    ? 'border-primary/40 bg-primary/15 text-white shadow-[0_0_18px_rgba(79,124,255,0.2)]'
                    : 'border-white/10 bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active ? 'bg-white/15 text-white' : 'bg-white/5 text-text-secondary/70'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((certificate, index) => {
              const url = getPdfUrl(certificate.file);
              return (
                <motion.article
                  key={certificate.id}
                  layout
                  variants={cardMotion}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={index}
                  className="group relative h-full"
                >
                  <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 opacity-0 blur transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                  <div className="glass-card relative flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25">
                    <div className="mb-4 flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                        {getCategoryIcon(certificate.category)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 font-heading text-sm font-bold leading-snug text-white">
                          {certificate.title}
                        </h3>
                        {certificate.issuer && (
                          <p className="mt-1 truncate text-xs text-text-secondary">{certificate.issuer}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {certificate.category && (
                          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-text-secondary">
                            {certificate.category}
                          </span>
                        )}
                        {certificate.date && (
                          <span className="shrink-0 text-[10px] text-text-secondary/60">{certificate.date}</span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setPreview({ certificate, url })}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-primary/25 bg-primary/10 px-3 py-2.5 text-[11px] font-semibold text-primary-light transition-all duration-300 hover:border-primary/50 hover:bg-primary/20 hover:text-white"
                        >
                          <EyeIcon className="h-3.5 w-3.5" />
                          Preview
                        </button>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[11px] font-semibold text-text-secondary transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                        >
                          PDF
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5-4.5V3m0 3.5l3.5-3.5m0 0L21 6.5" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <CertificateModal
        certificate={preview?.certificate}
        url={preview?.url}
        onClose={() => setPreview(null)}
      />
    </section>
  );
}

export default Certificates;
