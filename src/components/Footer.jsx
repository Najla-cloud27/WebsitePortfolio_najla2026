import { siteInfo, navLinks } from '../data/site.js';
import { GithubIcon, LinkedinIcon, EmailIcon, WhatsappIcon, ArrowUpIcon } from './icons.jsx';

const socials = [
  { name: 'GitHub', url: siteInfo.github, icon: <GithubIcon className="h-4 w-4" /> },
  { name: 'LinkedIn', url: siteInfo.linkedin, icon: <LinkedinIcon className="h-4 w-4" /> },
  { name: 'Email', url: siteInfo.emailMailto, icon: <EmailIcon className="h-4 w-4" /> },
  { name: 'WhatsApp', url: siteInfo.whatsapp, icon: <WhatsappIcon className="h-4 w-4" /> },
];

function Footer() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#040817]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_auto] md:items-start">
          <div>
            <div className="font-heading text-base font-bold text-white">{siteInfo.name}</div>
            <div className="mt-1 text-[11px] tracking-wide text-text-secondary">{siteInfo.role}</div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-text-secondary/60">
              Building responsive web applications and Flutter mobile interfaces, one project at a time.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary/50">
              Navigate
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-text-secondary transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="icon-button h-9 w-9"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:text-white"
            >
              Back to top
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-text-secondary/50">
            &copy; {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-text-secondary/40">
            Designed &amp; built with React, Tailwind CSS, and Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
