import { TRUST_ITEMS } from '@/content/site';

type IconName = (typeof TRUST_ITEMS)[number]['icon'];

const ICONS: Record<IconName, React.ReactNode> = {
  flame: (
    <path d="M10 2c-3 3.5-5 6-5 9a5 5 0 0 0 10 0c0-1.6-.8-3-2-4 .2 1.4-.5 2.2-1.3 2.8.4-2.6-.6-5.3-1.7-7.8Z" />
  ),
  pin: (
    <>
      <path d="M10 18s6-5.4 6-9.6A6 6 0 0 0 4 8.4C4 12.6 10 18 10 18Z" />
      <circle cx="10" cy="8.2" r="2" />
    </>
  ),
  house: (
    <>
      <path d="M3 10 10 3l7 7" />
      <path d="M5 8.5V17h10V8.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="10" cy="4" r="1.6" />
      <path d="M9.2 5.4 5 17M10.8 5.4 15 17M6.6 12.6h6.8" />
    </>
  ),
};

export const TrustBar = () => (
  <section className="bg-ink text-bone px-[clamp(24px,5vw,48px)] py-[clamp(24px,2.8vw,40px)]">
    {/* Four across when there is room, then two, then one — never a ragged three. */}
    <ul className="mx-auto grid max-w-[1100px] grid-cols-1 gap-x-[clamp(28px,4vw,56px)] gap-y-5 min-[600px]:grid-cols-2 min-[1080px]:grid-cols-4">
      {TRUST_ITEMS.map(({ icon, label }) => (
        <li className="flex items-start gap-3" key={label}>
          <svg
            aria-hidden
            className="mt-px shrink-0"
            fill="none"
            height="15"
            stroke="var(--color-ember)"
            strokeWidth="1.4"
            viewBox="0 0 20 20"
            width="15"
            xmlns="http://www.w3.org/2000/svg"
          >
            {ICONS[icon]}
          </svg>
          <span className="text-bone/72 text-[11px] font-medium tracking-[0.16em] uppercase">
            {label}
          </span>
        </li>
      ))}
    </ul>
  </section>
);
