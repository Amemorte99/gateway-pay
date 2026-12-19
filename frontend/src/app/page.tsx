import Link from "next/link";
import { ArchitectureDiagram } from "@/components/architecture-diagram";

const ROADMAP = [
  {
    code: "01",
    name: "Airtel Money",
    status: "En production",
    statusColor: "text-success",
    dotColor: "bg-success",
    description: "Collecte et remise mobile money, intégration active sur la plateforme.",
  },
  {
    code: "02",
    name: "Flooz (Moov Africa)",
    status: "En préparation",
    statusColor: "text-warning",
    dotColor: "bg-warning",
    description: "Prochain opérateur à intégrer, pour couvrir l'autre grand réseau mobile money du pays.",
  },
  {
    code: "03",
    name: "Carte bancaire",
    status: "À l'étude",
    statusColor: "text-muted",
    dotColor: "bg-muted",
    description: "Visa / Mastercard via GIMAC, pour la clientèle entreprise et le paiement en ligne.",
  },
  {
    code: "04",
    name: "PayPal / Stripe",
    status: "À l'étude",
    statusColor: "text-muted",
    dotColor: "bg-muted",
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
          <h1 className="max-w-xl text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Une passerelle de paiement pensée pour accueillir chaque nouvel opérateur.
          </h1>
          <p className="max-w-lg text-lg leading-8 text-muted">
            Airtel Money est en production aujourd&apos;hui. Flooz, les cartes bancaires et les
            moyens de paiement internationaux viennent s&apos;ajouter sans jamais toucher à ce qui
            fonctionne déjà.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/transactions"
              className="rounded px-5 py-3 text-sm font-medium bg-primary text-primary-foreground transition-opacity hover:opacity-90"
            >
              Voir les transactions
            </Link>
            <Link
              href="/payments/new"
              className="rounded border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-raised"
            >
              Lancer un paiement test
            </Link>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <ArchitectureDiagram />
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-base font-medium text-foreground">Opérateurs</h2>
        <div className="mt-4 border-t border-border">
          {ROADMAP.map((item) => (
            <div
              key={item.code}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border py-5 sm:grid-cols-[2.5rem_14rem_8rem_1fr]"
            >
              <span className="font-mono text-sm text-muted">{item.code}</span>
              <span className="font-medium text-foreground">{item.name}</span>
              <span className={`flex items-center gap-1.5 text-sm ${item.statusColor}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${item.dotColor}`} />
                {item.status}
              </span>
              <p className="text-sm leading-6 text-muted sm:col-start-4">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-base font-medium text-foreground">Comment ça tient dans le temps</h2>
        <div className="mt-6 grid gap-8 border-l border-border pl-6 sm:grid-cols-3 sm:border-l-0 sm:pl-0">
          {PRINCIPLES.map((principle) => (
            <div key={principle.title} className="sm:border-l sm:border-border sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
              <h3 className="font-medium text-foreground">{principle.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{principle.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
