import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon, ExternalLinkIcon, DownloadIcon, DocumentIcon } from './icons.jsx';
import useModalFocus from '../lib/useModalFocus.js';

function CertificateModal({ certificate, url, onClose }) {
  const dialogRef = useModalFocus(Boolean(certificate), onClose);

  useEffect(() => {
    if (!certificate) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [certificate]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#060B1F]/95 p-3 backdrop-blur-xl sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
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
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-4 sm:p-5">
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <DocumentIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 id="certificate-modal-title" className="font-heading text-sm font-bold leading-snug text-white sm:text-base">
                    {certificate.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {certificate.issuer}
                    {certificate.date ? ` • ${certificate.date}` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white transition-colors hover:bg-primary"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-[#0A1024] p-2 sm:p-4">
              <iframe
                src={`${url}#view=FitH`}
                title={`Certificate preview: ${certificate.title}`}
                className="h-[60vh] w-full rounded-xl border border-white/10 bg-white/5 sm:h-[65vh]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:p-5">
              <p className="text-[11px] leading-relaxed text-text-secondary/70">
                Preview not showing? Open the PDF in a new tab.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={url}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-text-secondary transition-colors hover:border-primary/40 hover:text-white"
                >
                  <DownloadIcon className="h-3.5 w-3.5" />
                  Download
                </a>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-xs font-semibold text-white"
                >
                  Open PDF
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CertificateModal;
