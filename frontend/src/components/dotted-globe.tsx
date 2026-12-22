/**
 * Decorative dotted-globe texture echoing the ANTAVY mark's own globe motif —
 * used as a faint background layer on dark panels, never as a standalone logo.
 */
export function DottedGlobe({ className }: { className?: string }) {
  const rows = 9;
  const cols = 18;
  const dots: { cx: number; cy: number; r: number; o: number }[] = [];

  for (let row = 0; row < rows; row++) {
    const v = (row / (rows - 1)) * 2 - 1; // -1..1
    const rowRadius = Math.sqrt(Math.max(0, 1 - v * v));
    const count = Math.max(4, Math.round(cols * rowRadius));
    for (let i = 0; i < count; i++) {
      const u = (i / count) * 2 * Math.PI;
      const x = 50 + Math.cos(u) * rowRadius * 46;
      const y = 50 + v * 46;
      const edgeFade = rowRadius;
      dots.push({ cx: x, cy: y, r: 0.55 + edgeFade * 0.35, o: 0.18 + edgeFade * 0.3 });
    }
  }

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="currentColor" opacity={d.o} />
      ))}
    </svg>
  );
}
