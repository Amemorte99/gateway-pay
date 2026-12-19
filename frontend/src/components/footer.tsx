import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1 text-xs text-muted">
          <span>Gateway-Pay — passerelle de paiement multi-opérateurs</span>
          <span>Tchad, zone CEMAC</span>
        </div>
        <div className="flex items-center gap-2">
          <Image src="/antavy-logo-full.png" alt="ANTAVY" width={1320} height={451} className="h-6 w-auto" />
        </div>
      </div>
    </footer>
  );
}
