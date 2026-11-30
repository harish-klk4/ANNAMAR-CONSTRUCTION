import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  location?: string;
  requirements?: string;
  website?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    // Silently ignore honeypot bot submissions
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const projectType = (body.projectType || "").trim();
    const location = (body.location || "").trim();
    const requirements = (body.requirements || "").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Please provide a valid name." }, { status: 400 });
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!projectType || !location || requirements.length < 15) {
      return NextResponse.json(
        {
          error:
            "Please include project type, location, and at least 15 characters describing your requirements.",
        },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand: "Annamar Construction",
          submittedAt: new Date().toISOString(),
          name,
          phone,
          email,
          projectType,
          location,
          requirements,
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          { error: "Configured enquiry relay returned an error. Please try again shortly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Thank you. Your enquiry has been forwarded to Annamar Construction.",
      });
    }

    // Backend delivery service not yet configured
    return NextResponse.json({
      ok: true,
      delivered: false,
      message:
        "Your enquiry passed validation. To route submissions directly to the owner's inbox or CRM, configure ENQUIRY_WEBHOOK_URL on the server.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request format." },
      { status: 400 }
    );
  }
}
