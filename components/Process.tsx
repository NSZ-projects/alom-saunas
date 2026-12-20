import type { CSSProperties } from 'react';

import { PROCESS } from '@/content/site';

/* Layout constants for the timeline, in px: node diameter, the breathing room
   between a node and its connecting line, and the gaps between steps. */
const NODE = 40;
const CLEAR = 12;
const COL_GAP = 40;
const ROW_GAP = 48;

/**
 * Five steps on one connected line: across the page from 1180px (one column per
 * step, the line running through the numbered nodes and ending in a chevron),
 * and down the left edge below that. Each segment fades from its step's accent
 * into the next one's, and draws in when the list reveals (see .timeline-seg).
 */
export const Process = () => (
  <section className="section border-ink/10 border-t pb-[clamp(40px,4.4vw,72px)]" id="process">
    <div className="shell">
      <div data-reveal>
        <p className="eyebrow text-copper">{PROCESS.eyebrow}</p>
        <h2 className="display mt-6 max-w-[24ch]">{PROCESS.heading}</h2>
      </div>

      <ol
        className="mt-10 grid grid-cols-1 min-[760px]:mt-14 min-[1180px]:grid-cols-5"
        data-reveal
        style={{ columnGap: COL_GAP, rowGap: ROW_GAP } as CSSProperties}
      >
        {PROCESS.steps.map(({ accent, body, closing, name, numeral }, index) => {
          const next = PROCESS.steps[index + 1]?.accent;
          const last = !next;

          return (
            <li
              className="relative max-w-[720px] pl-[64px] min-[1180px]:max-w-none min-[1180px]:pt-[64px] min-[1180px]:pl-0"
              key={numeral}
            >
              <span
                aria-hidden
                className="bg-bone absolute top-0 left-0 flex items-center justify-center rounded-full border font-serif text-[15px] leading-none"
                style={{ borderColor: accent, color: accent, height: NODE, width: NODE }}
              >
                {numeral}
              </span>

              {/* Horizontal segment: node to next node, or out to a chevron after the last. */}
              <span
                aria-hidden
                className="timeline-seg timeline-seg-x absolute hidden h-px min-[1180px]:block"
                style={
                  {
                    '--i': index,
                    top: NODE / 2,
                    left: NODE + CLEAR,
                    right: last ? 0 : -(COL_GAP - CLEAR),
                    background: `linear-gradient(to right, ${accent}, ${next ?? accent})`,
                  } as CSSProperties
                }
              >
                {last && (
                  <svg
                    className="absolute -top-[4.5px] -right-px"
                    fill="none"
                    height="10"
                    stroke={accent}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 6 10"
                    width="6"
                  >
                    <path d="M1 1l4 4-4 4" />
                  </svg>
                )}
              </span>

              {/* Vertical segment: down the left edge to the next node. */}
              {!last && (
                <span
                  aria-hidden
                  className="timeline-seg timeline-seg-y absolute w-px min-[1180px]:hidden"
                  style={
                    {
                      '--i': index,
                      left: NODE / 2 - 0.5,
                      top: NODE + CLEAR,
                      bottom: -(ROW_GAP - CLEAR),
                      background: `linear-gradient(to bottom, ${accent}, ${next})`,
                    } as CSSProperties
                  }
                />
              )}

              <h3 className="pt-[7px] font-serif text-[22px] leading-[1.2] font-normal min-[1180px]:pt-0 min-[1180px]:leading-snug">
                <span className="sr-only">Step {index + 1}: </span>
                {name}
              </h3>
              <p className="text-ink/70 mt-3 text-sm leading-[1.85]">{body}</p>
              {closing && <p className="mt-4 font-serif text-[16px] leading-[1.5]">{closing}</p>}
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);
