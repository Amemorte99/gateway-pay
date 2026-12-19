import Link from "next/link";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { PaymentMethodIcon } from "@/components/payment-method-icon";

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
  { label: "Identifiants chiffrés", detail: "AES-256-GCM, jamais stockés en clair" },
  { label: "Architecture extensible", detail: "Un fournisseur de plus, zéro redéploiement" },
  { label: "Zone CEMAC", detail: "Pensé pour le Tchad, prêt pour la région" },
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
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <section className="grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
            Agrégateur de paiement — Tchad &amp; zone CEMAC
          </span>
          <h1 className="max-w-xl text-balance text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Une passerelle de paiement pensée pour accueillir chaque nouvel opérateur.
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-8 text-muted">
            Mobile money, carte bancaire, virement, wallets internationaux : un seul espace admin pour
            brancher les identifiants d&apos;un fournisseur, et toute la plateforme les récupère aussitôt.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/payments/new"
              className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-card transition-all duration-150 hover:bg-primary-hover hover:shadow-elevated active:scale-[0.98]"
            >
              Lancer un paiement test
            </Link>
            <Link
              href="/transactions"
              className="rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground shadow-card transition-all duration-150 hover:bg-surface-raised hover:shadow-elevated active:scale-[0.98]"
            >
              Voir les transactions
            </Link>
            <Link
              href="/admin/providers"
              className="flex items-center px-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
            >
              Espace admin →
            </Link>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3">
            {TRUST_POINTS.map((point) => (
              <div key={point.label}>
                <dt className="text-sm font-medium text-foreground">{point.label}</dt>
                <dd className="mt-0.5 text-xs leading-5 text-muted">{point.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex justify-center rounded-3xl border border-border bg-primary-soft p-8 shadow-elevated lg:justify-end">
          <ArchitectureDiagram />
        </div>
      </section>

      <section className="mt-24 sm:mt-28">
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
      </section>

      <section className="mt-24 rounded-3xl border border-border bg-surface p-8 shadow-card sm:p-10">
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
    </div>
  );
}
