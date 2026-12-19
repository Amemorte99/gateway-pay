"use client";

import { useEffect, useState } from "react";
import { ApiError, listTransactions, type PaymentResponse } from "@/lib/api";
import { StatusBadge } from "@/components/status-badge";

const STATUS_OPTIONS = ["PENDING", "SUCCESS", "FAILED", "CANCELLED", "TIMEOUT"];
const PROVIDER_OPTIONS = ["AIRTEL_MONEY"];

function formatAmount(amount: number | null, currency: string | null) {
  if (amount === null) return "—";
  return `${new Intl.NumberFormat("fr-FR").format(amount)} ${currency ?? ""}`.trim();
}

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function TransactionsPage() {
  const [provider, setProvider] = useState("");
  const [status, setStatus] = useState("");
  const [transactions, setTransactions] = useState<PaymentResponse[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listTransactions({
          provider: provider || undefined,
          status: status || undefined,
        });
        if (!cancelled) setTransactions(data);
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof ApiError
            ? err.message
            : "Impossible de joindre l'API Gateway-Pay. Vérifiez qu'elle tourne bien localement.";
        setError(message);
        setTransactions([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [provider, status]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Transactions</h1>
          <p className="mt-1 text-sm text-muted">
            Paiements traités par la passerelle, tous opérateurs confondus.
          </p>
        </div>
        <div className="flex gap-3">
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground"
          >
            <option value="">Tous les opérateurs</option>
            {PROVIDER_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground"
          >
            <option value="">Tous les statuts</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs font-semibold uppercase tracking-wide text-muted">
              <th className="px-5 py-3">Référence</th>
              <th className="px-5 py-3">Opérateur</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Montant</th>
              <th className="px-5 py-3">Compte</th>
              <th className="px-5 py-3">Statut</th>
              <th className="px-5 py-3">Créée le</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-muted">
                  Chargement…
                </td>
              </tr>
            )}
            {!loading && transactions && transactions.length === 0 && !error && (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-muted">
                  Aucune transaction pour l&apos;instant.
                </td>
              </tr>
            )}
            {!loading &&
              transactions?.map((tx) => (
                <tr key={tx.reference} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-mono text-xs text-foreground">{tx.reference}</td>
                  <td className="px-5 py-3 text-foreground">{tx.provider}</td>
                  <td className="px-5 py-3 text-muted">{tx.type === "PAYIN" ? "Payin" : "Payout"}</td>
                  <td className="px-5 py-3 text-foreground">
                    {formatAmount(tx.amount, tx.currency)}
                  </td>
                  <td className="px-5 py-3 text-muted">{tx.account ?? "—"}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={tx.status} />
                  </td>
                  <td className="px-5 py-3 text-muted">{formatDate(tx.createdAt)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
