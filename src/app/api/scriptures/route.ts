import { NextResponse } from "next/server";

export interface ScriptureVerseItem {
  number: string;
  original?: string;
  text: string;
  secondaryText?: string;
}

export interface ScriptureResponse {
  title: string;
  subtitle: string;
  source: string;
  items: ScriptureVerseItem[];
  totalCount?: number;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const faith = searchParams.get("faith");

  try {
    if (faith === "islam") {
      const surah = Number(searchParams.get("surah") || "1");
      if (surah < 1 || surah > 114) {
        return NextResponse.json({ error: "Invalid surah number" }, { status: 400 });
      }
      const res = await fetch(
        `https://api.alquran.cloud/v1/surah/${surah}/editions/quran-uthmani,en.asad,my.ghazi`,
        { next: { revalidate: 86400 } }
      );
      if (!res.ok) throw new Error("Failed to fetch Quran");
      const json = await res.json();
      const [arEd, enEd, myEd] = json.data as [
        { englishName: string; name: string; ayahs: { numberInSurah: number; text: string }[] },
        { ayahs: { text: string }[] },
        { ayahs: { text: string }[] },
      ];

      const items: ScriptureVerseItem[] = arEd.ayahs.map((ayah, idx) => ({
        number: String(ayah.numberInSurah),
        original: ayah.text,
        text: myEd?.ayahs?.[idx]?.text || enEd.ayahs[idx].text,
        secondaryText: enEd.ayahs[idx].text,
      }));

      const payload: ScriptureResponse = {
        title: `${surah}. ${arEd.englishName} (${arEd.name})`,
        subtitle: "Arabic (Uthmani) • Burmese (Ghazi) • English (Asad)",
        source: "AlQuran Cloud Open API",
        items,
        totalCount: items.length,
      };
      return NextResponse.json(payload);
    }

    if (faith === "christianity") {
      const book = searchParams.get("book") || "John";
      const chapter = Number(searchParams.get("chapter") || "1");
      const encoded = encodeURIComponent(`${book} ${chapter}`);
      const res = await fetch(`https://bible-api.com/${encoded}?translation=web`, {
        next: { revalidate: 86400 },
      });
      if (!res.ok) throw new Error("Failed to fetch Bible chapter");
      const json = (await res.json()) as {
        reference: string;
        translation_name: string;
        verses: { verse: number; text: string }[];
      };

      const payload: ScriptureResponse = {
        title: json.reference,
        subtitle: json.translation_name,
        source: "bible-api.com (World English Bible — Public Domain)",
        items: json.verses.map((v) => ({
          number: String(v.verse),
          text: v.text.trim(),
        })),
        totalCount: json.verses.length,
      };
      return NextResponse.json(payload);
    }

    if (faith === "buddhism") {
      const sutta = searchParams.get("sutta") || "dhp1-20";
      const res = await fetch(
        `https://suttacentral.net/api/bilarasuttas/${encodeURIComponent(sutta)}/sujato`,
        { next: { revalidate: 86400 } }
      );
      if (!res.ok) throw new Error("Failed to fetch SuttaCentral text");
      const json = (await res.json()) as {
        keys_order: string[];
        root_text: Record<string, string>;
        translation_text: Record<string, string>;
      };

      const items: ScriptureVerseItem[] = json.keys_order
        .filter((k) => json.translation_text?.[k] || json.root_text?.[k])
        .map((k) => ({
          number: k.split(":")[1] || k,
          original: json.root_text?.[k],
          text: json.translation_text?.[k] || json.root_text?.[k] || "",
        }));

      const payload: ScriptureResponse = {
        title: sutta.toUpperCase(),
        subtitle: "Pali Root & English Translation (Bhikkhu Sujato)",
        source: "SuttaCentral Open API",
        items,
        totalCount: items.length,
      };
      return NextResponse.json(payload);
    }

    if (faith === "hinduism") {
      const chapter = Number(searchParams.get("chapter") || "1");
      const start = Math.max(1, Number(searchParams.get("start") || "1"));
      const limit = Math.min(12, Math.max(1, Number(searchParams.get("limit") || "10")));

      const chapRes = await fetch(
        `https://vedicscriptures.github.io/chapter/${chapter}`,
        { next: { revalidate: 86400 } }
      );
      if (!chapRes.ok) throw new Error("Failed to fetch Gita chapter");
      const chapJson = (await chapRes.json()) as {
        chapter_number: number;
        verses_count: number;
        name: string;
        meaning: { en: string };
        summary: { en: string };
      };

      const end = Math.min(chapJson.verses_count, start + limit - 1);
      const verseNums = Array.from({ length: end - start + 1 }, (_, i) => start + i);

      const verseResults = await Promise.all(
        verseNums.map(async (vNum) => {
          const vRes = await fetch(
            `https://vedicscriptures.github.io/slok/${chapter}/${vNum}`,
            { next: { revalidate: 86400 } }
          );
          if (!vRes.ok) return null;
          return vRes.json();
        })
      );

      const items: ScriptureVerseItem[] = verseResults
        .filter(Boolean)
        .map((v: { verse: number; slok: string; siva?: { et?: string }; tej?: { et?: string } }) => ({
          number: String(v.verse),
          original: v.slok,
          text: v.siva?.et || v.tej?.et || "",
        }));

      const payload: ScriptureResponse = {
        title: `Bhagavad Gita — Chapter ${chapJson.chapter_number}: ${chapJson.meaning.en}`,
        subtitle: `${chapJson.name} • Verses ${start}–${end} of ${chapJson.verses_count}`,
        source: "Vedic Scriptures Open API",
        items,
        totalCount: chapJson.verses_count,
      };
      return NextResponse.json(payload);
    }

    return NextResponse.json({ error: "Unsupported faith parameter" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Unable to load scripture text right now. Please try again." },
      { status: 502 }
    );
  }
}
