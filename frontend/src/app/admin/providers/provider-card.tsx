"use client";

import { useState } from "react";
import type { ProviderCredentialSummary, ProviderCredentialUpsertRequest } from "@/lib/api";
import { PaymentMethodIcon } from "@/components/payment-method-icon";
import { ToggleSwitch } from "@/components/toggle-switch";

const CATEGORY_LABEL: Record<string, string> = {
  MOBILE_MONEY: "Mobile money",
  CARD: "Carte bancaire",
  BANK_TRANSFER: "Virement bancaire",
  WALLET: "Wallet",
};

export function ProviderCard({
  summary,
  onSave,
}: {
  summary: ProviderCredentialSummary;
  onSave: (request: ProviderCredentialUpsertRequest) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [displayName, setDisplayName] = useState(summary.displayName);
  const [baseUrl, setBaseUrl] = useState(summary.baseUrl ?? "");
  const [clientId, setClientId] = useState(summary.clientId ?? "");
  const [clientSecret, setClientSecret] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");
  const [enabled, setEnabled] = useState(summary.enabled);
  const [payinEnabled, setPayinEnabled] = useState(summary.payinEnabled);
  const [payoutEnabled, setPayoutEnabled] = useState(summary.payoutEnabled);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const configured = summary.clientSecretConfigured || summary.apiKeyConfigured;

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      await onSave({
        displayName,
        baseUrl,
        clientId,
        clientSecret: clientSecret || undefined,
        apiKey: apiKey || undefined,
        webhookSecret: webhookSecret || undefined,
        enabled,
        payinEnabled,
        payoutEnabled,
      });
      setClientSecret("");
      setApiKey("");
      setWebhookSecret("");
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'enregistrement.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-shadow duration-150 hover:shadow-elevated">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <div className="flex items-center gap-3.5">
          <PaymentMethodIcon category={summary.category} />
          <div>
            <div className="font-medium text-foreground">{summary.displayName}</div>
            <div className="text-xs text-muted">{CATEGORY_LABEL[summary.category]}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
              summary.enabled && configured
                ? "bg-success-soft text-success"
                : configured
                  ? "bg-warning-soft text-warning"
                  : "bg-surface-raised text-muted"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                summary.enabled && configured ? "bg-success" : configured ? "bg-warning" : "bg-muted"
              }`}
            />
            {summary.enabled && configured ? "Actif" : configured ? "Configuré, désactivé" : "Non configuré"}
          </span>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className={`h-4 w-4 text-muted transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          >
            <path d="M5 7.5 L10 12.5 L15 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="animate-fade-up border-t border-border p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">Nom affiché</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">URL de base de l&apos;API</label>
              <input
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://api.fournisseur.com"
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">Client ID</label>
              <input
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">
                Client secret {summary.clientSecretConfigured && <span className="text-success">(enregistré)</span>}
              </label>
              <input
                type="password"
                value={clientSecret}
                onChange={(e) => setClientSecret(e.target.value)}
                placeholder={summary.clientSecretConfigured ? "Laisser vide pour conserver" : "••••••••"}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">
                Clé API {summary.apiKeyConfigured && <span className="text-success">(enregistrée)</span>}
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={summary.apiKeyConfigured ? "Laisser vide pour conserver" : "••••••••"}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">
                Secret webhook {summary.webhookSecretConfigured && <span className="text-success">(enregistré)</span>}
              </label>
              <input
                type="password"
                value={webhookSecret}
                onChange={(e) => setWebhookSecret(e.target.value)}
                placeholder={summary.webhookSecretConfigured ? "Laisser vide pour conserver" : "••••••••"}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-6 border-t border-border pt-4">
            <ToggleSwitch checked={enabled} onChange={setEnabled} label="Activé" />
            <ToggleSwitch checked={payinEnabled} onChange={setPayinEnabled} label="Encaissement (payin)" />
            <ToggleSwitch checked={payoutEnabled} onChange={setPayoutEnabled} label="Décaissement (payout)" />
          </div>

          <p className="mt-4 text-xs leading-5 text-muted">
            Les secrets sont chiffrés (AES-256-GCM) avant stockage et ne sont jamais réaffichés en clair.
            L&apos;appel réel vers l&apos;API de ce fournisseur reste à câbler tant que ce connecteur n&apos;a pas
            été développé contre sa documentation.
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2.5 text-sm text-danger">
              {error}
            </div>
          )}

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-card transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] disabled:opacity-60"
            >
              {saving ? "Enregistrement…" : "Enregistrer"}
            </button>
            {saved && <span className="text-sm text-success">Enregistré.</span>}
          </div>
        </div>
      )}
    </div>
  );
}
