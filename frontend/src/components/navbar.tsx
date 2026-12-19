"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/logo-mark";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/transactions", label: "Transactions" },
  { href: "/payments/new", label: "Nouveau paiement" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark className="h-9 w-auto" />
          <span className="text-base font-medium text-foreground">Gateway-Pay</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-6">
          {LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 pb-1 text-sm transition-colors duration-150 ${
                  active
                    ? "border-accent text-foreground"
                    : "border-transparent text-muted hover:border-border hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/admin/providers"
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors duration-150 hover:border-primary hover:text-foreground"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
              <rect x="4.5" y="8.5" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M7 8.5V6a3 3 0 0 1 6 0v2.5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
