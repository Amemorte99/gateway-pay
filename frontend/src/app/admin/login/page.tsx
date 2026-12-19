"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, adminLogin } from "@/lib/api";
import { setAdminToken } from "@/lib/admin-auth";
import { LogoMark } from "@/components/logo-mark";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const { token } = await adminLogin(username, password);
      setAdminToken(token);
      router.push("/admin/providers");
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
    <div
      className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-6 py-16"
      style={{ background: "radial-gradient(circle at 50% 0%, var(--color-primary-soft) 0%, var(--background) 60%)" }}
    >
      <div className="w-full max-w-sm animate-fade-up rounded-2xl border border-border bg-surface p-8 shadow-elevated">
        <div className="flex flex-col items-center gap-3 text-center">
          <LogoMark className="h-12 w-auto" />
          <div>
            <h1 className="text-lg font-semibold text-foreground">Espace admin</h1>
            <p className="mt-1 text-sm text-muted">
              Gestion des intégrations de paiement ANTAVY
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">Identifiant</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition-colors duration-150 focus:border-accent"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-danger/30 bg-danger-soft px-3 py-2.5 text-sm text-danger">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-card transition-all duration-150 hover:bg-primary-hover hover:shadow-elevated active:scale-[0.98] disabled:opacity-60"
          >
            {submitting ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
