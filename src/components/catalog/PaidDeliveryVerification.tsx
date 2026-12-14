"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FormLabel, Input } from "@/components/ui/Input";

interface VerifyResponse {
  verified: boolean;
  transactionId?: string;
  amountValue?: string;
  currencyCode?: string;
  downloadUrl?: string;
  code?: string;
  error?: string;
}

const PRODUCT_PAGE_HREF =
  "/products/15-ai-marketing-workflows-for-hvac-companies";

async function requestPaymentVerification(
  identifier: string,
  signal?: AbortSignal
): Promise<VerifyResponse> {
  const response = await fetch(
    `/api/paid-products/hvac-15-workflows?tx=${encodeURIComponent(
      identifier
    )}&mode=verify`,
    {
      method: "GET",
      cache: "no-store",
      signal,
    }
  );

  const data = (await response.json()) as VerifyResponse;
  if (response.ok && data.verified && data.downloadUrl) {
    return data;
  }

  return {
    verified: false,
    error: data.error || "Unable to verify PayPal payment for this ID.",
  };
}

/**
 * Post-PayPal verification and protected PDF download interface.
 * Never renders or links to the paid PDF unless the server confirms a completed
 * $9.00 USD PayPal transaction via the PayPal REST API.
 */
export function PaidDeliveryVerification() {
  const searchParams = useSearchParams();
  const initialQueryId = (
    searchParams.get("tx") ||
    searchParams.get("token") ||
    searchParams.get("orderId") ||
    searchParams.get("paymentId") ||
    ""
  ).trim();

  const [transactionInput, setTransactionInput] = useState(initialQueryId);
  const [status, setStatus] = useState<
    "idle" | "verifying" | "verified" | "error"
  >(initialQueryId ? "verifying" : "idle");
  const [verifiedData, setVerifiedData] = useState<VerifyResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const applyVerificationResult = useCallback((result: VerifyResponse) => {
    if (result.verified && result.downloadUrl) {
      setStatus("verified");
      setVerifiedData(result);
      setErrorMessage("");
      return;
    }

    setStatus("error");
    setVerifiedData(null);
    setErrorMessage(
      result.error || "Unable to verify PayPal payment for this ID."
    );
  }, []);

  useEffect(() => {
    if (!initialQueryId) {
      return;
    }

    const controller = new AbortController();

    requestPaymentVerification(initialQueryId, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          applyVerificationResult(result);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setStatus("error");
          setVerifiedData(null);
          setErrorMessage(
            "Network error while contacting the verification service. Please try again."
          );
        }
      });

    return () => controller.abort();
  }, [initialQueryId, applyVerificationResult]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = transactionInput.trim();
    if (!trimmed) {
      setStatus("error");
      setVerifiedData(null);
      setErrorMessage(
        "Please enter your PayPal Transaction ID or Order ID from your PayPal receipt."
      );
      return;
    }

    setStatus("verifying");
    setErrorMessage("");
    setVerifiedData(null);

    try {
      const result = await requestPaymentVerification(trimmed);
      applyVerificationResult(result);
    } catch {
      setStatus("error");
      setVerifiedData(null);
      setErrorMessage(
        "Network error while contacting the verification service. Please try again."
      );
    }
  }

  return (
    <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div>
          <Badge variant={status === "verified" ? "accent" : "primary"}>
            {status === "verified"
              ? "PayPal Payment Verified"
              : "Server-Side PayPal Verification"}
          </Badge>
          <h2 className="mt-2 text-lg font-bold text-[#0F172A]">
            15 AI Marketing Workflows for HVAC Companies (PDF)
          </h2>
        </div>
        <span className="text-2xl font-extrabold tracking-[-0.02em] text-[#0F172A]">
          $9
        </span>
      </div>

      {status === "verifying" ? (
        <div className="mt-6 flex items-center gap-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm text-[#0F172A]">
          <Loader2
            className="h-5 w-5 shrink-0 animate-spin text-[#2563EB]"
            aria-hidden="true"
          />
          <span>Verifying your PayPal payment status with PayPal...</span>
        </div>
      ) : null}

      {status === "verified" && verifiedData?.downloadUrl ? (
        <div className="mt-6 space-y-5">
          <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[#14B8A6]/40 bg-[#14B8A6]/10 p-4 text-sm text-[#0F172A]">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Payment confirmed ({verifiedData.currencyCode}{" "}
                {verifiedData.amountValue})
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                PayPal Transaction ID: {verifiedData.transactionId}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={verifiedData.downloadUrl}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#2563EB] bg-[#2563EB] px-6 text-base font-semibold leading-none text-[#FFFFFF] shadow-[var(--shadow-xs)] transition-all duration-200 ease-out hover:border-[#1D4ED8] hover:bg-[#1D4ED8]"
            >
              Download Paid PDF
              <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <Button href={PRODUCT_PAGE_HREF} variant="outline" size="lg">
              Back to Product Details
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <FormLabel htmlFor="paypal-transaction-id">
              PayPal Transaction ID or Order ID
            </FormLabel>
            <Input
              id="paypal-transaction-id"
              name="transactionId"
              type="text"
              value={transactionInput}
              onChange={(event) => setTransactionInput(event.target.value)}
              placeholder="e.g. 5O190127TN364715T"
              autoComplete="off"
              required
            />
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              Find this ID on your PayPal payment confirmation screen or receipt
              email. Your file unlocks only after PayPal confirms a completed
              $9.00 USD transaction.
            </p>
          </div>

          {status === "error" && errorMessage ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[#DC2626]/30 bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "verifying"}
            >
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Verify Payment &amp; Unlock PDF
            </Button>
            <Button href={PRODUCT_PAGE_HREF} variant="outline" size="lg">
              Back to Product Page
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
