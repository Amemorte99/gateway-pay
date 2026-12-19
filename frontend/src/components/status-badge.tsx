import type { PaymentStatus } from "@/lib/api";

const STYLES: Record<PaymentStatus, string> = {
  SUCCESS: "bg-success-soft text-success",
  PENDING: "bg-warning-soft text-warning",
  FAILED: "bg-danger-soft text-danger",
  CANCELLED: "bg-black/5 text-muted dark:bg-white/5",
  TIMEOUT: "bg-danger-soft text-danger",
};

const LABELS: Record<PaymentStatus, string> = {
  SUCCESS: "Réussi",
  PENDING: "En attente",
  FAILED: "Échec",
  CANCELLED: "Annulé",
  TIMEOUT: "Expiré",
};

export function StatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
