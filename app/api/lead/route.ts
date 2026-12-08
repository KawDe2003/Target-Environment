import { NextResponse } from "next/server";
import { QuoteLeadSchema, checkRateLimit, sanitizeText } from "@/lib/security";
import { deliverLead } from "@/lib/deliverLead";

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many quote requests from this connection. Please call 011 436 1614 directly.",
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

    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > 65536) {
      return NextResponse.json(
        { success: false, error: "Payload exceeds size limits." },
        { status: 413 }
      );
    }

    const rawBody = await request.json();
    const parseResult = QuoteLeadSchema.safeParse(rawBody);
    if (!parseResult.success) {
      const firstIssue =
        (parseResult.error.issues && parseResult.error.issues[0]) ||
        (parseResult.error as { errors?: { message?: string }[] }).errors?.[0];
      const firstError = firstIssue?.message || "Invalid inquiry data provided.";
      return NextResponse.json({ success: false, error: firstError }, { status: 400 });
    }

    const data = parseResult.data;

    if (data.website || data.company_website) {
      console.warn(`[SECURITY] Bot honeypot triggered by IP ${ip}`);
      return NextResponse.json({ success: true, referenceId: "TES-BOT-FILTERED" }, { status: 200 });
    }

    const year = new Date().getFullYear();
    const referenceId = `TES-${year}-${Date.now().toString(36).toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const sanitizedLead = {
      referenceId,
      receivedAt,
      name: sanitizeText(data.name),
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email || ""),
      service: sanitizeText(data.service || "General Cleaning"),
      propertyType: sanitizeText(data.propertyType || "Commercial / Residential"),
      size: sanitizeText(data.size || ""),
      suburb: sanitizeText(data.suburb || ""),
      preferredDate: sanitizeText(data.preferredDate || ""),
      notes: sanitizeText(data.notes || ""),
    };

    await deliverLead(sanitizedLead);

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: "Quotation request received successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[LEAD_API_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Unable to process your request right now. Please call 011 436 1614." },
      { status: 500 }
    );
  }
}
