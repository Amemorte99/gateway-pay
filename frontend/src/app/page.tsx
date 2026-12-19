import Link from "next/link";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { PaymentMethodIcon } from "@/components/payment-method-icon";
import { PaymentStackVisual } from "@/components/payment-stack-visual";
import { DottedGlobe } from "@/components/dotted-globe";

const METHODS = [
  {
    category: "MOBILE_MONEY" as const,
    name: "Airtel Money",
    status: "Éligibilité en production",
    tone: "success" as const,
  },
  {
    category: "MOBILE_MONEY" as const,
    name: "Moov Money",
    status: "Prêt à brancher",
    tone: "neutral" as const,
  },
  {
    category: "MOBILE_MONEY" as const,
    name: "Orange Money",
    status: "Prêt à brancher",
    tone: "neutral" as const,
  },
  {
    category: "MOBILE_MONEY" as const,
    name: "Wave",
    status: "Prêt à brancher",
    tone: "neutral" as const,
  },
  {
    category: "CARD" as const,
    name: "Carte bancaire",
    status: "Prêt à brancher",
    tone: "neutral" as const,
  },
  {
    category: "WALLET" as const,
    name: "PayPal",
    status: "Prêt à brancher",
    tone: "neutral" as const,
  },
  {
    category: "BANK_TRANSFER" as const,
    name: "Virement bancaire",
    status: "Prêt à brancher",
    tone: "neutral" as const,
  },
];

const TONE_STYLES = {
  success: "text-success",
  neutral: "text-muted",
};

const TRUST_POINTS = [
  {
    label: "Identifiants chiffrés",
    detail: "AES-256-GCM, jamais stockés en clair",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
        <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: "Architecture extensible",
    detail: "Un fournisseur de plus, zéro redéploiement",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: "Zone CEMAC",
    detail: "Pensé pour le Tchad, prêt pour la région",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3.5 12h17M12 3.5a13 13 0 0 1 0 17 13 13 0 0 1 0-17Z" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
];

const PRINCIPLES = [
  {
    title: "Un contrat commun",
    description:
      "Chaque moyen de paiement implémente la même interface : payin, payout, consultation de statut.",
  },
  {
    title: "Un coffre-fort d'identifiants",
    description:
      "Les identifiants de chaque fournisseur sont saisis une fois dans l'espace admin, chiffrés, puis récupérés automatiquement par la passerelle à chaque appel.",
  },
  {
    title: "Une extension, pas une modification",
    description:
      "Brancher un nouveau fournisseur revient à l'activer dans l'admin — jamais à modifier ce qui est déjà en production.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden text-primary-foreground" style={{ background: "var(--gradient-brand)" }}>
        <DottedGlobe className="pointer-events-none absolute -top-16 -right-24 h-[34rem] w-[34rem] text-white sm:-right-10" />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pt-16 pb-28 sm:pt-20 sm:pb-36 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              Agrégateur de paiement — Tchad &amp; zone CEMAC
            </span>
            <h1 className="max-w-xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">
              Une passerelle de paiement pensée pour accueillir chaque nouvel opérateur.
            </h1>
            <p className="max-w-lg text-pretty text-lg leading-8 text-white/75">
              Mobile money, carte bancaire, virement, wallets internationaux : un seul espace admin pour
              brancher les identifiants d&apos;un fournisseur, et toute la plateforme les récupère aussitôt.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/payments/new"
                className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white shadow-glow-accent transition-all duration-150 hover:bg-accent-hover active:scale-[0.98]"
              >
                Lancer un paiement test
              </Link>
              <Link
                href="/transactions"
                className="rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-medium backdrop-blur-sm transition-all duration-150 hover:bg-white/15 active:scale-[0.98]"
              >
                Voir les transactions
              </Link>
              <Link
                href="/admin/providers"
                className="flex items-center px-2 text-sm font-medium text-white/70 transition-colors duration-150 hover:text-white"
              >
                Espace admin →
              </Link>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              {TRUST_POINTS.map((point) => (
                <div key={point.label} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80">
                    {point.icon}
                  </span>
                  <div>
                    <dt className="text-sm font-medium">{point.label}</dt>
                    <dd className="mt-0.5 text-xs leading-5 text-white/60">{point.detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="hidden justify-center lg:flex">
            <PaymentStackVisual />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <section className="relative -mt-14 sm:-mt-20">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-elevated sm:p-8">
            <div className="flex items-end justify-between">
              <h2 className="text-base font-medium text-foreground">Moyens de paiement</h2>
              <span className="text-xs text-muted">{METHODS.length} fournisseurs cartographiés</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {METHODS.map((method) => (
                <div
                  key={method.name}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-card transition-all duration-150 hover:-translate-y-0.5 hover:shadow-elevated"
                >
                  <PaymentMethodIcon category={method.category} />
                  <div>
                    <div className="text-sm font-medium text-foreground">{method.name}</div>
                    <div className={`mt-0.5 text-xs ${TONE_STYLES[method.tone]}`}>{method.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 sm:mt-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
            <div>
              <h2 className="text-base font-medium text-foreground">Comment c&apos;est câblé</h2>
              <p className="mt-2 max-w-md text-pretty text-sm leading-6 text-muted">
                Le registre résout le bon fournisseur à l&apos;exécution, en lisant sa configuration dans le
                coffre-fort d&apos;identifiants plutôt que dans le code.
              </p>
            </div>
            <div className="flex justify-center rounded-3xl border border-border bg-primary-soft p-8 shadow-card">
              <ArchitectureDiagram />
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-border bg-surface p-8 shadow-card sm:p-10">
          <h2 className="text-base font-medium text-foreground">Comment ça tient dans le temps</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title}>
                <h3 className="font-medium text-foreground">{principle.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-6 text-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="h-16 sm:h-20" />
      </div>
    </div>
  );
}
