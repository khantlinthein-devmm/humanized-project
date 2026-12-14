export type ForumCategory = "general" | "reflections" | "projects" | "questions";

export interface ForumReply {
  id: string;
  post_id: string;
  content: string;
  author_name: string;
  faith_tag?: string;
  created_at: string;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  category: ForumCategory;
  author_name: string;
  faith_tag?: string;
  likes: number;
  flagged?: boolean;
  created_at: string;
  replies: ForumReply[];
}

export const FORUM_CATEGORIES: Record<
  ForumCategory,
  { my: string; en: string }
> = {
  general: { my: "အထွေထွေ ဆွေးနွေးခန်း", en: "General Interfaith" },
  reflections: { my: "အဆုံးအမ ဆင်ခြင်ချက်", en: "Reflections" },
  projects: { my: "ပရဟိတနှင့် ပူးပေါင်းမှု", en: "Community Projects" },
  questions: { my: "သိလိုသည်များ မေးမြန်းရန်", en: "Questions & Learning" },
};

export const SEED_FORUM_POSTS: ForumPost[] = [
  {
    id: "seed-1",
    title: "မတူညီသော ဘာသာဝင်များကြား အပြန်အလှန် လေးစားမှု ဘယ်လိုစတင်မလဲ။",
    content:
      "ကျွန်တော်တို့ ရပ်ကွက်ထဲမှာ ဘာသာပေါင်းစုံ မိတ်ဆွေတွေ အတူတကွ လက်ဖက်ရည်ဝိုင်း စကားဝိုင်းလေးတစ်ခု စတင်ချင်ပါတယ်။ Agape ထဲက Facilitator Kit ကို သုံးကြည့်ဖူးတဲ့သူတွေ ရှိရင် အတွေ့အကြုံလေး မျှဝေပေးပါဦး။",
    category: "general",
    author_name: "Ko Min",
    faith_tag: "Buddhism",
    likes: 12,
    created_at: "2026-12-12T08:30:00Z",
    replies: [
      {
        id: "seed-r1",
        post_id: "seed-1",
        content:
          "ကျွန်မတို့ မိတ်ဆွေ ၈ ယောက်နဲ့ ပြီးခဲ့တဲ့အပတ်က စမ်းလုပ်ကြည့်ပါတယ်။ အစမှာ Icebreaker မေးခွန်းနဲ့ စတင်လိုက်တော့ အားလုံး ပွင့်ပွင့်လင်းလင်းနဲ့ နွေးနွေးထွေးထွေး ဖြစ်သွားပါတယ်။",
        author_name: "May Thu",
        faith_tag: "Christianity",
        created_at: "2026-12-12T11:15:00Z",
      },
    ],
  },
  {
    id: "seed-2",
    title: "Golden Rule across all four faiths — What struck you most?",
    content:
      "Reading Luke 6:31, Hadith Bukhari 13, Mahabharata 5:1517, and the Metta Sutta side by side on Agape really moved me. Every tradition teaches treating others with the dignity we wish for ourselves.",
    category: "reflections",
    author_name: "Aung Kyaw",
    faith_tag: "Islam",
    likes: 19,
    created_at: "2026-12-13T04:00:00Z",
    replies: [
      {
        id: "seed-r2",
        post_id: "seed-2",
        content:
          "Completely agree! Sharing the PNG quote cards with my friends opened up really thoughtful conversations.",
        author_name: "Priya",
        faith_tag: "Hinduism",
        created_at: "2026-12-13T09:20:00Z",
      },
    ],
  },
  {
    id: "seed-3",
    title: "ရန်ကုန်/မန္တလေး လစဉ် ဘာသာပေါင်းစုံ သွေးလှူဒါန်းပွဲ စုပေါင်းစီစဉ်ရန်",
    content:
      "လာမည့်လတွင် ဘာသာမရွေး ပါဝင်နိုင်သည့် စုပေါင်းသွေးလှူဒါန်းပွဲနှင့် အစားအစာ မျှဝေခြင်း အစီအစဉ်လေး လုပ်ချင်ပါသည်။ ပါဝင်ကူညီလိုသူများ Reply ပြန်ပေးကြပါ။",
    category: "projects",
    author_name: "Thura",
    faith_tag: "Interfaith Volunteer",
    likes: 15,
    created_at: "2026-12-14T02:10:00Z",
    replies: [],
  },
];
