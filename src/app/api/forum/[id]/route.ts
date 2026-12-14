import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id: postId } = await context.params;

  try {
    const body = (await request.json()) as {
      action?: "reply" | "like" | "flag";
      content?: string;
      author_name?: string;
      faith_tag?: string;
    };

    const supabase = getSupabaseClient();

    if (body.action === "like") {
      if (!supabase) {
        return NextResponse.json({ mode: "prototype", ok: true });
      }
      const { data: current } = await supabase
        .from("forum_posts")
        .select("likes")
        .eq("id", postId)
        .single();
      const nextLikes = (current?.likes || 0) + 1;
      await supabase
        .from("forum_posts")
        .update({ likes: nextLikes })
        .eq("id", postId);
      return NextResponse.json({ mode: "database", ok: true, likes: nextLikes });
    }

    if (body.action === "flag") {
      if (supabase) {
        await supabase
          .from("forum_posts")
          .update({ flagged: true })
          .eq("id", postId);
      }
      return NextResponse.json({ ok: true });
    }

    // Default action: add reply
    const content = body.content?.trim() || "";
    const author_name = body.author_name?.trim() || "";
    const faith_tag = body.faith_tag?.trim() || "";

    if (content.length < 2 || author_name.length < 1) {
      return NextResponse.json(
        { error: "Reply content and name are required." },
        { status: 400 }
      );
    }

    if (!supabase) {
      return NextResponse.json(
        {
          mode: "prototype",
          reply: {
            id: `local-r-${Date.now()}`,
            post_id: postId,
            content,
            author_name,
            faith_tag,
            created_at: new Date().toISOString(),
          },
        },
        { status: 201 }
      );
    }

    const { data, error } = await supabase
      .from("forum_replies")
      .insert([{ post_id: postId, content, author_name, faith_tag }])
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ mode: "database", reply: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Action failed. Please try again." },
      { status: 500 }
    );
  }
}
