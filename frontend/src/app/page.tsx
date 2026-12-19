import Link from "next/link";
import { ArchitectureDiagram } from "@/components/architecture-diagram";

const ROADMAP = [
  {
    code: "01",
    initials: "AM",
    name: "Airtel Money",
    status: "En production",
    statusColor: "text-success",
    dotColor: "bg-success",
    iconBg: "bg-success-soft text-success",
    description: "Collecte et remise mobile money, intégration active sur la plateforme.",
  },
  {
    code: "02",
    initials: "FZ",
    name: "Flooz (Moov Africa)",
    status: "En préparation",
    statusColor: "text-warning",
    dotColor: "bg-warning",
    iconBg: "bg-warning-soft text-warning",
    description: "Prochain opérateur à intégrer, pour couvrir l'autre grand réseau mobile money du pays.",
  },
  {
    code: "03",
    initials: "CB",
    name: "Carte bancaire",
    status: "À l'étude",
    statusColor: "text-muted",
    dotColor: "bg-muted",
    iconBg: "bg-surface-raised text-muted",
    description: "Visa / Mastercard via GIMAC, pour la clientèle entreprise et le paiement en ligne.",
  },
  {
    code: "04",
    initials: "PP",
    name: "PayPal / Stripe",
    status: "À l'étude",
    statusColor: "text-muted",
    dotColor: "bg-muted",
    iconBg: "bg-surface-raised text-muted",
    description: "Pour la diaspora et les clients internationaux, sous réserve d'éligibilité pays.",
  },
];

const PRINCIPLES = [
  {
    title: "Un contrat commun",
    description:
      "Chaque moyen de paiement implémente la même interface : payin, payout, consultation de statut.",
  },
  {
    title: "Un registre qui route",
    description:
      "Le registre choisit dynamiquement le bon opérateur, sans que le reste de l'application n'ait à le savoir.",
  },
  {
    title: "Une extension, pas une modification",
    description:
      "Ajouter un opérateur revient à ajouter une classe — jamais à modifier celles déjà en production.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <section className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className="flex flex-col gap-6">
          <h1 className="max-w-xl text-balance text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Une passerelle de paiement pensée pour accueillir chaque nouvel opérateur.
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-8 text-muted">
            Airtel Money est en production aujourd&apos;hui. Flooz, les cartes bancaires et les
            moyens de paiement internationaux viennent s&apos;ajouter sans jamais toucher à ce qui
            fonctionne déjà.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/transactions"
              className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-[background-color,box-shadow,transform] duration-150 hover:bg-primary-hover hover:shadow-md active:scale-[0.98]"
            >
              Voir les transactions
            </Link>
            <Link
              href="/payments/new"
              className="rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-[background-color,box-shadow,transform] duration-150 hover:bg-surface-raised hover:shadow-md active:scale-[0.98]"
            >
              Lancer un paiement test
            </Link>
          </div>
        </div>
        <div className="flex justify-center rounded-xl border border-border bg-primary-soft p-8 lg:justify-end">
          <ArchitectureDiagram />
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-base font-medium text-foreground">Opérateurs</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
          {ROADMAP.map((item, index) => (
            <div
              key={item.code}
              className={`flex flex-col gap-3 px-5 py-5 transition-colors duration-150 hover:bg-surface-raised/60 sm:flex-row sm:items-center sm:gap-6 ${
                index > 0 ? "border-t border-border" : ""
              }`}
            >
              <div className="flex items-center gap-3 sm:w-64 sm:shrink-0">
                <span className="w-6 shrink-0 font-mono text-sm text-muted">{item.code}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${item.iconBg}`}
                >
                  {item.initials}
                </span>
                <div>
                  <div className="font-medium text-foreground">{item.name}</div>
                  <div className={`mt-0.5 flex items-center gap-1.5 text-sm ${item.statusColor}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${item.dotColor}`} />
                    {item.status}
                  </div>
                </div>
              </div>
              <p className="text-pretty text-sm leading-6 text-muted sm:pl-0">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 rounded-xl border border-border bg-surface p-8 shadow-sm">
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
