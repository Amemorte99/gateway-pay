"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, adminLogin } from "@/lib/api";
import { setAdminToken } from "@/lib/admin-auth";
import { LogoMark } from "@/components/logo-mark";
import { DottedGlobe } from "@/components/dotted-globe";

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
      className="relative flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden px-6 py-16"
      style={{ background: "var(--gradient-brand)" }}
    >
      <DottedGlobe className="pointer-events-none absolute -bottom-20 -left-24 h-[28rem] w-[28rem] text-white" />
      <div className="relative w-full max-w-sm animate-fade-up rounded-2xl border border-white/15 bg-white/10 p-8 shadow-elevated backdrop-blur-xl">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 shadow-card">
            <LogoMark className="h-10 w-auto" />
          </span>
          <div>
            <h1 className="text-lg font-semibold text-white">Espace admin</h1>
            <p className="mt-1 text-sm text-white/65">
              Gestion des intégrations de paiement ANTAVY
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/85">Identifiant</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
              className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition-colors duration-150 placeholder:text-white/40 focus:border-accent"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-white/85">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition-colors duration-150 placeholder:text-white/40 focus:border-accent"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-danger/40 bg-danger/20 px-3 py-2.5 text-sm text-white">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white shadow-glow-accent transition-all duration-150 hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60"
          >
            {submitting ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
