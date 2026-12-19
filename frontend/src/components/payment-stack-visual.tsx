import { PaymentMethodIcon } from "@/components/payment-method-icon";

const CARDS = [
  { category: "MOBILE_MONEY" as const, label: "Mobile money", rotate: "-rotate-6", offset: "translate-y-2" },
  { category: "CARD" as const, label: "Carte bancaire", rotate: "rotate-0", offset: "-translate-y-2" },
  { category: "BANK_TRANSFER" as const, label: "Virement", rotate: "rotate-6", offset: "translate-y-4" },
];

export function PaymentStackVisual() {
  return (
    <div className="relative flex h-full w-full max-w-sm items-center justify-center py-6">
      {CARDS.map((card, i) => (
        <div
          key={card.label}
          className={`absolute w-56 rounded-2xl border border-white/15 bg-white/10 p-5 shadow-elevated backdrop-blur-md transition-transform duration-300 ${card.rotate} ${card.offset}`}
          style={{ zIndex: i, left: `${i * 18}px` }}
        >
          <PaymentMethodIcon category={card.category} tone="on-dark" />
          <div className="mt-4 text-sm font-medium text-white">{card.label}</div>
          <div className="mt-1 h-1.5 w-20 rounded-full bg-white/20" />
          <div className="mt-2 h-1.5 w-12 rounded-full bg-white/15" />
        </div>
      ))}
    </div>
  );
}
