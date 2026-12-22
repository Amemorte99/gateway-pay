"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogoMark } from "@/components/logo-mark";
import { clearAdminToken } from "@/lib/admin-auth";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/transactions", label: "Transactions" },
  { href: "/payments/new", label: "Nouveau paiement" },
  { href: "/payments/transfer", label: "Transfert" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const inAdminArea = pathname.startsWith("/admin/providers");

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark className="h-9 w-auto" />
          <span className="text-base font-medium text-foreground">Gateway-Pay</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-6">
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
          {inAdminArea ? (
            <button
              type="button"
              onClick={() => {
                clearAdminToken();
                router.push("/admin/login");
              }}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors duration-150 hover:border-danger/40 hover:text-danger"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                <path d="M8 4.5H5.5A1.5 1.5 0 0 0 4 6v8a1.5 1.5 0 0 0 1.5 1.5H8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M9 10h7m0 0-2.5-2.5M16 10l-2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Déconnexion
            </button>
          ) : (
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
          )}
        </nav>
      </div>
    </header>
  );
}
