import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { ForumCategory, ForumPost, SEED_FORUM_POSTS } from "@/data/forumSeed";

const VALID_CATEGORIES: ForumCategory[] = [
  "general",
  "reflections",
  "projects",
  "questions",
];

export async function GET() {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({
      mode: "prototype",
      posts: SEED_FORUM_POSTS,
    });
  }

  try {
    const { data: posts, error: postsErr } = await supabase
      .from("forum_posts")
      .select("*")
      .eq("flagged", false)
      .order("created_at", { ascending: false })
      .limit(50);

    if (postsErr) throw postsErr;

    const postIds = (posts || []).map((p) => p.id);
    const { data: replies } =
      postIds.length > 0
        ? await supabase
            .from("forum_replies")
            .select("*")
            .in("post_id", postIds)
            .order("created_at", { ascending: true })
        : { data: [] };

    const replyMap = new Map<string, typeof replies>();
    for (const r of replies || []) {
      const list = replyMap.get(r.post_id) || [];
      list.push(r);
      replyMap.set(r.post_id, list);
    }

    const hydrated: ForumPost[] = (posts || []).map((p) => ({
      ...p,
      replies: replyMap.get(p.id) || [],
    }));

    return NextResponse.json({
      mode: "database",
      posts: hydrated,
    });
  } catch {
    return NextResponse.json({
      mode: "prototype",
      posts: SEED_FORUM_POSTS,
    });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      title?: string;
      content?: string;
      category?: ForumCategory;
      author_name?: string;
      faith_tag?: string;
    };

    const title = body.title?.trim() || "";
    const content = body.content?.trim() || "";
    const author_name = body.author_name?.trim() || "";
    const faith_tag = body.faith_tag?.trim() || "";
    const category: ForumCategory =
      body.category && VALID_CATEGORIES.includes(body.category)
        ? body.category
        : "general";

    if (title.length < 3 || content.length < 5 || author_name.length < 1) {
      return NextResponse.json(
        { error: "Title, content, and name are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      const localPost: ForumPost = {
        id: `local-${Date.now()}`,
        title,
        content,
        category,
        author_name,
        faith_tag,
        likes: 0,
        created_at: new Date().toISOString(),
        replies: [],
      };
      return NextResponse.json({ mode: "prototype", post: localPost }, { status: 201 });
    }

    const { data, error } = await supabase
      .from("forum_posts")
      .insert([{ title, content, category, author_name, faith_tag }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(
      { mode: "database", post: { ...data, replies: [] } },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to create forum post." },
      { status: 500 }
    );
  }
}
