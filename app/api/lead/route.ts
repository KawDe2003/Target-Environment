import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, propertyType, size, suburb, date, notes, calculatedEstimate, source } = body;

    // Validate required fields
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid full name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string" || phone.trim().length < 9) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid Sri Lankan phone or WhatsApp number." },
        { status: 400 }
      );
    }

    // Generate unique enterprise reference ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `TES-2026-${randomSuffix}`;
    const receivedAt = new Date().toISOString();

    const leadRecord = {
      referenceId,
      receivedAt,
      name: name.trim().replace(/[\r\n]/g, ""),
      phone: phone.trim().replace(/[\r\n]/g, ""),
      email: email ? String(email).trim().replace(/[\r\n]/g, "") : "Not provided",
      service: service || "General Cleaning Inquiry",
      propertyType: propertyType || "Not specified",
      size: size || "Standard",
      suburb: suburb || "Colombo Central",
      date: date || "Earliest Available",
      notes: notes ? String(notes).trim() : "",
      calculatedEstimate: calculatedEstimate || null,
      source: source || "website_form",
      status: "DISPATCH_PENDING",
    };

    // Server-side logging for operations review
    console.log(`[TES-LEAD] New quotation logged: ${referenceId} from ${leadRecord.name} (${leadRecord.phone})`);

    return NextResponse.json(
      {
        success: true,
        referenceId,
        lead: leadRecord,
        message: "Your cleaning estimate request has been registered with Colombo operations desk.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[TES-LEAD-ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Unable to process quotation request. Please reach our hotline directly." },
      { status: 500 }
    );
  }
}
