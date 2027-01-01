/**
 * Illustration for the Restrainify project card: a phone with app limits and a
 * lock. Colours come from the theme tokens.
 */
import type { IllustrationProps } from "./types";

/** Decorative drawing for the Restrainify card. */
export function RestrainifyIllustration({ className }: IllustrationProps) {
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      viewBox="0 0 360 200"
      fill="none"
      className={className}
    >
      <rect
        className="fill-surface-2 stroke-line"
        x="128"
        y="12"
        width="104"
        height="176"
        rx="18"
        strokeWidth="2"
      />
      <rect className="fill-line" x="165" y="20" width="30" height="5" rx="2.5" />
      <path className="stroke-accent-ink" d="M168 68V58a12 12 0 0 1 24 0v10" strokeWidth="6" />
      <rect className="fill-accent-ink" x="158" y="66" width="44" height="34" rx="8" />
      <circle className="fill-surface-2" cx="180" cy="83" r="5" />
      <rect className="fill-line" x="146" y="120" width="68" height="7" rx="3.5" />
      <rect className="fill-accent-ink" x="146" y="120" width="52" height="7" rx="3.5" />
      <rect className="fill-line" x="146" y="140" width="68" height="7" rx="3.5" />
      <rect className="fill-ink-2" x="146" y="140" width="34" height="7" rx="3.5" />
      <rect className="fill-line" x="146" y="160" width="68" height="7" rx="3.5" />
      <rect className="fill-ink-2" x="146" y="160" width="20" height="7" rx="3.5" />
    </svg>
  );
}
