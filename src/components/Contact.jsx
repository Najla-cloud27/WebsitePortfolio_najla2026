import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { siteInfo } from '../data/site.js';
import {
  WhatsappIcon,
  EmailIcon,
  GithubIcon,
  LinkedinIcon,
  CopyIcon,
  CheckIcon,
  SendIcon,
  ArrowRightIcon,
} from './icons.jsx';
import SectionHeading from './SectionHeading.jsx';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const contactMethods = [
  {
    name: 'WhatsApp',
    url: siteInfo.whatsapp,
    icon: <WhatsappIcon className="h-5 w-5" />,
    detail: siteInfo.whatsappDisplay,
    hint: 'Chat directly',
    accent: 'group-hover:border-emerald-400/40 group-hover:text-emerald-300',
  },
  {
    name: 'Email',
    url: siteInfo.emailMailto,
    icon: <EmailIcon className="h-5 w-5" />,
    detail: siteInfo.email,
    hint: 'Send an email',
    accent: 'group-hover:border-primary/40 group-hover:text-primary-light',
  },
  {
    name: 'GitHub',
    url: siteInfo.github,
    icon: <GithubIcon className="h-5 w-5" />,
    detail: 'github.com/Najla-cloud27',
    hint: 'View repositories',
    accent: 'group-hover:border-white/30 group-hover:text-white',
  },
  {
    name: 'LinkedIn',
    url: siteInfo.linkedin,
    icon: <LinkedinIcon className="h-5 w-5" />,
    detail: 'in/najla-haura-mumtazah',
    hint: 'Connect with me',
    accent: 'group-hover:border-sky-400/40 group-hover:text-sky-300',
  },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

function Contact() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimeout = useRef(null);

  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields before continuing.' });
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${firstField}`)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${values.name.trim()} — ${values.subject.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`
    );
    window.location.href = `${siteInfo.emailMailto}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'info',
      text: `Your email app has been opened with the message prepared. Nothing is sent or stored by this website — please press Send in your email app. If it did not open, email ${siteInfo.email} directly.`,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteInfo.email);
      setCopied(true);
      window.clearTimeout(copyTimeout.current);
      copyTimeout.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setStatus({ type: 'error', text: `Could not copy automatically. Email address: ${siteInfo.email}` });
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-text-secondary/40 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
      errors[field] ? 'border-red-400/60' : 'border-white/10 hover:border-white/20 focus:border-primary/50'
    }`;

  return (
    <section id="contact" className="section-shell">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Work"
          highlight="Together"
          description="I'm open to internship opportunities, freelance work, and collaborations. Whether it's a website, a Flutter UI, or a conversation about technology — feel free to reach out."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          {/* Contact cards */}
          <div className="space-y-3">
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.name}
                href={method.url}
                target={method.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={method.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                {...fadeUp(index * 0.06)}
                className={`group glass-panel flex items-center gap-4 p-4 text-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.06] sm:p-5 ${method.accent}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:bg-white/10">
                  {method.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-text-secondary/50">
                    {method.name}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-white">{method.detail}</span>
                  <span className="mt-0.5 block text-[11px] text-text-secondary/60">{method.hint}</span>
                </span>
                <ArrowRightIcon className="h-4 w-4 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </motion.a>
            ))}

            <motion.div {...fadeUp(0.26)} className="glass-panel p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                Currently available for opportunities
              </div>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary/70">
                Based in Karawang, Indonesia. Feel free to reach out through any of the channels above.
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-text-secondary transition-colors duration-300 hover:border-primary/30 hover:text-white"
              >
                {copied ? <CheckIcon className="h-3.5 w-3.5 text-emerald-400" /> : <CopyIcon className="h-3.5 w-3.5" />}
                {copied ? 'Email copied!' : 'Copy email address'}
              </button>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div {...fadeUp(0.12)} className="glass-card p-6 md:p-8">
            <h3 className="font-heading text-xl font-bold text-white">Send a message</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-text-secondary/70">
              This form opens your email app with the message prepared. It is not connected to a
              backend, so nothing is sent or stored by this website.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Your name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="e.g. Aisyah Putri"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClass('name')}
                  />
                  {errors.name && <p id="contact-name-error" className="mt-1.5 text-[11px] text-red-300">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Email address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputClass('email')}
                  />
                  {errors.email && <p id="contact-email-error" className="mt-1.5 text-[11px] text-red-300">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Subject <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={inputClass('subject')}
                />
                {errors.subject && <p id="contact-subject-error" className="mt-1.5 text-[11px] text-red-300">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, role, or idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputClass('message')} resize-y min-h-[120px]`}
                />
                {errors.message && <p id="contact-message-error" className="mt-1.5 text-[11px] text-red-300">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-primary w-full">
                Open email draft
                <SendIcon className="h-4 w-4" />
              </button>

              <div role="status" aria-live="polite">
                {status && (
                  <p
                    className={`rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                      status.type === 'error'
                        ? 'border-red-400/30 bg-red-400/10 text-red-200'
                        : 'border-primary/30 bg-primary/10 text-text-secondary'
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>

              <p className="text-[11px] leading-relaxed text-text-secondary/50">
                Prefer direct contact? Email{' '}
                <a href={siteInfo.emailMailto} className="text-primary-light hover:underline">
                  {siteInfo.email}
                </a>{' '}
                or message me on WhatsApp.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
