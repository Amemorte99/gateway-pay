export type PaymentProvider = "AIRTEL_MONEY";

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
