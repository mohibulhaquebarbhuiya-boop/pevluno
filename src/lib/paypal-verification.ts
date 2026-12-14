export interface PayPalVerificationSuccess {
  verified: true;
  transactionId: string;
  verificationSource: "capture" | "order";
  amountValue: string;
  currencyCode: string;
}

export interface PayPalVerificationFailure {
  verified: false;
  status: number;
  code:
    | "PAYPAL_NOT_CONFIGURED"
    | "INVALID_TRANSACTION_ID"
    | "PAYMENT_NOT_FOUND"
    | "PAYMENT_NOT_COMPLETED"
    | "AMOUNT_MISMATCH"
    | "PAYPAL_API_ERROR";
  message: string;
}

export type PayPalVerificationResult =
  | PayPalVerificationSuccess
  | PayPalVerificationFailure;

const REQUIRED_CURRENCY = "USD";
const MINIMUM_PAID_AMOUNT = 9;
const TRANSACTION_ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;

function getPayPalApiBase(): string {
  const explicitBase = process.env.PAYPAL_API_BASE?.trim();
  if (explicitBase) {
    return explicitBase.replace(/\/$/, "");
  }
  return process.env.PAYPAL_ENV?.trim().toLowerCase() === "sandbox"
    ? "https://api-m.sandbox.paypal.com"
    : "https://api-m.paypal.com";
}

function getMinimumRequiredAmount(): number {
  const configured = Number(process.env.PAYPAL_HVAC_WORKFLOWS_AMOUNT?.trim());
  if (Number.isFinite(configured) && configured > 0) {
    return configured;
  }
  return MINIMUM_PAID_AMOUNT;
}

function isValidPaidAmount(
  value: string | undefined,
  currencyCode: string | undefined,
  minimumAmount: number
): boolean {
  if (!value || !currencyCode) {
    return false;
  }
  if (currencyCode.toUpperCase() !== REQUIRED_CURRENCY) {
    return false;
  }
  const numericAmount = Number(value);
  return Number.isFinite(numericAmount) && numericAmount >= minimumAmount;
}

async function fetchPayPalAccessToken(
  apiBase: string,
  clientId: string,
  clientSecret: string
): Promise<string | null> {
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
    "base64"
  );

  const response = await fetch(`${apiBase}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as { access_token?: string };
  return data.access_token ?? null;
}

interface PayPalAmount {
  currency_code?: string;
  value?: string;
}

interface PayPalCaptureResponse {
  id?: string;
  status?: string;
  amount?: PayPalAmount;
}

interface PayPalOrderResponse {
  id?: string;
  status?: string;
  purchase_units?: Array<{
    amount?: PayPalAmount;
    payments?: {
      captures?: PayPalCaptureResponse[];
    };
  }>;
}

async function verifyByCaptureId(
  apiBase: string,
  accessToken: string,
  captureId: string,
  minimumAmount: number
): Promise<PayPalVerificationResult | "not_found"> {
  const response = await fetch(
    `${apiBase}/v2/payments/captures/${encodeURIComponent(captureId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );

  if (response.status === 404) {
    return "not_found";
  }

  if (!response.ok) {
    return {
      verified: false,
      status: 502,
      code: "PAYPAL_API_ERROR",
      message: "Unable to verify payment status with PayPal at this time.",
    };
  }

  const capture = (await response.json()) as PayPalCaptureResponse;
  if (capture.status !== "COMPLETED") {
    return {
      verified: false,
      status: 403,
      code: "PAYMENT_NOT_COMPLETED",
      message:
        "This PayPal transaction is not marked as completed yet. Please try again once payment clears.",
    };
  }

  if (
    !isValidPaidAmount(
      capture.amount?.value,
      capture.amount?.currency_code,
      minimumAmount
    )
  ) {
    return {
      verified: false,
      status: 403,
      code: "AMOUNT_MISMATCH",
      message:
        "Verified PayPal transaction amount or currency does not match this $9.00 USD product.",
    };
  }

  return {
    verified: true,
    transactionId: capture.id || captureId,
    verificationSource: "capture",
    amountValue: capture.amount?.value || String(minimumAmount),
    currencyCode: capture.amount?.currency_code || REQUIRED_CURRENCY,
  };
}

async function verifyByOrderId(
  apiBase: string,
  accessToken: string,
  orderId: string,
  minimumAmount: number
): Promise<PayPalVerificationResult> {
  const response = await fetch(
    `${apiBase}/v2/checkout/orders/${encodeURIComponent(orderId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );

  if (response.status === 404) {
    return {
      verified: false,
      status: 404,
      code: "PAYMENT_NOT_FOUND",
      message:
        "No matching PayPal transaction or order was found for that ID.",
    };
  }

  if (!response.ok) {
    return {
      verified: false,
      status: 502,
      code: "PAYPAL_API_ERROR",
      message: "Unable to verify order status with PayPal at this time.",
    };
  }

  const order = (await response.json()) as PayPalOrderResponse;
  if (order.status !== "COMPLETED") {
    return {
      verified: false,
      status: 403,
      code: "PAYMENT_NOT_COMPLETED",
      message:
        "This PayPal order is not completed yet. Complete payment in PayPal first.",
    };
  }

  const completedCapture = order.purchase_units
    ?.flatMap((unit) => unit.payments?.captures ?? [])
    .find(
      (capture) =>
        capture.status === "COMPLETED" &&
        isValidPaidAmount(
          capture.amount?.value,
          capture.amount?.currency_code,
          minimumAmount
        )
    );

  if (!completedCapture) {
    return {
      verified: false,
      status: 403,
      code: "AMOUNT_MISMATCH",
      message:
        "No completed $9.00 USD PayPal payment capture was found for this order.",
    };
  }

  return {
    verified: true,
    transactionId: completedCapture.id || order.id || orderId,
    verificationSource: "order",
    amountValue: completedCapture.amount?.value || String(minimumAmount),
    currencyCode: completedCapture.amount?.currency_code || REQUIRED_CURRENCY,
  };
}

/**
 * Verifies a PayPal payment server-side against the PayPal REST API.
 * Strictly fails closed when PayPal API credentials are absent or verification fails.
 */
export async function verifyPayPalPayment(
  rawIdentifier: string
): Promise<PayPalVerificationResult> {
  const clientId = process.env.PAYPAL_CLIENT_ID?.trim();
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return {
      verified: false,
      status: 503,
      code: "PAYPAL_NOT_CONFIGURED",
      message:
        "Server-side PayPal verification is not active yet because PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET are not configured on the server.",
    };
  }

  const identifier = rawIdentifier.trim();
  if (!TRANSACTION_ID_PATTERN.test(identifier)) {
    return {
      verified: false,
      status: 400,
      code: "INVALID_TRANSACTION_ID",
      message:
        "Enter a valid PayPal Transaction ID or Order ID from your PayPal payment confirmation.",
    };
  }

  const apiBase = getPayPalApiBase();
  const minimumAmount = getMinimumRequiredAmount();

  try {
    const accessToken = await fetchPayPalAccessToken(
      apiBase,
      clientId,
      clientSecret
    );

    if (!accessToken) {
      return {
        verified: false,
        status: 502,
        code: "PAYPAL_API_ERROR",
        message:
          "Failed to authenticate with PayPal verification API. Check PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET.",
      };
    }

    const captureResult = await verifyByCaptureId(
      apiBase,
      accessToken,
      identifier,
      minimumAmount
    );

    if (captureResult !== "not_found") {
      return captureResult;
    }

    return await verifyByOrderId(
      apiBase,
      accessToken,
      identifier,
      minimumAmount
    );
  } catch {
    return {
      verified: false,
      status: 502,
      code: "PAYPAL_API_ERROR",
      message: "Network error while verifying payment with PayPal.",
    };
  }
}
