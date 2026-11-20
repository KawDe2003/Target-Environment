import { NextResponse } from "next/server";
import { QuoteLeadSchema, checkRateLimit, sanitizeText } from "@/lib/security";

export async function POST(request: Request) {
  try {
    // 1. IP extraction & sliding-window rate limiting
    const forwardedFor = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many quote requests from this connection. Please call our hotline 011 436 1614 directly.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": "60",
            "X-RateLimit-Limit": "10",
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    // 2. Reject oversized payloads (Max 64KB)
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > 65536) {
      return NextResponse.json(
        { success: false, error: "Payload exceeds size limits." },
        { status: 413 }
      );
    }

    const rawBody = await request.json();

    // 3. Strict Zod Schema Validation & Honeypot detection
    const parseResult = QuoteLeadSchema.safeParse(rawBody);
    if (!parseResult.success) {
      const firstIssue = (parseResult.error.issues && parseResult.error.issues[0]) || (parseResult.error as any).errors?.[0];
      const firstError = firstIssue?.message || "Invalid inquiry data provided.";
      return NextResponse.json({ success: false, error: firstError }, { status: 400 });
    }

    const data = parseResult.data;

    // 4. Honeypot traps: if bot filled hidden website fields, silently reject
    if (data.website || data.company_website) {
      console.warn(`[SECURITY] Bot honeypot triggered by IP ${ip}`);
      return NextResponse.json({ success: true, referenceId: "TES-BOT-FILTERED" }, { status: 200 });
    }

    // 5. Generate secure enterprise lead record
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `TES-2026-${randomSuffix}`;
    const receivedAt = new Date().toISOString();

    const sanitizedLead = {
      referenceId,
      receivedAt,
      name: sanitizeText(data.name),
      phone: sanitizeText(data.phone),
      email: data.email ? sanitizeText(data.email) : "Not provided",
      service: sanitizeText(data.service),
      propertyType: sanitizeText(data.propertyType),
      size: sanitizeText(data.size),
      suburb: sanitizeText(data.suburb),
      preferredDate: sanitizeText(data.preferredDate),
      notes: sanitizeText(data.notes),
      source: "target_env_web_portal",
      status: "DISPATCH_PENDING",
      ipTruncated: ip.replace(/\.\d+$/, ".xxx"),
    };

    console.log(
      `[TES-LEAD] Valid inquiry logged: ${sanitizedLead.referenceId} | ${sanitizedLead.name} (${sanitizedLead.service} in ${sanitizedLead.suburb})`
    );

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: "Your cleaning service inquiry has been securely registered with Target Environmental Services.",
        dispatchDesk: "No. 38, Jethawana Road, Grandpass, Colombo 14",
        hotlines: ["011 436 1614", "077 763 8087"],
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Limit": "10",
          "X-RateLimit-Remaining": String(rateLimit.remaining),
        },
      }
    );
  } catch (err: any) {
    console.error("[TES-LEAD-ERROR] Unexpected server error in lead route:", err?.message || err);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while submitting. Please call 011 436 1614." },
      { status: 500 }
    );
  }
}
