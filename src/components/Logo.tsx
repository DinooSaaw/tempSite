export function Logo() {
  return (
    <a href="#home" className="watch-focus-ring inline-flex items-center gap-3" aria-label="Logo Poggers home">
      <div className="relative h-24 w-28 text-gold-400 sm:h-28 sm:w-32">
        <span className="absolute left-4 top-12 font-display text-[29px] leading-none tracking-wide sm:text-[34px]">
          LOGO
        </span>
        <span className="absolute left-[39px] top-[76px] font-sans text-[8px] uppercase tracking-[0.28em] text-gold-700 sm:left-[44px] sm:top-[86px]">
          Poggers
        </span>
        <span className="absolute left-[54px] top-[18px] h-10 w-[2px] -rotate-[17deg] bg-gold-400" />
        {Array.from({ length: 9 }).map((_, index) => (
          <span
            key={index}
            className="absolute left-[58px] top-[26px] h-[8px] w-[2px] origin-[1px_28px] bg-gold-400"
            style={{ transform: `rotate(${index * 30 - 120}deg) translateY(-25px)` }}
          />
        ))}
      </div>
    </a>
  );
}
