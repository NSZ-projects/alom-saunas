interface FlameMarkProps {
  className?: string;
  color?: string;
  height?: number;
}

/** The Álom flame on its own — used as the bullet ahead of section eyebrows. */
export const FlameMark = ({
  className,
  color = 'var(--color-copper)',
  height = 16,
}: FlameMarkProps) => (
  <svg
    aria-hidden
    className={className}
    height={height}
    viewBox="0 0 72 120"
    width={(height * 72) / 120}
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill={color}>
      <path d="M43 2C55 15 58 31 51 43C44 55 28 62 22 75C17 87 20 100 31 110C14 105 4 92 6 76C8 60 20 49 31 39C42 29 47 16 43 2Z" />
      <path d="M55 47C66 59 69 74 64 87C59 100 48 109 33 112C41 103 42 93 39 83C36 72 44 58 55 47Z" />
    </g>
  </svg>
);
