export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="Gateway-Pay"
    >
      <rect x="1" y="1" width="30" height="30" rx="8" fill="var(--color-primary)" />
      <path
        d="M10 10 L17 16 L10 22"
        stroke="var(--color-accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M17 10 L24 16 L17 22"
        stroke="var(--color-primary-foreground)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
