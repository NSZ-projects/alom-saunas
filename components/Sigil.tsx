import { SigilName } from '@/content/site';

/**
 * The four Álom service sigils, inlined from Brand/brand-svg/sigils/symbols so
 * the stroke can take a colour from the surrounding section. Fine 3.5-unit
 * monoline construction — do not thicken, stretch or fill them.
 */
const PATHS: Record<SigilName, React.ReactNode> = {
  fire: (
    <g transform="translate(20 1) scale(1.2)">
      <path d="M43 2C55 15 58 31 51 43C44 55 28 62 22 75C17 87 20 100 31 110C14 105 4 92 6 76C8 60 20 49 31 39C42 29 47 16 43 2Z" />
      <path d="M55 47C66 59 69 74 64 87C59 100 48 109 33 112C41 103 42 93 39 83C36 72 44 58 55 47Z" />
    </g>
  ),
  steam: (
    <path d="M31 113C18 97 35 82 48 69C61 56 64 40 59 21M57 116C42 98 60 81 73 67C86 53 88 36 82 16M82 111C69 95 85 80 97 67C108 55 110 42 105 29" />
  ),
  ice: (
    <>
      <path d="M12 103L39 58L55 68L75 18L115 103Z" />
      <path d="M39 58L60 103M55 68L75 18L86 103M75 18L99 103" />
      <path d="M9 112C23 107 34 117 48 112C62 107 73 117 87 112C101 107 111 116 121 112" />
    </>
  ),
  gym: (
    <>
      <path d="M17 64H111M17 48V80M29 41V87M41 51V77M87 51V77M99 41V87M111 48V80" />
      <path d="M41 58H87M41 70H87" />
    </>
  ),
};

const LABELS: Record<SigilName, string> = {
  fire: 'Fire sigil',
  steam: 'Steam sigil',
  ice: 'Ice sigil',
  gym: 'Gym sigil',
};

interface SigilProps {
  color: string;
  name: SigilName;
  size?: number;
}

export const Sigil = ({ color, name, size = 38 }: SigilProps) => (
  <svg
    aria-label={LABELS[name]}
    height={size}
    role="img"
    viewBox="0 0 128 128"
    width={size}
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5}>
      {PATHS[name]}
    </g>
  </svg>
);
