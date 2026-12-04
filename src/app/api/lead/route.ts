import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const requiredFields = [
      "fullName",
      "phone",
      "streetAddress",
      "city",
      "state",
      "zipCode",
    ] as const;

    const missing = requiredFields.filter(
      (field) => !body[field] || String(body[field]).trim() === ""
    );

    if (missing.length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: `Missing required fields: ${missing.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Ready for Resend / Nodemailer / CRM webhook integration
    return NextResponse.json(
      {
        ok: true,
        message: "Lead received. We will contact you within 24 hours.",
        receivedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
