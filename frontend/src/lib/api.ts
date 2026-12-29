export type PaymentProvider =
  | "AIRTEL_MONEY"
  | "MOOV_MONEY"
  | "ORANGE_MONEY"
  | "WAVE"
  | "CARD"
  | "PAYPAL"
  | "BANK_TRANSFER"
  | "PAWAPAY"
  | "NITA_ACHAT_EN_LIGNE";

export type ProviderCategory = "MOBILE_MONEY" | "CARD" | "BANK_TRANSFER" | "WALLET";

export type PaymentType = "PAYIN" | "PAYOUT";

export type PaymentStatus =
  | "PENDING"
  | "SUCCESS"
  | "FAILED"
  | "CANCELLED"
  | "TIMEOUT";

export interface PaymentResponse {
  reference: string;
  provider: PaymentProvider;
  type: PaymentType;
  status: PaymentStatus;
  providerReference: string | null;
  amount: number | null;
  currency: string | null;
  account: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface PaymentRequest {
  provider: PaymentProvider;
  reference: string;
  account: string;
  amount: number;
  currency: string;
}

export interface PaymentMethod {
  provider: PaymentProvider;
  category: ProviderCategory;
  displayName: string;
}

export interface TransferRequest {
  reference: string;
  sourceProvider: PaymentProvider;
  sourceAccount: string;
  destinationProvider: PaymentProvider;
  destinationAccount: string;
  amount: number;
  currency: string;
}

export interface TransferResponse {
  reference: string;
  status: PaymentStatus;
  collection: PaymentResponse;
  payout: PaymentResponse | null;
}

export interface ProviderCredentialSummary {
  provider: PaymentProvider;
  category: ProviderCategory;
  displayName: string;
  baseUrl: string | null;
  clientId: string | null;
  clientSecretConfigured: boolean;
  apiKeyConfigured: boolean;
  webhookSecretConfigured: boolean;
  signingSecretConfigured: boolean;
  enabled: boolean;
  payinEnabled: boolean;
  payoutEnabled: boolean;
  updatedAt: string | null;
}

export interface ProviderCredentialUpsertRequest {
  category?: ProviderCategory;
  displayName?: string;
  baseUrl?: string;
  clientId?: string;
  clientSecret?: string;
  apiKey?: string;
  webhookSecret?: string;
  signingSecret?: string;
  enabled: boolean;
  payinEnabled: boolean;
  payoutEnabled: boolean;
}

export interface ApiErrorBody {
  code: string;
  message: string;
}

export class ApiError extends Error {
  code: string;

  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

export function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let body: ApiErrorBody | null = null;
    try {
      body = await res.json();
    } catch {
      // réponse sans corps JSON exploitable
    }
    throw new ApiError(body?.code ?? "UNKNOWN_ERROR", body?.message ?? `Erreur HTTP ${res.status}`);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return res.json();
}

export async function listTransactions(filters: {
  provider?: string;
  status?: string;
}): Promise<PaymentResponse[]> {
  const params = new URLSearchParams();
  if (filters.provider) params.set("provider", filters.provider);
  if (filters.status) params.set("status", filters.status);

  const res = await fetch(`${getApiBase()}/api/payments?${params.toString()}`, {
    cache: "no-store",
  });
  return parseResponse<PaymentResponse[]>(res);
}

export async function submitPayment(
  request: PaymentRequest,
  type: PaymentType
): Promise<PaymentResponse> {
  const path = type === "PAYIN" ? "/api/payments" : "/api/payments/disbursements";
  const res = await fetch(`${getApiBase()}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  return parseResponse<PaymentResponse>(res);
}

export async function listPaymentMethods(type: PaymentType): Promise<PaymentMethod[]> {
  const res = await fetch(`${getApiBase()}/api/payments/methods?type=${type}`, {
    cache: "no-store",
  });
  return parseResponse<PaymentMethod[]>(res);
}

export async function submitTransfer(request: TransferRequest): Promise<TransferResponse> {
  const res = await fetch(`${getApiBase()}/api/payments/transfers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  return parseResponse<TransferResponse>(res);
}

export async function adminLogin(username: string, password: string): Promise<{ token: string; expiresAt: string }> {
  const res = await fetch(`${getApiBase()}/api/admin/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (res.status === 401) {
    throw new ApiError("INVALID_CREDENTIALS", "Identifiants administrateur invalides.");
  }
  return parseResponse(res);
}

export async function listProviderCredentials(token: string): Promise<ProviderCredentialSummary[]> {
  const res = await fetch(`${getApiBase()}/api/admin/providers`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 401 || res.status === 403) {
    throw new ApiError("UNAUTHORIZED", "Session administrateur expirée, reconnectez-vous.");
  }
  return parseResponse(res);
}

export async function upsertProviderCredential(
  token: string,
  provider: PaymentProvider,
  request: ProviderCredentialUpsertRequest
): Promise<ProviderCredentialSummary> {
  const res = await fetch(`${getApiBase()}/api/admin/providers/${provider}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(request),
  });
  if (res.status === 401 || res.status === 403) {
    throw new ApiError("UNAUTHORIZED", "Session administrateur expirée, reconnectez-vous.");
  }
  return parseResponse(res);
}

export async function deleteProviderCredential(token: string, provider: PaymentProvider): Promise<void> {
  const res = await fetch(`${getApiBase()}/api/admin/providers/${provider}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401 || res.status === 403) {
    throw new ApiError("UNAUTHORIZED", "Session administrateur expirée, reconnectez-vous.");
  }
  await parseResponse(res);
}
