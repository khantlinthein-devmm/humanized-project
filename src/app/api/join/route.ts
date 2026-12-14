import { NextResponse } from "next/server";

interface JoinPayload {
  name?: string;
  email?: string;
  interest?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as JoinPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const interest = body.interest?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Valid name and email are required." },
        { status: 400 }
      );
    }

    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    if (formspreeEndpoint) {
      const upstream = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, interest, message }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: "Failed to forward submission." },
          { status: 502 }
        );
      }
    } else {
      // Logged in Vercel server logs when no external form endpoint is configured
      console.info("[Humanized Join Submission]", { name, email, interest, message });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
