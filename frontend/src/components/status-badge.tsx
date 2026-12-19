import type { PaymentStatus } from "@/lib/api";

const STYLES: Record<PaymentStatus, string> = {
  SUCCESS: "bg-success-soft text-success",
  PENDING: "bg-warning-soft text-warning",
  FAILED: "bg-danger-soft text-danger",
  CANCELLED: "bg-surface-raised text-muted",
  TIMEOUT: "bg-danger-soft text-danger",
};

const DOT_COLOR: Record<PaymentStatus, string> = {
  SUCCESS: "bg-success",
  PENDING: "bg-warning",
  FAILED: "bg-danger",
  CANCELLED: "bg-muted",
  TIMEOUT: "bg-danger",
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
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${STYLES[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLOR[status]}`} />
      {LABELS[status]}
    </span>
  );
}
