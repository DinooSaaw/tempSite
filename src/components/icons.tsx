import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" {...props}>
      <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="2.6" />
      <path d="m21.2 21.2 8 8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function CartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true" fill="none" {...props}>
      <path d="M3 5h4l3 16h16l4-11H10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="13" cy="28" r="2" fill="currentColor" />
      <circle cx="25" cy="28" r="2" fill="currentColor" />
      <path d="M12 14h17M14 10l1.4 11M21 10v11M28 10l-3 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" fill="none" {...props}>
      <path d="M4 8h20M4 14h20M4 20h20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" {...props}>
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" fill="none" {...props}>
      <path d="m7 7 14 14M21 7 7 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function WrenchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" {...props}>
      <path d="M32.5 7.5a11 11 0 0 0-13 13L7 33v8h8l12.5-12.5a11 11 0 0 0 13-13l-7 7-8-8 7-7Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" {...props}>
      <circle cx="24" cy="24" r="17" stroke="currentColor" strokeWidth="2.8" />
      <path d="M24 13v12l8 5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" fill="none" {...props}>
      <path d="M28 5 49 13v14c0 12-8.8 20.5-21 24-12.2-3.5-21-12-21-24V13l21-8Z" stroke="currentColor" strokeWidth="3" />
      <path d="m17 28 8 8 15-17" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GearWatchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" fill="none" {...props}>
      <circle cx="28" cy="28" r="21" stroke="currentColor" strokeWidth="2.4" strokeDasharray="3 5" />
      <circle cx="28" cy="28" r="14" stroke="currentColor" strokeWidth="1.4" />
      <path d="M28 15v13l9 5M28 4v7M28 45v7M4 28h7M45 28h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MedalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" fill="none" {...props}>
      <path d="m18 35-4 16 14-8 14 8-4-16" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M28 4 33 9l7-1 2 7 6 4-3 7 3 7-6 4-2 7-7-1-5 5-5-5-7 1-2-7-6-4 3-7-3-7 6-4 2-7 7 1 5-5Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="28" cy="26" r="11" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function AwardBadgeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M16 3c-.625 0-1.246.211-1.781.594L12.563 4.75 10.656 5h-.063l-.031.031c-1.274.285-2.246 1.289-2.532 2.563L8 7.625v.031l-.25 1.938-1.156 1.5-.031.031v.031c-.7 1.117-.731 2.559.031 3.625l1.187 1.657.313 1.718-3.219 4.907-1.031 1.53h4.781l1.156 2.688L10.5 29l1.031-1.563 3.156-4.75c.848.348 1.805.38 2.625 0l3.157 4.75L21.5 29l.719-1.719 1.156-2.687h4.781l-1.031-1.531L24 18.313l.25-1.876 1.156-1.656.031-.031v-.031c.7-1.117.731-2.527-.031-3.594L24.25 9.47l-.375-1.875h.031c-.004-.024-.027-.04-.031-.063C23.695 6.223 22.66 5.16 21.344 5h-.032l-1.875-.25-1.656-1.156C17.246 3.211 16.625 3 16 3Zm0 2.031c.23 0 .457.07.625.188l1.781 1.281.219.156.25.032 2.188.312h.03c.45.05.762.363.813.813v.062l.406 2.219.032.219.156.187 1.281 1.781c.239.332.27.895-.031 1.375l-1.406 1.969-.032.25L22 18.063v.03c-.02.165-.074.317-.156.438l-.063.032v.03c-.144.173-.343.286-.594.313h-.062l-2.281.407-.25.03-.188.157-1.781 1.281c-.332.239-.926.27-1.406-.031l-1.625-1.25-.188-.156-.281-.032L10.937 19h-.03c-.31-.035-.548-.195-.688-.438a.965.965 0 0 1-.125-.375v-.062l-.406-2.281-.032-.25-.156-.188-1.281-1.781c-.239-.332-.27-.926.031-1.406l1.25-1.625.156-.188.032-.281.28-2.094c.005-.015.028-.015.032-.031.125-.488.512-.875 1-1 .016-.004.016-.027.031-.031l2.094-.281.25-.032.219-.156 1.781-1.281c.168-.118.395-.188.625-.188Zm6.906 15.219 1.532 2.344H22.03l-.25.625-.687 1.594-2.125-3.25.469-.344 1.968-.344v.031c.024-.004.04-.027.063-.031a3.337 3.337 0 0 0 1.437-.625Zm-13.812.031c.426.383.969.649 1.562.719h.031l1.907.25.437.344-2.125 3.219-.687-1.594-.25-.625H7.562Z" />
    </svg>
  );
}
