"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ApiError,
  listProviderCredentials,
  upsertProviderCredential,
  type ProviderCredentialSummary,
  type ProviderCredentialUpsertRequest,
} from "@/lib/api";
import { getAdminToken, clearAdminToken } from "@/lib/admin-auth";
import { ProviderCard } from "./provider-card";

export default function AdminProvidersPage() {
  const router = useRouter();
  const [providers, setProviders] = useState<ProviderCredentialSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    let cancelled = false;
    async function load() {
      try {
        const data = await listProviderCredentials(token!);
        if (!cancelled) setProviders(data);
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiError && err.code === "UNAUTHORIZED") {
          clearAdminToken();
          router.replace("/admin/login");
          return;
        }
        setError(
          err instanceof ApiError
            ? err.message
            : "Impossible de joindre l'API Gateway-Pay. Vérifiez qu'elle tourne bien localement."
        );
        setProviders([]);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function handleSave(provider: ProviderCredentialSummary["provider"], request: ProviderCredentialUpsertRequest) {
    const token = getAdminToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }
    const updated = await upsertProviderCredential(token, provider, request);
    setProviders((prev) => (prev ? prev.map((p) => (p.provider === provider ? updated : p)) : prev));
  }

  const configuredCount = providers?.filter((p) => p.enabled).length ?? 0;

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Intégrations de paiement
          </h1>
          <p className="mt-1.5 max-w-xl text-pretty text-sm leading-6 text-muted">
            Branchez les identifiants d&apos;un fournisseur une seule fois : le reste de la plateforme —
            back-end et page de paiement — les récupère automatiquement, sans redéploiement.
          </p>
        </div>
        {providers && (
          <span className="shrink-0 rounded-lg bg-primary-soft px-3 py-1.5 text-sm font-medium text-primary">
            {configuredCount} actif{configuredCount > 1 ? "s" : ""} / {providers.length}
          </span>
        )}
      </div>

      {error && (
        <div className="mt-6 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {providers === null && !error && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-44 animate-pulse rounded-2xl border border-border bg-surface-raised/60" />
          ))}
        </div>
      )}

      {providers && providers.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {providers.map((p) => (
            <ProviderCard key={p.provider} summary={p} onSave={(request) => handleSave(p.provider, request)} />
          ))}
        </div>
      )}
    </div>
  );
}
