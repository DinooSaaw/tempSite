import { ClockIcon, WrenchIcon } from './icons';
import { WatchImage } from './WatchImage';

const promos = [
  {
    id: 'custom',
    title: 'Custom Watches',
    link: 'Explore Custom ->',
    icon: WrenchIcon,
  },
  {
    id: 'refurbished',
    title: 'Refurbished Watches',
    link: 'Explore Refurbished ->',
    icon: ClockIcon,
  },
];

export function PromoGrid() {
  return (
    <section id="custom" className="relative z-20 -mt-16 bg-ink px-5 lg:-mt-20 lg:px-11">
      <div className="mx-auto grid max-w-[1120px] gap-9 md:grid-cols-2 lg:gap-12">
        {promos.map((promo) => {
          const Icon = promo.icon;
          return (
            <article key={promo.id} className="relative min-h-[265px] overflow-hidden bg-panel px-4 py-7 sm:px-7">
              <Icon className="h-11 w-11 text-gold-400" />
              <div className="relative z-10 mt-5 max-w-[255px]">
                <h2 className="font-display text-[30px] font-black uppercase leading-[1.04] tracking-[-0.03em] text-white">
                  {promo.title.split(' ').map((word) => (
                    <span key={word} className="block">{word}</span>
                  ))}
                </h2>
                <p className="mt-4 font-display text-[18px] leading-[1.2] text-white/92">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                </p>
                <a href="#featured" className="watch-focus-ring mt-8 inline-flex font-sans text-[18px] uppercase tracking-wide text-gold-400 underline underline-offset-4 transition hover:text-gold-300">
                  {promo.link}
                </a>
              </div>
              <div className="absolute bottom-[-18px] right-[-18px] h-[278px] w-[245px] sm:right-0">
                <WatchImage alt={`${promo.title} watch`} imageClassName="scale-[1.03]" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
