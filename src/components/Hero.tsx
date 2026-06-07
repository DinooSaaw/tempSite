import { useCallback, useEffect, useRef, useState } from 'react';
import { WatchImage } from './WatchImage';
import { cn } from '../utils/cn';

const SLIDE_INTERVAL_MS = 60_000;

const slides = [
  {
    label: 'Custom watch workshop',
    atmosphere: 'opacity-100',
  },
  {
    label: 'Skeleton movement detail',
    atmosphere: 'opacity-80',
  },
  {
    label: 'Bespoke luxury bracelet',
    atmosphere: 'opacity-90',
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const timerRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    timerRef.current = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
  }, []);

  useEffect(() => {
    startTimer();

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [startTimer]);

  const handleSlideClick = (index: number) => {
    setActiveSlide(index);
    startTimer();
  };

  return (
    <section id="home" className="relative min-h-[760px] overflow-hidden bg-ink pt-28 sm:pt-32 lg:min-h-[712px] lg:pt-[102px]">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 px-5 lg:grid-cols-[430px_1fr] lg:px-0">
        <div className="relative z-20 flex min-h-[460px] flex-col justify-center pt-8 lg:min-h-[590px] lg:justify-start lg:pl-8 lg:pt-[182px]">
          <div className="pointer-events-none absolute left-[-18px] top-[80px] z-[-1] hidden h-[270px] w-[400px] text-gold-400 opacity-85 sm:block lg:top-12">
            <span className="absolute left-12 top-0 origin-left scale-x-[.68] font-script text-[132px] leading-none text-gold-400 lg:text-[164px]">
              Custom
            </span>
            <span className="absolute left-[74px] top-[5px] h-[245px] w-[245px] -rotate-[31deg] rounded-full border border-gold-400" />
            <span className="absolute left-[148px] top-[28px] h-[92px] w-[158px] -rotate-[31deg] rounded-full border border-gold-400" />
          </div>

          <h1 className="mt-20 max-w-[520px] font-display text-[60px] font-black uppercase leading-[0.82] tracking-[-0.055em] text-white sm:text-[86px] lg:mt-0 lg:text-[82px]">
            Watches
          </h1>
          <p className="mt-9 max-w-[300px] font-display text-[20px] leading-[1.25] text-white sm:text-[22px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
          <a href="#featured" className="watch-focus-ring mt-8 inline-flex w-fit border border-gold-400 bg-gold-400 px-8 py-4 font-display text-[20px] font-bold uppercase text-white transition hover:bg-gold-300">
            Shop Watches
          </a>
        </div>

        <div className="clip-hero relative -ml-4 hidden min-h-[590px] bg-panel lg:block">
          <div className="absolute inset-0 bg-vignette" />
          <div
            className={cn(
              'absolute inset-0 bg-[radial-gradient(circle_at_58%_45%,rgba(255,255,255,.14),transparent_30%),radial-gradient(circle_at_52%_42%,rgba(201,139,53,.17),transparent_26%)] transition-opacity duration-700',
              slides[activeSlide].atmosphere,
            )}
          />
          <div className="absolute right-[-16px] top-[8px] h-[585px] w-[640px] opacity-90">
            <WatchImage alt="Skeleton custom watch close up" priority imageClassName="scale-[1.08]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20" />
        </div>
      </div>

      <div className="absolute bottom-[118px] left-1/2 z-30 hidden -translate-x-1/2 items-center gap-5 rounded-full bg-black/10 px-2 py-2 backdrop-blur-[1px] lg:flex" role="tablist" aria-label="Hero slides">
        {slides.map((slide, index) => (
          <button
            key={slide.label}
            type="button"
            aria-label={`Show ${slide.label}`}
            aria-selected={activeSlide === index}
            className={cn('h-[5px] w-14 rounded-full transition duration-300', activeSlide === index ? 'bg-gold-400' : 'bg-white/45 hover:bg-white/70')}
            onClick={() => handleSlideClick(index)}
          />
        ))}
      </div>
    </section>
  );
}
