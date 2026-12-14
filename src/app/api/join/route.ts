import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";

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

    // 1. Save directly to Supabase `join_submissions` table if configured
    const supabase = getSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("join_submissions")
        .insert([{ name, email, interest, message }]);
      if (error) {
        return NextResponse.json(
          { ok: false, error: "Could not save submission." },
          { status: 500 }
        );
      }
    }

    // 2. Optionally also forward to Formspree if configured
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    if (formspreeEndpoint) {
      await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, interest, message }),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true, stored: Boolean(supabase) });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
