"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ApiError,
  listPaymentMethods,
  submitPayment,
  type PaymentMethod,
  type PaymentResponse,
  type PaymentType,
  type ProviderCategory,
} from "@/lib/api";
import { StatusBadge } from "@/components/status-badge";
import { PaymentMethodIcon } from "@/components/payment-method-icon";

function generateReference() {
  return `TEST-${Date.now().toString(36).toUpperCase()}`;
}

const ACCOUNT_FIELD: Record<ProviderCategory, { label: string; placeholder: string }> = {
  MOBILE_MONEY: { label: "Numéro Mobile Money (MSISDN)", placeholder: "98 12 34 56" },
  CARD: { label: "Numéro de carte", placeholder: "4111 1111 1111 1111" },
  BANK_TRANSFER: { label: "IBAN / numéro de compte", placeholder: "TD21 0001 0000 0000 0000 0000" },
  WALLET: { label: "Identifiant du wallet (e-mail)", placeholder: "client@exemple.com" },
};

export function PaymentForm() {
  const [type, setType] = useState<PaymentType>("PAYIN");
  const [methods, setMethods] = useState<PaymentMethod[] | null>(null);
  const [methodsError, setMethodsError] = useState<string | null>(null);
  const [selected, setSelected] = useState<PaymentMethod | null>(null);
  const [reference, setReference] = useState(generateReference);
  const [account, setAccount] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("XAF");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<PaymentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setMethods(null);
      setMethodsError(null);
      setSelected(null);
      try {
        const data = await listPaymentMethods(type);
        if (!cancelled) setMethods(data);
      } catch (err) {
        if (cancelled) return;
        setMethodsError(
          err instanceof ApiError
            ? err.message
            : "Impossible de joindre l'API Gateway-Pay. Vérifiez qu'elle tourne bien localement."
        );
        setMethods([]);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [type]);

  const accountField = useMemo(
    () => (selected ? ACCOUNT_FIELD[selected.category] : null),
    [selected]
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSubmitting(true);
    setError(null);
    setResult(null);

    try {
      const response = await submitPayment(
        {
          provider: selected.provider,
          reference,
          account,
          amount: Number(amount),
          currency,
        },
        type
      );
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

  return (
    <div className="mx-auto max-w-2xl px-6 py-14">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Nouveau paiement test</h1>
      <p className="mt-1.5 text-pretty text-sm leading-6 text-muted">
        Choisissez un moyen de paiement activé dans l&apos;espace admin, puis déclenchez un appel réel
        vers l&apos;API Gateway-Pay.
      </p>

      <div className="mt-8 flex gap-2">
        {(["PAYIN", "PAYOUT"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 active:scale-[0.98] ${
              type === t
                ? "bg-primary text-primary-foreground shadow-card"
                : "border border-border bg-surface text-muted hover:bg-surface-raised"
            }`}
          >
            {t === "PAYIN" ? "Payin (collecte)" : "Payout (remise)"}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <span className="mb-2 block text-sm font-medium text-foreground">Moyen de paiement</span>

        {methodsError && (
          <div className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
            {methodsError}
          </div>
        )}

        {methods && methods.length === 0 && !methodsError && (
          <div className="rounded-xl border border-dashed border-border bg-surface px-4 py-6 text-center text-sm text-muted">
            Aucun moyen de paiement activé pour {type === "PAYIN" ? "l'encaissement" : "le décaissement"}
            . Configurez-en un dans l&apos;espace admin.
          </div>
        )}

        {methods === null && !methodsError && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl border border-border bg-surface-raised/60" />
            ))}
          </div>
        )}

        {methods && methods.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {methods.map((method) => {
              const active = selected?.provider === method.provider;
              return (
                <button
                  key={method.provider}
                  type="button"
                  onClick={() => setSelected(method)}
                  className={`flex flex-col items-start gap-2.5 rounded-xl border p-4 text-left transition-all duration-150 active:scale-[0.98] ${
                    active
                      ? "border-accent bg-accent-soft/40 shadow-glow-accent ring-1 ring-accent"
                      : "border-border bg-surface hover:-translate-y-0.5 hover:shadow-card"
                  }`}
                >
                  <PaymentMethodIcon category={method.category} />
                  <span className="text-sm font-medium leading-tight text-foreground">
                    {method.displayName}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex animate-fade-up flex-col gap-5 rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-7"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Référence (clé d&apos;idempotence)
            </label>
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

          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">{accountField?.label}</label>
            <input
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder={accountField?.placeholder}
              required
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
            />
          </div>

          {selected.category === "CARD" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Expiration</label>
                <input
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/AA"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">CVC</label>
                <input
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  placeholder="123"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
                />
              </div>
            </div>
          )}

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
            {submitting ? "Envoi…" : "Envoyer"}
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
            <h2 className="text-sm font-medium text-foreground">Résultat</h2>
            <StatusBadge status={result.status} />
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-muted">Référence</dt>
            <dd className="font-mono text-xs text-foreground">{result.reference}</dd>
            <dt className="text-muted">Référence opérateur</dt>
            <dd className="font-mono text-xs text-foreground">{result.providerReference ?? "—"}</dd>
          </dl>
        </div>
      )}
    </div>
  );
}
