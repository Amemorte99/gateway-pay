"use client";

import { useState } from "react";
import { ApiError, submitPayment, type PaymentResponse, type PaymentType } from "@/lib/api";
import { StatusBadge } from "@/components/status-badge";

function generateReference() {
  return `TEST-${Date.now().toString(36).toUpperCase()}`;
}

export function PaymentForm() {
  const [type, setType] = useState<PaymentType>("PAYIN");
  const [reference, setReference] = useState(generateReference);
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("XAF");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<PaymentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setResult(null);

    try {
      const response = await submitPayment(
        {
          provider: "AIRTEL_MONEY",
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
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-foreground">Nouveau paiement test</h1>
      <p className="mt-1 text-sm text-muted">
        Déclenche un appel réel vers l&apos;API Gateway-Pay, utile pour valider l&apos;intégration
        d&apos;un opérateur.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">Sens</label>
          <div className="flex gap-2">
            {(["PAYIN", "PAYOUT"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
                  type === t
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border text-muted hover:bg-surface-raised"
                }`}
              >
                {t === "PAYIN" ? "Payin (collecte)" : "Payout (remise)"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">Opérateur</label>
          <select
            disabled
            value="AIRTEL_MONEY"
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground disabled:opacity-70"
          >
            <option value="AIRTEL_MONEY">Airtel Money</option>
          </select>
          <p className="mt-1 text-xs text-muted">
            Seul Airtel Money est câblé pour l&apos;instant côté backend.
          </p>
        </div>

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
          <label className="mb-2 block text-sm font-medium text-foreground">
            Compte / MSISDN
          </label>
          <input
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            placeholder="98123456"
            required
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
          />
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
          className="mt-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-[background-color,box-shadow,transform] duration-150 hover:bg-primary-hover hover:shadow-md active:scale-[0.98] disabled:opacity-60"
        >
          {submitting ? "Envoi…" : "Envoyer"}
        </button>
      </form>

      {error && (
        <div className="mt-6 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 rounded-xl border border-border bg-surface p-6 shadow-sm">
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
