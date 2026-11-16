import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from './icons.jsx';

// Only project screenshots are resolved here, so unrelated assets are not
// emitted into the production bundle by a catch-all dynamic URL.
const projectAssets = import.meta.glob('../assets/projects/**/*.{png,jpg,jpeg,webp,avif,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function ProjectCarousel({
  images,
  alt = 'Project screenshot',
  isMobileApp = false,
  rounded = 'rounded-2xl',
  fit = 'cover',
}) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isHovered || reduceMotion || !images || images.length <= 1) return undefined;
    intervalRef.current = window.setInterval(() => {
      setCurrent((value) => (value + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(intervalRef.current);
  }, [isHovered, images]);

  useEffect(() => {
    setCurrent(0);
  }, [images]);

  if (!images || images.length === 0) return null;

  const resolvedImages = images
    .map((image) => projectAssets[`../assets/${image}`])
    .filter(Boolean);

  if (resolvedImages.length === 0) return null;

  const imageFitClass =
    fit === 'contain'
      ? 'object-contain'
      : isMobileApp
        ? 'object-contain p-4 md:p-6'
        : 'object-cover';

  const goPrev = (event) => {
    event?.stopPropagation();
    setCurrent((value) => (value - 1 + images.length) % images.length);
  };
  const goNext = (event) => {
    event?.stopPropagation();
    setCurrent((value) => (value + 1) % images.length);
  };

  return (
    <div
      className={`group relative w-full overflow-hidden bg-[#060B1F]/80 ${rounded}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`w-full ${isMobileApp ? 'aspect-[9/16] max-h-[480px]' : 'aspect-video'}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current}
            src={resolvedImages[current]}
            alt={`${alt} — screenshot ${current + 1} of ${images.length}`}
            initial={{ opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`h-full w-full ${imageFitClass}`}
          />
        </AnimatePresence>
      </div>

      {isMobileApp && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#060B1F]/60 to-transparent" aria-hidden="true" />
      )}

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white opacity-70 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary/70 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white opacity-70 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary/70 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>

          {images.length <= 5 ? (
            <div className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setCurrent(index);
                  }}
                  aria-label={`Go to image ${index + 1}`}
                  aria-current={index === current ? 'true' : undefined}
                  className="flex h-8 w-7 items-center justify-center rounded-full"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      index === current ? 'w-5 bg-white' : 'w-1.5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                </button>
              ))}
            </div>
          ) : (
            <div
              className="absolute bottom-3 left-1/2 h-1 w-24 -translate-x-1/2 overflow-hidden rounded-full bg-white/20"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-white/80 transition-[width] duration-500"
                style={{ width: `${((current + 1) / images.length) * 100}%` }}
              />
            </div>
          )}

          <div className="absolute right-3 top-3 rounded-full border border-white/10 bg-black/50 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
            {current + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  );
}

export default ProjectCarousel;
