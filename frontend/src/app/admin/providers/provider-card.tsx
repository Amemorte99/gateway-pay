"use client";

import { useState } from "react";
import type { PaymentProvider, ProviderCredentialSummary, ProviderCredentialUpsertRequest } from "@/lib/api";
import { PaymentMethodIcon } from "@/components/payment-method-icon";
import { ToggleSwitch } from "@/components/toggle-switch";
import { Modal } from "@/components/modal";

const REAL_CONNECTOR_PROVIDERS = new Set<PaymentProvider>(["PAWAPAY", "NITA_ACHAT_EN_LIGNE"]);

const CATEGORY_LABEL: Record<string, string> = {
  MOBILE_MONEY: "Mobile money",
  CARD: "Carte bancaire",
  BANK_TRANSFER: "Virement bancaire",
  WALLET: "Wallet",
};

const CATEGORY_DESCRIPTION: Record<string, string> = {
  MOBILE_MONEY: "Encaissement et décaissement depuis un portefeuille mobile opérateur.",
  CARD: "Paiements par carte Visa, Mastercard et équivalents locaux.",
  BANK_TRANSFER: "Virement direct vers ou depuis un compte bancaire.",
  WALLET: "Portefeuille électronique et paiements en ligne.",
};

function StatusPill({ active, configured }: { active: boolean; configured: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
        active ? "bg-success-soft text-success" : configured ? "bg-warning-soft text-warning" : "bg-surface-raised text-muted"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-success" : configured ? "bg-warning" : "bg-muted"}`} />
      {active ? "Actif" : configured ? "Désactivé" : "Non configuré"}
    </span>
  );
}

export function ProviderCard({
  summary,
  onSave,
}: {
  summary: ProviderCredentialSummary;
  onSave: (request: ProviderCredentialUpsertRequest) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const configured = summary.clientSecretConfigured || summary.apiKeyConfigured;
  const active = summary.enabled && configured;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-5 text-left shadow-card transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevated"
      >
        <div className="flex items-start justify-between gap-3">
          <PaymentMethodIcon category={summary.category} />
          <StatusPill active={active} configured={configured} />
        </div>
        <div>
          <div className="font-medium text-foreground">{summary.displayName}</div>
          <div className="text-xs text-muted">{CATEGORY_LABEL[summary.category]}</div>
        </div>
        <p className="text-sm leading-5 text-muted">{CATEGORY_DESCRIPTION[summary.category]}</p>
        <div className="mt-auto flex items-center gap-1.5 pt-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          Configurer
          <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5">
            <path d="M8 5 L13 10 L8 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      {open && <ProviderConfigModal summary={summary} onSave={onSave} onClose={() => setOpen(false)} />}
    </>
  );
}

function ProviderConfigModal({
  summary,
  onSave,
  onClose,
}: {
  summary: ProviderCredentialSummary;
  onSave: (request: ProviderCredentialUpsertRequest) => Promise<void>;
  onClose: () => void;
}) {
  const [displayName, setDisplayName] = useState(summary.displayName);
  const [baseUrl, setBaseUrl] = useState(summary.baseUrl ?? "");
  const [clientId, setClientId] = useState(summary.clientId ?? "");
  const [clientSecret, setClientSecret] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");
  const [signingSecret, setSigningSecret] = useState("");
  const [enabled, setEnabled] = useState(summary.enabled);
  const [payinEnabled, setPayinEnabled] = useState(summary.payinEnabled);
  const [payoutEnabled, setPayoutEnabled] = useState(summary.payoutEnabled);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
        signingSecret: signingSecret || undefined,
        enabled,
        payinEnabled,
        payoutEnabled,
      });
      setClientSecret("");
      setApiKey("");
      setWebhookSecret("");
      setSigningSecret("");
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'enregistrement.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={summary.displayName} subtitle={CATEGORY_LABEL[summary.category]} onClose={onClose}>
      <div>
        <p className="mb-5 text-xs font-medium uppercase tracking-wide text-muted">Identifiants</p>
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
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">
              Secret de signature (HMAC) {summary.signingSecretConfigured && <span className="text-success">(enregistré)</span>}
            </label>
            <input
              type="password"
              value={signingSecret}
              onChange={(e) => setSigningSecret(e.target.value)}
              placeholder={summary.signingSecretConfigured ? "Laisser vide pour conserver" : "••••••••"}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent"
            />
          </div>
        </div>

        <p className="mb-3 mt-6 text-xs font-medium uppercase tracking-wide text-muted">Fonctionnalités</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 rounded-xl border border-border bg-surface-raised/50 px-4 py-3.5">
          <ToggleSwitch checked={enabled} onChange={setEnabled} label="Activé" />
          <ToggleSwitch checked={payinEnabled} onChange={setPayinEnabled} label="Encaissement (payin)" />
          <ToggleSwitch checked={payoutEnabled} onChange={setPayoutEnabled} label="Décaissement (payout)" />
        </div>

        <p className="mt-4 text-xs leading-5 text-muted">
          Les secrets sont chiffrés (AES-256-GCM) avant stockage et ne sont jamais réaffichés en clair.{" "}
          {REAL_CONNECTOR_PROVIDERS.has(summary.provider)
            ? "Ce connecteur appelle réellement l'API sandbox de ce fournisseur."
            : "L'appel réel vers l'API de ce fournisseur reste à câbler tant que ce connecteur n'a pas été développé contre sa documentation."}
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2.5 text-sm text-danger">
            {error}
          </div>
        )}

        <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-card transition-all duration-150 hover:bg-primary-hover active:scale-[0.98] disabled:opacity-60"
          >
            {saving ? "Enregistrement…" : "Enregistrer"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
          >
            Fermer
          </button>
          {saved && <span className="text-sm text-success">Enregistré.</span>}
        </div>
      </div>
    </Modal>
  );
}
