import Link from "next/link";

const PROVIDERS = [
  {
    name: "Airtel Money",
    status: "En production",
    statusClass: "bg-success-soft text-success",
    description: "Collecte et remise mobile money, intégration active sur la plateforme.",
  },
  {
    name: "Flooz (Moov Africa)",
    status: "En préparation",
    statusClass: "bg-warning-soft text-warning",
    description: "Prochain moyen de paiement à intégrer, pour couvrir l'autre grand opérateur du pays.",
  },
  {
    name: "Carte bancaire",
    status: "À l'étude",
    statusClass: "bg-black/5 text-muted dark:bg-white/5",
    description: "Visa / Mastercard via GIMAC, pour la clientèle entreprise et le paiement en ligne.",
  },
  {
    name: "PayPal / Stripe",
    status: "À l'étude",
    statusClass: "bg-black/5 text-muted dark:bg-white/5",
    description: "Pour la diaspora et les clients internationaux, sous réserve d'éligibilité pays.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <section className="flex flex-col gap-6">
        <span className="w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
          Gateway-Pay
        </span>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Une passerelle de paiement pensée pour accueillir chaque nouvel opérateur.
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-muted">
          Airtel Money est en production aujourd&apos;hui. Flooz, les cartes bancaires et les
          moyens de paiement internationaux viennent s&apos;ajouter sans jamais toucher à ce qui
          fonctionne déjà.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/transactions"
            className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Voir les transactions
          </Link>
          <Link
            href="/payments/new"
            className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent-soft"
          >
            Lancer un paiement test
          </Link>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
          Moyens de paiement
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROVIDERS.map((provider) => (
            <div
              key={provider.name}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground">{provider.name}</h3>
              </div>
              <span
                className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${provider.statusClass}`}
              >
                {provider.status}
              </span>
              <p className="text-sm leading-6 text-muted">{provider.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-2xl border border-border bg-surface p-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
          Comment ça tient dans le temps
        </h2>
        <div className="mt-5 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold text-primary">1</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Chaque moyen de paiement implémente le même contrat commun (payin, payout,
              consultation de statut).
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-primary">2</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Un registre choisit dynamiquement le bon opérateur, sans que le reste de
              l&apos;application n&apos;ait à le savoir.
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-primary">3</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Ajouter un opérateur revient à ajouter une classe — jamais à modifier celles déjà
              en production.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
