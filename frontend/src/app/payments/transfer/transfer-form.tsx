"use client";

import { useEffect, useState } from "react";
import {
  ApiError,
  listPaymentMethods,
  submitTransfer,
  type PaymentMethod,
  type TransferResponse,
} from "@/lib/api";
import { ACCOUNT_FIELD } from "@/lib/account-field";
import { StatusBadge } from "@/components/status-badge";
import { PaymentMethodIcon } from "@/components/payment-method-icon";

function generateReference() {
  return `XFER-${Date.now().toString(36).toUpperCase()}`;
}

function MethodPicker({
  methods,
  error,
  selected,
  onSelect,
}: {
  methods: PaymentMethod[] | null;
  error: string | null;
  selected: PaymentMethod | null;
  onSelect: (method: PaymentMethod) => void;
}) {
  if (error) {
    return (
      <div className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">{error}</div>
    );
  }
  if (methods === null) {
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {[0, 1].map((i) => (
          <div key={i} className="h-[4.5rem] animate-pulse rounded-xl border border-border bg-surface-raised/60" />
        ))}
      </div>
    );
  }
  if (methods.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface px-4 py-5 text-center text-sm text-muted">
        Aucun moyen activé. Configurez-en un dans l&apos;espace admin.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {methods.map((method) => {
        const active = selected?.provider === method.provider;
        return (
          <button
            key={method.provider}
            type="button"
            onClick={() => onSelect(method)}
            className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition-all duration-150 active:scale-[0.98] ${
              active
                ? "border-accent bg-accent-soft/40 shadow-glow-accent ring-1 ring-accent"
                : "border-border bg-surface hover:-translate-y-0.5 hover:shadow-card"
            }`}
          >
            <PaymentMethodIcon category={method.category} />
            <span className="text-sm font-medium leading-tight text-foreground">{method.displayName}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TransferForm() {
  const [sourceMethods, setSourceMethods] = useState<PaymentMethod[] | null>(null);
  const [sourceMethodsError, setSourceMethodsError] = useState<string | null>(null);
  const [destinationMethods, setDestinationMethods] = useState<PaymentMethod[] | null>(null);
  const [destinationMethodsError, setDestinationMethodsError] = useState<string | null>(null);

  const [source, setSource] = useState<PaymentMethod | null>(null);
  const [destination, setDestination] = useState<PaymentMethod | null>(null);
  const [sourceAccount, setSourceAccount] = useState("");
  const [destinationAccount, setDestinationAccount] = useState("");
  const [reference, setReference] = useState(generateReference);
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("XAF");

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<TransferResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [payin, payout] = await Promise.all([listPaymentMethods("PAYIN"), listPaymentMethods("PAYOUT")]);
        if (cancelled) return;
        setSourceMethods(payin);
        setDestinationMethods(payout);
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof ApiError
            ? err.message
            : "Impossible de joindre l'API Gateway-Pay. Vérifiez qu'elle tourne bien localement.";
        setSourceMethodsError(message);
        setDestinationMethodsError(message);
        setSourceMethods([]);
        setDestinationMethods([]);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!source || !destination) return;
    setSubmitting(true);
    setError(null);
    setResult(null);

    try {
      const response = await submitTransfer({
        reference,
        sourceProvider: source.provider,
        sourceAccount,
        destinationProvider: destination.provider,
        destinationAccount,
        amount: Number(amount),
        currency,
      });
      setResult(response);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Impossible de joindre l'API Gateway-Pay. Vérifiez qu'elle tourne bien localement."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const ready = source && destination;

  return (
    <div className="mx-auto max-w-2xl px-6 py-14">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Transfert entre opérateurs</h1>
      <p className="mt-1.5 text-pretty text-sm leading-6 text-muted">
        Collecte les fonds sur un moyen de paiement, puis les reverse automatiquement sur un autre — par
        exemple encaisser via Airtel Money et reverser vers Moov Money (Flooz).
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <span className="mb-2 block text-sm font-medium text-foreground">Depuis (encaissement)</span>
          <MethodPicker methods={sourceMethods} error={sourceMethodsError} selected={source} onSelect={setSource} />
        </div>
        <div>
          <span className="mb-2 block text-sm font-medium text-foreground">Vers (décaissement)</span>
          <MethodPicker
            methods={destinationMethods}
            error={destinationMethodsError}
            selected={destination}
            onSelect={setDestination}
          />
        </div>
      </div>

      {ready && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex animate-fade-up flex-col gap-5 rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-7"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">Référence (clé d&apos;idempotence)</label>
            <div className="flex gap-2">
              <input
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                required
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
              />
              <button
                type="button"
                onClick={() => setReference(generateReference())}
                className="shrink-0 rounded-lg border border-border px-3 py-2 text-sm text-muted transition-colors duration-150 hover:bg-surface-raised active:scale-[0.98]"
              >
                Régénérer
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                {ACCOUNT_FIELD[source.category].label} (payeur)
              </label>
              <input
                value={sourceAccount}
                onChange={(e) => setSourceAccount(e.target.value)}
                placeholder={ACCOUNT_FIELD[source.category].placeholder}
                required
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                {ACCOUNT_FIELD[destination.category].label} (bénéficiaire)
              </label>
              <input
                value={destinationAccount}
                onChange={(e) => setDestinationAccount(e.target.value)}
                placeholder={ACCOUNT_FIELD[destination.category].placeholder}
                required
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Montant</label>
              <input
                type="number"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Devise</label>
              <input
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                required
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-card transition-all duration-150 hover:bg-primary-hover hover:shadow-elevated active:scale-[0.98] disabled:opacity-60"
          >
            {submitting ? "Envoi…" : "Transférer"}
          </button>
        </form>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 animate-fade-up rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">Résultat du transfert</h2>
            <StatusBadge status={result.status} />
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <div className="rounded-xl border border-border bg-surface-raised/40 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-muted">Encaissement</span>
                <StatusBadge status={result.collection.status} />
              </div>
              <dl className="mt-2 grid grid-cols-2 gap-y-1 text-sm">
                <dt className="text-muted">Référence</dt>
                <dd className="font-mono text-xs text-foreground">{result.collection.reference}</dd>
                <dt className="text-muted">Réf. opérateur</dt>
                <dd className="font-mono text-xs text-foreground">{result.collection.providerReference ?? "—"}</dd>
              </dl>
            </div>

            <div className="rounded-xl border border-border bg-surface-raised/40 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-muted">Décaissement</span>
                {result.payout ? (
                  <StatusBadge status={result.payout.status} />
                ) : (
                  <span className="text-xs text-muted">Non déclenché</span>
                )}
              </div>
              {result.payout ? (
                <dl className="mt-2 grid grid-cols-2 gap-y-1 text-sm">
                  <dt className="text-muted">Référence</dt>
                  <dd className="font-mono text-xs text-foreground">{result.payout.reference}</dd>
                  <dt className="text-muted">Réf. opérateur</dt>
                  <dd className="font-mono text-xs text-foreground">{result.payout.providerReference ?? "—"}</dd>
                </dl>
              ) : (
                <p className="mt-2 text-xs leading-5 text-muted">
                  L&apos;encaissement a échoué, le décaissement n&apos;a donc pas été tenté.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
