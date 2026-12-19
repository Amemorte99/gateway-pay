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
        </nav>
      </div>
    </header>
  );
}
