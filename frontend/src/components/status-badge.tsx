import type { PaymentStatus } from "@/lib/api";

const DOT_COLOR: Record<PaymentStatus, string> = {
  SUCCESS: "bg-success",
  PENDING: "bg-warning",
  FAILED: "bg-danger",
  CANCELLED: "bg-muted",
  TIMEOUT: "bg-danger",
};

const TEXT_COLOR: Record<PaymentStatus, string> = {
  SUCCESS: "text-success",
  PENDING: "text-warning",
  FAILED: "text-danger",
  CANCELLED: "text-muted",
  TIMEOUT: "text-danger",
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
    <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${TEXT_COLOR[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLOR[status]}`} />
      {LABELS[status]}
    </span>
  );
}
