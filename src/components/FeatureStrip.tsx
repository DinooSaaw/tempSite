import { AwardBadgeIcon, ClockIcon, ShieldIcon } from './icons';

const features = [
  {
    title: 'Quality Tested',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
    icon: ShieldIcon,
  },
  {
    title: 'Expert Craftsmanship',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
    icon: ClockIcon,
  },
  {
    title: 'Guarantee',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
    icon: AwardBadgeIcon,
  },
];

export function FeatureStrip() {
  return (
    <section id="quality" className="bg-ink px-5 py-9">
      <div className="mx-auto grid max-w-[980px] gap-8 md:grid-cols-3 md:gap-0">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="flex gap-5 md:px-7">
              {index > 0 && <span className="hidden h-20 w-1 bg-white/35 md:-ml-8 md:mr-9 md:block" aria-hidden="true" />}
              <Icon className="mt-1 h-16 w-16 shrink-0 text-gold-400" />
              <div>
                <h3 className="font-sans text-[15px] uppercase tracking-wide text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 font-sans text-[12px] leading-[1.25] text-white">
                  {feature.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
