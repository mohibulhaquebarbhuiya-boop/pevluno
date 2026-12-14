import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { verifyPayPalPayment } from "@/lib/paypal-verification";

const PRIVATE_PDF_PATH = path.join(
  process.cwd(),
  "private",
  "products",
  "PEVLUNO_15_AI_Marketing_Workflows_for_HVAC_Companies_PREMIUM_FINAL.pdf"
);

const DOWNLOAD_FILENAME =
  "PEVLUNO_15_AI_Marketing_Workflows_for_HVAC_Companies.pdf";

function extractTransactionIdentifier(request: NextRequest): string {
  const { searchParams } = request.nextUrl;
  return (
    searchParams.get("tx") ||
    searchParams.get("token") ||
    searchParams.get("orderId") ||
    searchParams.get("paymentId") ||
    ""
  ).trim();
}

export async function GET(request: NextRequest) {
  const identifier = extractTransactionIdentifier(request);
  const mode = request.nextUrl.searchParams.get("mode");
  const verification = await verifyPayPalPayment(identifier);

  if (!verification.verified) {
    return NextResponse.json(
      {
        verified: false,
        code: verification.code,
        error: verification.message,
      },
      {
        status: verification.status,
        headers: {
          "Cache-Control": "no-store, private",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  if (mode === "verify") {
    return NextResponse.json(
      {
        verified: true,
        transactionId: verification.transactionId,
        amountValue: verification.amountValue,
        currencyCode: verification.currencyCode,
        downloadUrl: `/api/paid-products/hvac-15-workflows?tx=${encodeURIComponent(
          verification.transactionId
        )}`,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, private",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  try {
    const pdfBuffer = await readFile(PRIVATE_PDF_PATH);
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${DOWNLOAD_FILENAME}"`,
        "Content-Length": String(pdfBuffer.byteLength),
        "Cache-Control": "no-store, private",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    return NextResponse.json(
      {
        verified: false,
        code: "FILE_UNAVAILABLE",
        error: "Protected PDF file is currently unavailable on the server.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store, private",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }
}
