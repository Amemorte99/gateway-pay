import type { ProviderCategory } from "@/lib/api";

const BACKDROP: Record<ProviderCategory, string> = {
  MOBILE_MONEY: "bg-accent-soft text-accent",
  CARD: "bg-primary-soft text-primary",
  BANK_TRANSFER: "bg-secondary-soft text-secondary",
  WALLET: "bg-success-soft text-success",
};

function Glyph({ category }: { category: ProviderCategory }) {
  switch (category) {
    case "MOBILE_MONEY":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <rect x="7" y="2.5" width="10" height="19" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <line x1="7" y1="17.5" x2="17" y2="17.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="19.3" r="0.9" fill="currentColor" />
        </svg>
      );
    case "CARD":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <rect x="2.5" y="5.5" width="19" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
          <line x1="2.5" y1="9.8" x2="21.5" y2="9.8" stroke="currentColor" strokeWidth="1.6" />
          <line x1="5.5" y1="14.5" x2="10" y2="14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "BANK_TRANSFER":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path d="M12 2.5 L21.5 8 H2.5 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="4.5" y1="10.5" x2="4.5" y2="18" stroke="currentColor" strokeWidth="1.6" />
          <line x1="9.5" y1="10.5" x2="9.5" y2="18" stroke="currentColor" strokeWidth="1.6" />
          <line x1="14.5" y1="10.5" x2="14.5" y2="18" stroke="currentColor" strokeWidth="1.6" />
          <line x1="19.5" y1="10.5" x2="19.5" y2="18" stroke="currentColor" strokeWidth="1.6" />
          <line x1="2.5" y1="20.5" x2="21.5" y2="20.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "WALLET":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M4 7.5a2 2 0 0 1 2-2h11a1.5 1.5 0 0 1 1.5 1.5v2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect x="2.5" y="7.5" width="19" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16.5" cy="14" r="1.4" fill="currentColor" />
        </svg>
      );
  }
}

export function PaymentMethodIcon({
  category,
  className,
  tone = "soft",
}: {
  category: ProviderCategory;
  className?: string;
  tone?: "soft" | "on-dark";
}) {
  const toneClass = tone === "on-dark" ? "bg-white/15 text-white" : BACKDROP[category];
  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClass} ${className ?? ""}`}
    >
      <Glyph category={category} />
    </span>
  );
}
