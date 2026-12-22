import type { ProviderCategory } from "@/lib/api";

export const ACCOUNT_FIELD: Record<ProviderCategory, { label: string; placeholder: string }> = {
  MOBILE_MONEY: { label: "Numéro Mobile Money (MSISDN)", placeholder: "98 12 34 56" },
  CARD: { label: "Numéro de carte", placeholder: "4111 1111 1111 1111" },
  BANK_TRANSFER: { label: "IBAN / numéro de compte", placeholder: "TD21 0001 0000 0000 0000 0000" },
  WALLET: { label: "Identifiant du wallet (e-mail)", placeholder: "client@exemple.com" },
};
