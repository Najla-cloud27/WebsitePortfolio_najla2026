import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { siteInfo, cvUrl, profileImg, typingRoles } from '../data/site.js';
import {
  GithubIcon,
  LinkedinIcon,
  EmailIcon,
  WhatsappIcon,
  DownloadIcon,
  ArrowRightIcon,
} from './icons.jsx';
import ParticleField from './ParticleField.jsx';
import Typewriter from './Typewriter.jsx';

const logoUrls = import.meta.glob('../assets/logo/*.svg', { eager: true, query: '?url', import: 'default' });
const getLogo = (file) => logoUrls[`../assets/logo/${file}`] || null;

const socialLinks = [
  { name: 'GitHub', url: siteInfo.github, icon: <GithubIcon /> },
  { name: 'LinkedIn', url: siteInfo.linkedin, icon: <LinkedinIcon /> },
  { name: 'Email', url: siteInfo.emailMailto, icon: <EmailIcon /> },
  { name: 'WhatsApp', url: siteInfo.whatsapp, icon: <WhatsappIcon /> },
];

const floatingTech = [
  { name: 'Flutter', icon: 'flutter.svg', position: '-left-3 top-[21%] sm:-left-5 lg:-left-7' },
  { name: 'Laravel', icon: 'laravel.svg', position: '-right-3 top-[14%] sm:-right-5 lg:-right-7' },
  { name: 'React', icon: 'react.svg', position: '-left-4 bottom-[27%] sm:-left-6 lg:-left-8' },
  { name: 'MySQL', icon: 'mysql.svg', position: '-right-3 bottom-[15%] sm:-right-5 lg:-right-7' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 18, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 18, mass: 0.6 });

  const shapeX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const shapeY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const reverseX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const reverseY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  // Horizontal drag drives the portrait's 3D rotation, then springs back to centre.
  const dragX = useMotionValue(0);
  const rotateY = useTransform(dragX, [-72, 0, 72], [14, 0, -14]);
  const rotateZ = useTransform(dragX, [-72, 0, 72], [5, 0, -5]);

  const handlePointerMove = (event) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToProjects = (event) => {
    event.preventDefault();
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-12 pt-24 sm:pb-14 sm:pt-24"
    >
      {/* Interactive 3D particle field */}
      <ParticleField className="absolute inset-0 -z-10 opacity-80" />

      {/* Aurora light layers */}
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        <div className="absolute left-1/2 top-[38%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,124,255,0.22),rgba(124,77,255,0.12)_45%,transparent_70%)] blur-3xl animate-aurora" />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#060B1F] via-[#060B1F]/60 to-transparent" />
      </div>

      {/* Floating 3D geometric shapes with mouse parallax */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
        <motion.div
          style={{ x: shapeX, y: shapeY, rotate: 18 }}
          className="absolute left-[6%] top-[22%] h-24 w-24 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent backdrop-blur-[2px] animate-float"
        />
        <motion.div
          style={{ x: reverseX, y: reverseY, rotate: -24 }}
          className="absolute right-[7%] top-[30%] h-16 w-16 rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/10 to-transparent animate-float-soft"
        />
        <motion.div
          style={{ x: shapeX, y: reverseY }}
          className="absolute bottom-[24%] left-[12%] h-3 w-3 rounded-full bg-primary/60 shadow-[0_0_20px_rgba(79,124,255,0.8)]"
        />
        <motion.div
          style={{ x: reverseX, y: shapeY }}
          className="absolute bottom-[20%] right-[13%] h-2.5 w-2.5 rounded-full bg-accent/70 shadow-[0_0_18px_rgba(168,85,247,0.8)]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-medium text-text-secondary backdrop-blur-md sm:text-xs md:text-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Internship, Freelance &amp; Collaboration
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.08)} className="mt-5 text-xs font-medium uppercase tracking-[0.32em] text-text-secondary/70 sm:text-sm">
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            {...fadeUp(0.14)}
            className="mt-3 max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl"
          >
            Najla Haura{' '}
            <span className="text-gradient animate-gradient bg-[length:200%_auto]">Mumtazah</span>
          </motion.h1>

          <motion.div
            {...fadeUp(0.2)}
            className="mt-3 flex min-h-[2.25rem] items-center justify-center text-lg font-medium text-text-secondary sm:text-xl md:text-2xl"
          >
            <span className="mr-2 hidden sm:inline">A passionate</span>
            <span className="sm:hidden">I&apos;m a</span>
            <Typewriter words={typingRoles} />
          </motion.div>

          {/* Portrait — floating, draggable focal point */}
          <motion.div {...fadeUp(0.26)} className="relative mt-6 sm:mt-7">
            {/* Soft halo glow behind the free-standing portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,124,255,0.30),rgba(124,77,255,0.16)_46%,transparent_72%)] blur-2xl animate-ring-pulse sm:blur-3xl"
            />

            <motion.div
              drag={reduceMotion ? false : 'x'}
              dragConstraints={{ left: -72, right: 72 }}
              dragElastic={0.12}
              dragMomentum={false}
              dragSnapToOrigin
              dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
              style={{ x: dragX, rotateY, rotateZ, transformPerspective: 1200 }}
              className={`relative w-[min(64vw,232px)] touch-pan-y select-none sm:w-[268px] lg:w-[284px] xl:w-[296px] ${
                reduceMotion ? '' : isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Idle float sits on its own layer so drag + 3D rotation stay independent */}
              <div
                className="relative animate-portrait-float"
                style={{ animationPlayState: isDragging ? 'paused' : 'running' }}
              >
                <img
                  src={profileImg}
                  alt={`Portrait of ${siteInfo.name}`}
                  width={960}
                  height={1280}
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  draggable={false}
                  className="portrait-feather aspect-[3/4] w-full object-cover object-center"
                />

                {/* Floating technology chips (real tools from the project) */}
                {floatingTech.map((tech, index) => {
                  const url = getLogo(tech.icon);
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + index * 0.12, duration: 0.5, ease: 'easeOut' }}
                      className={`absolute ${tech.position} z-20 animate-float-soft`}
                      style={{ animationDelay: `${index * 0.9}s` }}
                    >
                      <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0C132B]/85 px-2 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md sm:gap-2 sm:px-2.5 sm:py-2">
                        {url && <img src={url} alt="" draggable={false} className="h-4 w-4 object-contain sm:h-5 sm:w-5" loading="lazy" />}
                        <span className="text-[10px] font-semibold text-white/90 sm:text-xs">{tech.name}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          <motion.p {...fadeUp(0.32)} className="mt-5 max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
            I build clean, functional, and user-friendly digital products across web and mobile —
            from modern frontend interfaces to Laravel-powered applications and Flutter mobile UI.
          </motion.p>

          <motion.div {...fadeUp(0.38)} className="mt-5 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <a href="#projects" onClick={scrollToProjects} className="btn-primary group w-full sm:w-auto">
              <span className="absolute inset-0 rounded-xl bg-white/0 transition-colors duration-300 group-hover:bg-white/10" />
              <span className="relative">View My Projects</span>
              <ArrowRightIcon className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={cvUrl} download className="btn-ghost w-full sm:w-auto">
              Download Resume
              <DownloadIcon className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.44)} className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-text-secondary/60">
              Find me on
            </span>
            <span className="hidden h-px w-8 bg-white/10 sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="icon-button"
                  aria-label={link.name}
                  title={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
