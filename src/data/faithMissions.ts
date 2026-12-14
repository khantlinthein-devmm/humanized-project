export type FaithPath =
  | "buddhism"
  | "christianity"
  | "islam"
  | "hinduism"
  | "interfaith";

export interface FaithPathConfig {
  id: FaithPath;
  label: { my: string; en: string };
  meditationLabel: { my: string; en: string };
  chantingLabel: { my: string; en: string };
  readingLabel: { my: string; en: string };
  kindnessLabel: { my: string; en: string };
  missions: {
    meditation: { my: (mins: number) => string; en: (mins: number) => string };
    chanting: { my: string; en: string };
    wisdomKindness: { my: string; en: string };
    note: { my: string; en: string };
    streak: { my: string; en: string };
  };
  levels: { my: string; en: string }[];
}

export const FAITH_PATH_CONFIGS: Record<FaithPath, FaithPathConfig> = {
  buddhism: {
    id: "buddhism",
    label: { my: "ဗုဒ္ဓဘာသာ", en: "Buddhism" },
    meditationLabel: {
      my: "တရားထိုင်ခြင်း (ဝိပဿနာ / သမထ)",
      en: "Meditation (Vipassana / Samatha)",
    },
    chantingLabel: {
      my: "ဘုရားရှိခိုး / ပုတီးစိပ် / ပဋ္ဌာန်း (သို့) ပရိတ်ကြီး ရွတ်ဖတ်ပြီးပြီ",
      en: "Daily Homage, Mala Beads, Patthana or Paritta Completed",
    },
    readingLabel: {
      my: "ဓမ္မပဒ သို့မဟုတ် သုတ္တန်တစ်ပုဒ် ဖတ်ရှုပြီးပြီ",
      en: "Read Dhammapada or a Tipitaka Discourse",
    },
    kindnessLabel: {
      my: "ဒါနပြု / မေတ္တာပို့၍ အမျှပေးဝေပြီးပြီ",
      en: "Practiced Dana (Generosity) & Shared Metta / Merit",
    },
    missions: {
      meditation: {
        my: (m) => `တရားထိုင် ${m} မိနစ် ပြည့်အောင် ရှုမှတ်ပါ`,
        en: (m) => `Complete ${m} min of Mindfulness Meditation`,
      },
      chanting: {
        my: "ပဋ္ဌာန်း ၂၄ ပစ္စည်း သို့မဟုတ် ပရိတ်ကြီး ၁ ပုဒ် ရွတ်ဖတ်ပါ",
        en: "Recite Patthana 24 Paccaya, Paritta, or Mala Beads",
      },
      wisdomKindness: {
        my: "ဓမ္မပဒဖတ်၍ မေတ္တာပို့ / ဒါနကောင်းမှု ၁ ခု ပြုလုပ်ပါ",
        en: "Read Dhamma & Practice 1 Act of Dana / Metta",
      },
      note: {
        my: "ဓမ္မဆင်ခြင်ချက် မှတ်စု အနည်းဆုံး ၁ ခု ရေးပါ",
        en: "Write at least 1 Dhamma Reflection Note",
      },
      streak: {
        my: "၃ ရက်ဆက်တိုက် သတိပဋ္ဌာန် Streak ရယူပါ",
        en: "Reach a 3-Day Mindfulness Streak",
      },
    },
    levels: [
      { my: "ငြိမ်းချမ်းမှု ရှာဖွေသူ", en: "Seeker of Peace" },
      { my: "သတိတရား လျှောက်လှမ်းသူ", en: "Mindful Walker" },
      { my: "မေတ္တာပွားများသူ", en: "Metta Cultivator" },
      { my: "ခန္တီနှင့် ပညာရှင်", en: "Steadfast in Wisdom" },
      { my: "ငြိမ်းအေးသော နှလုံးသားရှင်", en: "Serene Heart" },
    ],
  },

  christianity: {
    id: "christianity",
    label: { my: "ခရစ်ယာန်ဘာသာ", en: "Christianity" },
    meditationLabel: {
      my: "တိတ်ဆိတ်စွာ ဆုတောင်းဆင်ခြင်ချိန် (Contemplation)",
      en: "Quiet Prayer & Contemplation",
    },
    chantingLabel: {
      my: "နေ့စဉ် ကျေးဇူးတော်ချီးမွမ်း ဆုတောင်းခြင်း ပြီးမြောက်ပြီ",
      en: "Daily Gratitude & Peace Prayer Completed",
    },
    readingLabel: {
      my: "သမ္မာကျမ်းစာ အခန်း ၁ ခန်း ဖတ်ရှုပြီးပြီ",
      en: "Read 1 Chapter of the Holy Bible",
    },
    kindnessLabel: {
      my: "အိမ်နီးချင်းအား မေတ္တာဖြင့် ကူညီစာနာမှု ၁ ခု ပြုလုပ်ပြီးပြီ",
      en: "Served or Encouraged a Neighbor with Love Today",
    },
    missions: {
      meditation: {
        my: (m) => `တိတ်ဆိတ်စွာ ဆုတောင်းဆင်ခြင်ချိန် ${m} မိနစ် ပြည့်အောင်ပြုပါ`,
        en: (m) => `Spend ${m} min in Quiet Prayer & Contemplation`,
      },
      chanting: {
        my: "နေ့စဉ် ကျေးဇူးတော်ချီးမွမ်း ဆုတောင်းပါ",
        en: "Complete Daily Gratitude & Peace Prayer",
      },
      wisdomKindness: {
        my: "သမ္မာကျမ်းစာ ၁ ခန်းဖတ်၍ ကရုဏာလုပ်ငန်း ၁ ခု ပြုပါ",
        en: "Read Bible & Practice 1 Act of Neighborly Love",
      },
      note: {
        my: "ကျေးဇူးတော် မှတ်စု အနည်းဆုံး ၁ ခု ရေးပါ",
        en: "Write at least 1 Gratitude & Grace Note",
      },
      streak: {
        my: "၃ ရက်ဆက်တိုက် Grace Streak ရယူပါ",
        en: "Reach a 3-Day Grace & Prayer Streak",
      },
    },
    levels: [
      { my: "မျှော်လင့်ခြင်း ရှာဖွေသူ", en: "Seeker of Hope" },
      { my: "ကျေးဇူးသိတတ်သူ", en: "Grateful Heart" },
      { my: "မေတ္တာအစေခံ", en: "Servant of Love" },
      { my: "ခွင့်လွှတ်ခြင်း တံတားဆောက်သူ", en: "Reconciler" },
      { my: "Agape ငြိမ်းချမ်းရေး ဖန်တီးသူ", en: "Agape Peacemaker" },
    ],
  },

  islam: {
    id: "islam",
    label: { my: "အစ္စလာမ်ဘာသာ", en: "Islam" },
    meditationLabel: {
      my: "တိတ်ဆိတ်စွာ ဆင်ခြင်ခြင်း (Tafakkur)",
      en: "Quiet Reflection (Tafakkur)",
    },
    chantingLabel: {
      my: "နေ့စဉ် ဝတ်ပြုခြင်း (Salah) နှင့် Tasbih ၃၃ လုံး စိပ်ပြီးပြီ",
      en: "Daily Prayer (Salah) & Digital Tasbih (Dhikr) Completed",
    },
    readingLabel: {
      my: "ကျမ်းတော်မြတ်ကုရ်အာန် စူရာဟ် ၁ ပုဒ် ဖတ်ရှုပြီးပြီ",
      en: "Read a Surah or Passage from the Holy Quran",
    },
    kindnessLabel: {
      my: "Sadaqah (ဒါန) သို့မဟုတ် ငြိမ်းချမ်းစွာ နှုတ်ဆက်ကူညီမှု ပြုလုပ်ပြီးပြီ",
      en: "Practiced Sadaqah (Charity) or Kindness Today",
    },
    missions: {
      meditation: {
        my: (m) => `Tafakkur တိတ်ဆိတ်စွာ ဆင်ခြင်ချိန် ${m} မိနစ် ပြည့်အောင်ပြုပါ`,
        en: (m) => `Spend ${m} min in Mindful Reflection (Tafakkur)`,
      },
      chanting: {
        my: "နေ့စဉ် ဝတ်ပြုခြင်း / Tasbih ၃၃ လုံး စိပ်ပါ",
        en: "Complete Daily Salah & 33-Bead Dhikr (Tasbih)",
      },
      wisdomKindness: {
        my: "ကုရ်အာန်ဖတ်၍ Sadaqah ကောင်းမှု ၁ ခု ပြုလုပ်ပါ",
        en: "Read the Quran & Practice 1 Act of Sadaqah",
      },
      note: {
        my: "ကျေးဇူးသိတတ်မှု (Shukr) မှတ်စု ၁ ခု ရေးပါ",
        en: "Write at least 1 Gratitude (Shukr) Note",
      },
      streak: {
        my: "၃ ရက်ဆက်တိုက် Salam Streak ရယူပါ",
        en: "Reach a 3-Day Salam & Devotion Streak",
      },
    },
    levels: [
      { my: "ငြိမ်းချမ်းမှု ရှာဖွေသူ", en: "Seeker of Salam" },
      { my: "ကျေးဇူးသိတတ်သူ (Shakir)", en: "Grateful Heart" },
      { my: "ကြင်နာမှု ကျင့်သုံးသူ (Ihsan)", en: "Practitioner of Ihsan" },
      { my: "တရားမျှတမှုနှင့် ကရုဏာရှင်", en: "Merciful & Just" },
      { my: "ငြိမ်းချမ်းရေး သံတမန်", en: "Ambassador of Salam" },
    ],
  },

  hinduism: {
    id: "hinduism",
    label: { my: "ဟိန္ဒူဘာသာ", en: "Hinduism" },
    meditationLabel: {
      my: "ယောဂနှင့် တရားရှုမှတ်ခြင်း (Yoga / Dhyana)",
      en: "Yoga & Meditation (Dhyana)",
    },
    chantingLabel: {
      my: "ပူဇော်ဝတ်ပြုခြင်း (Puja) နှင့် Shanti Mantra ရွတ်ဆိုပြီးပြီ",
      en: "Daily Puja & Shanti Mantra Completed",
    },
    readingLabel: {
      my: "ဘဂဝါဒ်ဂီတာ ဂါထာများ ဖတ်ရှုပြီးပြီ",
      en: "Read Verses from the Bhagavad Gita",
    },
    kindnessLabel: {
      my: "Seva (ကိုယ်ကျိုးမဖက် အစေခံခြင်း) ကောင်းမှု ၁ ခု ပြုလုပ်ပြီးပြီ",
      en: "Practiced Seva (Selfless Service) Today",
    },
    missions: {
      meditation: {
        my: (m) => `Yoga / Dhyana တရားရှုမှတ်ချိန် ${m} မိနစ် ပြည့်အောင်ပြုပါ`,
        en: (m) => `Complete ${m} min of Yoga or Dhyana Meditation`,
      },
      chanting: {
        my: "နေ့စဉ် Puja ဝတ်ပြုခြင်း / Shanti Mantra ရွတ်ဆိုပါ",
        en: "Complete Daily Puja or Shanti Mantra",
      },
      wisdomKindness: {
        my: "ဘဂဝါဒ်ဂီတာ ဖတ်၍ Seva ကောင်းမှု ၁ ခု ပြုလုပ်ပါ",
        en: "Read Bhagavad Gita & Practice 1 Act of Seva",
      },
      note: {
        my: "Dharma ဆင်ခြင်ချက် မှတ်စု ၁ ခု ရေးပါ",
        en: "Write at least 1 Dharma Reflection Note",
      },
      streak: {
        my: "၃ ရက်ဆက်တိုက် Shanti Streak ရယူပါ",
        en: "Reach a 3-Day Shanti & Dharma Streak",
      },
    },
    levels: [
      { my: "အမှန်တရား ရှာဖွေသူ", en: "Seeker of Satya" },
      { my: "ငြိမ်းချမ်းမှု ကျင့်ကြံသူ", en: "Shanti Practitioner" },
      { my: "ဓမ္မလမ်းလျှောက်သူ", en: "Walker of Dharma" },
      { my: "မေတ္တာနှင့် Seva ရှင်", en: "Heart of Seva" },
      { my: "ကမ္ဘာ့မိသားစု တည်ဆောက်သူ", en: "One-Family Builder" },
    ],
  },

  interfaith: {
    id: "interfaith",
    label: { my: "ဘာသာပေါင်းစုံ (All Faiths)", en: "Interfaith / All" },
    meditationLabel: {
      my: "တရားထိုင် / တိတ်ဆိတ်စွာ ဆင်ခြင်ချိန်",
      en: "Meditation / Quiet Contemplation",
    },
    chantingLabel: {
      my: "နေ့စဉ် ဆုတောင်း / ပုတီးစိပ် / ကျေးဇူးတင်ခြင်း ပြီးမြောက်ပြီ",
      en: "Daily Prayer, Chanting, or Gratitude Completed",
    },
    readingLabel: {
      my: "တူညီသော အဆုံးအမ သို့မဟုတ် ကျမ်းစာ ဖတ်ရှုပြီးပြီ",
      en: "Read Common Teachings or Sacred Scripture",
    },
    kindnessLabel: {
      my: "ယနေ့ ကြင်နာစာနာမှု / ကောင်းမှု ၁ ခု ပြုလုပ်ပြီးပြီ",
      en: "Practiced One Act of Kindness Today",
    },
    missions: {
      meditation: {
        my: (m) => `တိတ်ဆိတ်စွာ ဆင်ခြင်ချိန် ${m} မိနစ် ပြည့်အောင် လေ့ကျင့်ပါ`,
        en: (m) => `Complete ${m} min of Quiet Contemplation`,
      },
      chanting: {
        my: "နေ့စဉ် ဆုတောင်း / ပုတီးစိပ် / ကျေးဇူးတင်ခြင်း ပြုလုပ်ပါ",
        en: "Complete Daily Prayer, Chanting, or Gratitude",
      },
      wisdomKindness: {
        my: "ကျမ်းစာဖတ်၍ ကောင်းမှု ၁ ခု ပြုလုပ်ပါ",
        en: "Read Scripture & Do 1 Act of Kindness",
      },
      note: {
        my: "ကိုယ်ပိုင် ဆင်ခြင်ချက် မှတ်စု ၁ ခု ရေးပါ",
        en: "Write at least 1 Private Reflection Note",
      },
      streak: {
        my: "၃ ရက်ဆက်တိုက် Agape Streak ရယူပါ",
        en: "Reach a 3-Day Peace Streak",
      },
    },
    levels: [
      { my: "ငြိမ်းချမ်းမှု ရှာဖွေသူ", en: "Seeker of Peace" },
      { my: "သတိတရား လျှောက်လှမ်းသူ", en: "Mindful Walker" },
      { my: "နားလည်မှု တံတားဆောက်သူ", en: "Bridge Builder" },
      { my: "မေတ္တာနှလုံးသားရှင်", en: "Compassionate Heart" },
      { my: "Agape ငြိမ်းချမ်းရေး ဖန်တီးသူ", en: "Agape Peacemaker" },
    ],
  },
};

export const DAILY_ROTATING_MISSIONS: Record<
  FaithPath,
  { my: string; en: string; href: string }[]
> = {
  buddhism: [
    {
      my: "ယနေ့အထူး Mission: ဓမ္မပဒ သို့မဟုတ် ပဋ္ဌာန်းမှ ကျမ်းပိုဒ် ၁ ခုကို Share Card ထုတ်၍ မိတ်ဆွေထံ မျှဝေပါ",
      en: "Today's Bonus: Share 1 Verse Card from Dhammapada or Patthana with a friend",
      href: "/scriptures?faith=buddhism",
    },
    {
      my: "ယနေ့အထူး Mission: Forum ဆွေးနွေးခန်းတွင် အားပေးစကား ၁ ခု Reply ပြန်ပါ",
      en: "Today's Bonus: Leave 1 encouraging reply in the Community Forum",
      href: "/forum",
    },
    {
      my: "ယနေ့အထူး Mission: ရန်ကုန်/မန္တလေး အွန်လိုင်းဘုရားဖူးတွင် ဆီမီးပူဇော်၍ မေတ္တာပို့ပါ",
      en: "Today's Bonus: Offer light & goodwill in the Visual Pagoda Homage studio",
      href: "/faiths",
    },
    {
      my: "ယနေ့အထူး Mission: တူညီသော အဆုံးအမများ (Common Teachings) မှ အခြားဘာသာ ၁ ခု၏ မေတ္တာအဆုံးအမ ဖတ်ပါ",
      en: "Today's Bonus: Read 1 compassion teaching from another faith on Common Teachings",
      href: "/teachings",
    },
  ],
  christianity: [
    {
      my: "ယနေ့အထူး Mission: သမ္မာကျမ်းစာမှ နှစ်သက်ရာ ကျမ်းပိုဒ် ၁ ခုကို Share Card ထုတ်၍ မျှဝေပါ",
      en: "Today's Bonus: Create & share 1 Bible Verse Card with someone you care about",
      href: "/scriptures?faith=christianity",
    },
    {
      my: "ယနေ့အထူး Mission: Forum ဆွေးနွေးခန်းတွင် ငြိမ်းချမ်းသော အားပေးစကား ၁ ခု ရေးပါ",
      en: "Today's Bonus: Post 1 kind, uplifting reply in the Community Forum",
      href: "/forum",
    },
    {
      my: "ယနေ့အထူး Mission: Faiths စာမျက်နှာတွင် ငြိမ်းချမ်းရေး ဖယောင်းတိုင် ထွန်းညှိဆုတောင်းပါ",
      en: "Today's Bonus: Light a peace candle in the Faiths interactive studio",
      href: "/faiths",
    },
  ],
  islam: [
    {
      my: "ယနေ့အထူး Mission: ကုရ်အာန်မှ အာယသ်တော် ၁ ပိုဒ်ကို Share Card ထုတ်၍ မျှဝေပါ",
      en: "Today's Bonus: Share 1 Quran Verse Card with family or friends",
      href: "/scriptures?faith=islam",
    },
    {
      my: "ယနေ့အထူး Mission: Digital Tasbih ၃၃ လုံး စိပ်၍ ငြိမ်းချမ်းမှု ဆုတောင်းပါ",
      en: "Today's Bonus: Complete 33 beads on the Digital Tasbih tool",
      href: "/faiths",
    },
    {
      my: "ယနေ့အထူး Mission: Forum တွင် မတူညီသော ဘာသာဝင်မိတ်ဆွေတစ်ဦးအား Salam နှုတ်ဆက်ပါ",
      en: "Today's Bonus: Greet a neighbor warmly in the Community Forum",
      href: "/forum",
    },
  ],
  hinduism: [
    {
      my: "ယနေ့အထူး Mission: ဘဂဝါဒ်ဂီတာမှ ဂါထာ ၁ ပိုဒ်ကို Share Card ထုတ်၍ မျှဝေပါ",
      en: "Today's Bonus: Create & share 1 Bhagavad Gita Verse Card",
      href: "/scriptures?faith=hinduism",
    },
    {
      my: "ယနေ့အထူး Mission: Shanti Breath ၁ မိနစ် အသက်ရှူ လေ့ကျင့်ခန်း ပြုလုပ်ပါ",
      en: "Today's Bonus: Complete 1 minute of Shanti Breathing on Faiths page",
      href: "/faiths",
    },
    {
      my: "ယနေ့အထူး Mission: Forum တွင် အပြုသဘောဆောင်သော ဆင်ခြင်ချက် ၁ ခု မျှဝေပါ",
      en: "Today's Bonus: Share 1 positive reflection in the Community Forum",
      href: "/forum",
    },
  ],
  interfaith: [
    {
      my: "ယနေ့အထူး Mission: Common Teachings မှ Quote Card ၁ ခုကို မိတ်ဆွေထံ မျှဝေပါ",
      en: "Today's Bonus: Share 1 Common Teachings Quote Card with a friend",
      href: "/teachings",
    },
    {
      my: "ယနေ့အထူး Mission: Forum ဆွေးနွေးခန်းတွင် ပါဝင်ဆွေးနွေးပါ",
      en: "Today's Bonus: Join a conversation in the Community Forum",
      href: "/forum",
    },
    {
      my: "ယနေ့အထူး Mission: Interfaith Calendar မှ နှုတ်ဆက်စာ ၁ ခုကို လေ့လာပါ",
      en: "Today's Bonus: Explore a sacred holiday greeting in the Interfaith Calendar",
      href: "/faiths",
    },
  ],
};
