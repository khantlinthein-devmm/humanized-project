import { NextResponse } from "next/server";
import {
  BIBLE_BOOKS,
  BUDDHIST_SUTTAS,
  GITA_CHAPTER_SUMMARIES_MY,
} from "@/data/scriptureCatalog";
import buddhismMy from "@/data/scriptures-my/buddhism.json";
import hinduismMy from "@/data/scriptures-my/hinduism.json";
import { LOCAL_BUDDHIST_TEXTS } from "@/data/scriptures-my/parittaPatthana";

export interface ScriptureVerseItem {
  number: string;
  original?: string;
  text: string;
  secondaryText?: string;
  audioUrl?: string;
}

export interface ScriptureResponse {
  title: string;
  subtitle: string;
  source: string;
  summaryMy?: string;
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
        `https://api.alquran.cloud/v1/surah/${surah}/editions/quran-uthmani,en.asad,my.ghazi,ar.alafasy`,
        { next: { revalidate: 86400 } }
      );
      if (!res.ok) throw new Error("Failed to fetch Quran");
      const json = await res.json();
      const [arEd, enEd, myEd, audioEd] = json.data as [
        { englishName: string; name: string; ayahs: { numberInSurah: number; text: string }[] },
        { ayahs: { text: string }[] },
        { ayahs: { text: string }[] },
        { ayahs: { audio?: string }[] },
      ];

      const items: ScriptureVerseItem[] = arEd.ayahs.map((ayah, idx) => ({
        number: String(ayah.numberInSurah),
        original: ayah.text,
        text: myEd?.ayahs?.[idx]?.text || enEd.ayahs[idx].text,
        secondaryText: enEd.ayahs[idx].text,
        audioUrl: audioEd?.ayahs?.[idx]?.audio || undefined,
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
      const bookIndex = BIBLE_BOOKS.findIndex((b) => b.name === book);
      const bookNum = bookIndex >= 0 ? bookIndex + 1 : 43;
      const bookMeta = BIBLE_BOOKS[bookIndex >= 0 ? bookIndex : 42];
      const encoded = encodeURIComponent(`${book} ${chapter}`);

      const [enRes, myRes] = await Promise.all([
        fetch(`https://bible-api.com/${encoded}?translation=web`, {
          next: { revalidate: 86400 },
        }),
        fetch(`https://api.getbible.net/v2/judson/${bookNum}/${chapter}.json`, {
          next: { revalidate: 86400 },
        }).catch(() => null),
      ]);

      if (!enRes.ok && (!myRes || !myRes.ok)) {
        throw new Error("Failed to fetch Bible chapter");
      }

      const enJson = enRes.ok
        ? ((await enRes.json()) as {
            reference: string;
            translation_name: string;
            verses: { verse: number; text: string }[];
          })
        : null;

      const myJson =
        myRes && myRes.ok
          ? ((await myRes.json()) as {
              book_name: string;
              chapter: number;
              verses: { verse: number; text: string }[];
            })
          : null;

      const myVerseMap = new Map<number, string>();
      if (myJson?.verses) {
        for (const v of myJson.verses) {
          myVerseMap.set(v.verse, v.text.trim());
        }
      }

      const baseVerses = enJson?.verses || myJson?.verses || [];
      const items: ScriptureVerseItem[] = baseVerses.map((v) => {
        const myText = myVerseMap.get(v.verse);
        const enText = enJson ? v.text.trim() : undefined;
        return {
          number: String(v.verse),
          text: myText || enText || "",
          secondaryText: myText && enText ? enText : undefined,
        };
      });

      const payload: ScriptureResponse = {
        title: `${bookMeta.my} (${enJson?.reference || `${book} ${chapter}`})`,
        subtitle: myJson
          ? "Burmese (Judson 1835) • World English Bible"
          : enJson?.translation_name || "World English Bible",
        source: "getbible.net (Judson) & bible-api.com (WEB)",
        items,
        totalCount: items.length,
      };
      return NextResponse.json(payload);
    }

    if (faith === "buddhism") {
      const sutta = searchParams.get("sutta") || "patthana-24";
      if (LOCAL_BUDDHIST_TEXTS[sutta]) {
        return NextResponse.json(LOCAL_BUDDHIST_TEXTS[sutta]);
      }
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

      const mySuttaMap = (buddhismMy as Record<string, Record<string, string>>)[sutta] || {};

      const items: ScriptureVerseItem[] = json.keys_order
        .filter((k) => json.translation_text?.[k] || json.root_text?.[k])
        .map((k) => {
          const myText = mySuttaMap[k];
          const enText = json.translation_text?.[k]?.replace(/<[^>]+>/g, "").trim();
          return {
            number: k.split(":")[1] || k,
            original: json.root_text?.[k]?.replace(/<[^>]+>/g, "").trim(),
            text: myText || enText || json.root_text?.[k] || "",
            secondaryText: myText && enText ? enText : undefined,
          };
        });

      const suttaMeta = BUDDHIST_SUTTAS.find((item) => item.id === sutta);

      const payload: ScriptureResponse = {
        title: suttaMeta ? suttaMeta.title.my : sutta.toUpperCase(),
        subtitle: Object.keys(mySuttaMap).length > 0
          ? "Pali Root • Burmese (JSON) • English (Bhikkhu Sujato)"
          : "Pali Root & English Translation (Bhikkhu Sujato)",
        source: "SuttaCentral Open API & Agape Burmese JSON",
        summaryMy: suttaMeta?.summaryMy,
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

      const myGitaMap = (hinduismMy as Record<string, Record<string, string>>)[String(chapter)] || {};

      const items: ScriptureVerseItem[] = verseResults
        .filter(Boolean)
        .map((v: { verse: number; slok: string; siva?: { et?: string }; tej?: { et?: string } }) => {
          const myText = myGitaMap[String(v.verse)];
          const enText = v.siva?.et || v.tej?.et || "";
          return {
            number: String(v.verse),
            original: v.slok,
            text: myText || enText,
            secondaryText: myText && enText ? enText : undefined,
          };
        });

      const payload: ScriptureResponse = {
        title: `Bhagavad Gita — Chapter ${chapJson.chapter_number}: ${chapJson.meaning.en}`,
        subtitle: `${chapJson.name} • Verses ${start}–${end} of ${chapJson.verses_count}`,
        source: "Vedic Scriptures Open API & Agape Burmese JSON",
        summaryMy: GITA_CHAPTER_SUMMARIES_MY[chapJson.chapter_number],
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
