import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { REAL_LIFE_STORIES } from "@/data/stories";

export interface LiveStory {
  id: string;
  title: string;
  summary: string;
  location: string;
  faiths_involved: string;
  author_name: string;
  created_at: string;
}

export async function GET() {
  const supabase = getSupabaseClient();
  if (!supabase) {
    const fallback: LiveStory[] = REAL_LIFE_STORIES.map((s) => ({
      id: s.id,
      title: s.title.my,
      summary: s.summary.my,
      location: s.location.my,
      faiths_involved: s.faithsInvolved.my,
      author_name: "Agape Community",
      created_at: "2026-12-14T00:00:00Z",
    }));
    return NextResponse.json({ mode: "static", stories: fallback });
  }

  try {
    const { data, error } = await supabase
      .from("community_stories")
      .select("id, title, summary, location, faiths_involved, author_name, created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) throw error;
    return NextResponse.json({ mode: "database", stories: data || [] });
  } catch {
    return NextResponse.json({ mode: "static", stories: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      title?: string;
      summary?: string;
      location?: string;
      faiths_involved?: string;
      author_name?: string;
    };

    const title = body.title?.trim() || "";
    const summary = body.summary?.trim() || "";
    const location = body.location?.trim() || "";
    const faiths_involved = body.faiths_involved?.trim() || "";
    const author_name = body.author_name?.trim() || "";

    if (title.length < 3 || summary.length < 10) {
      return NextResponse.json(
        { error: "Title and story summary are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ ok: true, mode: "static" }, { status: 201 });
    }

    const { error } = await supabase.from("community_stories").insert([
      {
        title,
        summary,
        location,
        faiths_involved,
        author_name,
        approved: false,
      },
    ]);

    if (error) throw error;
    return NextResponse.json({ ok: true, mode: "database" }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit story." },
      { status: 500 }
    );
  }
}
