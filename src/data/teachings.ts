export type Locale = "my" | "en";

export type TopicId = "compassion" | "peace" | "integrity" | "forgiveness";
export type FaithId = "buddhism" | "christianity" | "islam" | "hinduism";

export interface TeachingEntry {
  id: string;
  topic: TopicId;
  faith: FaithId;
  quote: {
    my: string;
    en: string;
  };
  source: {
    my: string;
    en: string;
  };
  reflection: {
    my: string;
    en: string;
  };
}

export const TOPICS: Record<
  TopicId,
  { label: { my: string; en: string }; description: { my: string; en: string } }
> = {
  compassion: {
    label: { my: "မေတ္တာနှင့် စာနာမှု", en: "Compassion & Love" },
    description: {
      my: "သတ္တဝါအားလုံးအပေါ် ခွဲခြားမှုမရှိဘဲ မေတ္တာထားခြင်းနှင့် စာနာနားလည်ခြင်း",
      en: "Unconditional kindness, empathy, and care extended toward all living beings.",
    },
  },
  peace: {
    label: { my: "ငြိမ်းချမ်းရေး", en: "Peace & Harmony" },
    description: {
      my: "စိတ်နှလုံး ငြိမ်းချမ်းမှုမှတစ်ဆင့် လူ့အဖွဲ့အစည်းအတွင်း အေးချမ်းစွာ အတူယှဉ်တွဲနေထိုင်ခြင်း",
      en: "Cultivating inner stillness and building peaceful coexistence across communities.",
    },
  },
  integrity: {
    label: { my: "သမာဓိနှင့် ကိုယ်ကျင့်တရား", en: "Integrity & Mindfulness" },
    description: {
      my: "မှန်ကန်သော အတွေး၊ အပြော၊ အလုပ်တို့ဖြင့် ရိုးသားဖြောင့်မတ်စွာ နေထိုင်ခြင်း",
      en: "Living with truthfulness, moral clarity, and mindful responsibility.",
    },
  },
  forgiveness: {
    label: { my: "ခွင့်လွှတ်မှု", en: "Forgiveness & Mercy" },
    description: {
      my: "အမုန်းတရားကို စွန့်လွှတ်၍ သည်းခံခွင့်လွှတ်ခြင်းဖြင့် စိတ်နှလုံးကို လွတ်မြောက်စေခြင်း",
      en: "Releasing resentment and choosing mercy as a path toward healing and unity.",
    },
  },
};

export const FAITH_NAMES: Record<FaithId, { my: string; en: string }> = {
  buddhism: { my: "ဗုဒ္ဓဘာသာ", en: "Buddhism" },
  christianity: { my: "ခရစ်ယာန်ဘာသာ", en: "Christianity" },
  islam: { my: "အစ္စလာမ်ဘာသာ", en: "Islam" },
  hinduism: { my: "ဟိန္ဒူဘာသာ", en: "Hinduism" },
};

export const TEACHINGS: TeachingEntry[] = [
  // COMPASSION
  {
    id: "comp-buddhism",
    topic: "compassion",
    faith: "buddhism",
    quote: {
      my: "မိခင်သည် မိမိ၏ တစ်ဦးတည်းသော သားငယ်ကို အသက်နှင့်လဲ၍ စောင့်ရှောက်သကဲ့သို့၊ သတ္တဝါအားလုံးတို့အပေါ်၌ အတိုင်းအဆမရှိသော မေတ္တာစိတ်ကို ပွားများရာ၏။",
      en: "Just as a mother would protect her only child at the risk of her own life, even so, cultivate a boundless heart toward all beings.",
    },
    source: {
      my: "ကရဏီယမေတ္တသုတ် (သုတ္တနိပါတ် ၁.၈)",
      en: "Karaniya Metta Sutta (Sutta Nipata 1.8)",
    },
    reflection: {
      my: "မေတ္တာသည် အတိုင်းအတာမရှိ ကျယ်ပြန့်ပြီး လူမျိုး၊ ဘာသာ မခွဲခြားဘဲ အားလုံးကို လွှမ်းခြုံသည်။",
      en: "Loving-kindness knows no borders; it embraces every being without distinction.",
    },
  },
  {
    id: "comp-christianity",
    topic: "compassion",
    faith: "christianity",
    quote: {
      my: "ချစ်ခြင်းမေတ္တာသည် စိတ်ရှည်တတ်၏။ ကျေးဇူးပြုတတ်၏။ မနာလိုခြင်းမရှိ။ မဝါကြွားတတ်။ မာန်မာနမရှိ။",
      en: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
    },
    source: {
      my: "ကောရိန္သုဩဝါဒစာ ပထမစောင် ၁၃:၄",
      en: "1 Corinthians 13:4",
    },
    reflection: {
      my: "စစ်မှန်သော မေတ္တာသည် နှိမ့်ချခြင်း၊ သည်းခံခြင်းနှင့် အခြားသူအပေါ် ကြင်နာခြင်းတို့ဖြင့် ဖော်ပြသည်။",
      en: "True love expresses itself through humility, patience, and everyday kindness.",
    },
  },
  {
    id: "comp-islam",
    topic: "compassion",
    faith: "islam",
    quote: {
      my: "ကရုဏာတရားရှိသူများအပေါ် အလွန်သနားကြင်နာတော်မူသော အရှင်မြတ်က ကရုဏာထားတော်မူ၏။ မြေပြင်ပေါ်ရှိ သတ္တဝါများအပေါ် သနားကြင်နာပါ၊ ကောင်းကင်ဘုံရှင်က သင့်အပေါ် သနားကြင်နာတော်မူမည်။",
      en: "The merciful are shown mercy by the Most Merciful. Be merciful to those on earth, and the One in heaven will be merciful to you.",
    },
    source: {
      my: "ဟဒီးစ်ကျမ်း (Sunan Abi Dawud 4941 / Tirmidhi 1924)",
      en: "Hadith (Sunan Abi Dawud 4941 / Jami' at-Tirmidhi 1924)",
    },
    reflection: {
      my: "ကမ္ဘာမြေပေါ်ရှိ လူသားနှင့် သတ္တဝါအားလုံးအပေါ် ကြင်နာစာနာခြင်းသည် ယုံကြည်မှု၏ အနှစ်သာရဖြစ်သည်။",
      en: "Showing compassion to everyone on earth lies at the very heart of spiritual devotion.",
    },
  },
  {
    id: "comp-hinduism",
    topic: "compassion",
    faith: "hinduism",
    quote: {
      my: "မည်သူ့ကိုမျှ မမုန်းတီးဘဲ သတ္တဝါအားလုံးအပေါ် မိတ်ဆွေစိတ်၊ ကရုဏာစိတ်ထားရှိသူ၊ ပိုင်ဆိုင်လိုမှုနှင့် မာနကင်းစင်သူသည် ချစ်ခင်မြတ်နိုးအပ်သူ ဖြစ်ပေ၏။",
      en: "One who bears malice toward none, who is friendly and compassionate to all beings, free from possessiveness and ego, is dear to the Divine.",
    },
    source: {
      my: "ဘဂဝါဒ်ဂီတာ ၁၂:၁၃",
      en: "Bhagavad Gita 12:13",
    },
    reflection: {
      my: "မိတ်ဆွေစိတ်နှင့် ကရုဏာစိတ်သည် လူသားချင်း ဆက်ဆံရေးတိုင်းကို ငြိမ်းချမ်းစေသည်။",
      en: "Friendliness and compassion dissolve hostility and harmonize human relationships.",
    },
  },

  // PEACE
  {
    id: "peace-buddhism",
    topic: "peace",
    faith: "buddhism",
    quote: {
      my: "ရန်ကို ရန်ချင်း တုံ့ပြန်ခြင်းဖြင့် မည်သည့်အခါမျှ မငြိမ်းအေးနိုင်။ ရန်မတုံ့ပြန်ဘဲ မေတ္တာထားခြင်းဖြင့်သာ ငြိမ်းအေးနိုင်၏။ ဤသည်မှာ ထာဝရဓမ္မတရား ဖြစ်ပေသည်။",
      en: "Hatred never ceases by hatred in this world; through non-hatred alone does hatred cease. This is an eternal law.",
    },
    source: {
      my: "ဓမ္မပဒ ဂါထာ ၅",
      en: "Dhammapada, Verse 5",
    },
    reflection: {
      my: "ပဋိပက္ခများကို အဆုံးသတ်ရန် တစ်ခုတည်းသော နည်းလမ်းမှာ အမုန်းကို မေတ္တာဖြင့် အစားထိုးခြင်းဖြစ်သည်။",
      en: "Lasting peace begins when we refuse to answer hostility with more hostility.",
    },
  },
  {
    id: "peace-christianity",
    topic: "peace",
    faith: "christianity",
    quote: {
      my: "ငြိမ်းချမ်းရေးကို ဖန်တီးတတ်သော သူတို့သည် မင်္ဂလာရှိကြ၏။ အကြောင်းမူကား ထိုသူတို့သည် ဘုရားသခင်၏ သားသမီးများဟု ခေါ်ဝေါ်ခြင်းကို ခံရကြလတ္တံ့။",
      en: "Blessed are the peacemakers, for they will be called children of God.",
    },
    source: {
      my: "ရှင်မဿဲခရစ်ဝင် ၅:၉",
      en: "Matthew 5:9",
    },
    reflection: {
      my: "ငြိမ်းချမ်းရေးသည် စောင့်ဆိုင်းနေရမည့် အရာမဟုတ်ဘဲ နေ့စဉ် တက်ကြွစွာ တည်ဆောက်ရမည့် တန်ဖိုးဖြစ်သည်။",
      en: "Peace is not passive; it is something we actively build in our words and deeds.",
    },
  },
  {
    id: "peace-islam",
    topic: "peace",
    faith: "islam",
    quote: {
      my: "အို လူသားအပေါင်းတို့... သင်တို့ အချင်းချင်း သိကျွမ်းနားလည်ကြစေရန် ငါအရှင်သည် သင်တို့အား လူမျိုးစုများနှင့် အနွယ်တော်များအဖြစ် ဖန်ဆင်းတော်မူခဲ့၏။",
      en: "O humanity, We created you from a single pair and made you into nations and tribes so that you may come to know one another.",
    },
    source: {
      my: "ကျမ်းတော်မြတ်ကုရ်အာန် ၄၉:၁၃",
      en: "The Holy Quran 49:13",
    },
    reflection: {
      my: "မတူကွဲပြားမှုများသည် ရန်ဖြစ်ရန် မဟုတ်ဘဲ အချင်းချင်း သိကျွမ်းနားလည်မှု တည်ဆောက်ရန် ဖြစ်သည်။",
      en: "Human diversity is an invitation to mutual understanding, never division.",
    },
  },
  {
    id: "peace-hinduism",
    topic: "peace",
    faith: "hinduism",
    quote: {
      my: "ကောင်းကင်ဘုံ ငြိမ်းချမ်းပါစေ၊ အာကာသ ငြိမ်းချမ်းပါစေ၊ မြေကမ္ဘာ ငြိမ်းချမ်းပါစေ၊ သတ္တဝါအားလုံး ငြိမ်းချမ်းကြပါစေ။",
      en: "May there be peace in the heavens, peace in the atmosphere, peace on earth, and peace among all beings.",
    },
    source: {
      my: "ယဇုဝေဒ (Yajurveda 36:17 - Shanti Mantra)",
      en: "Yajurveda 36:17 (Shanti Mantra)",
    },
    reflection: {
      my: "ငြိမ်းချမ်းရေးဆုတောင်းသည် လူသားသာမက သဘာဝပတ်ဝန်းကျင် တစ်ခုလုံးအတွက် ဖြစ်သည်။",
      en: "The aspiration for peace encompasses humanity, nature, and the entire cosmos.",
    },
  },

  // INTEGRITY & MINDFULNESS
  {
    id: "int-buddhism",
    topic: "integrity",
    faith: "buddhism",
    quote: {
      my: "မကောင်းမှုဟူသမျှကို ရှောင်ကြဉ်ခြင်း၊ ကောင်းမှုကုသိုလ်ကို ပြည့်စုံစွာ ပြုလုပ်ခြင်းနှင့် မိမိစိတ်ကို စင်ကြယ်အောင် ထားခြင်းသည် ဘုရားရှင်တို့၏ အဆုံးအမ ဖြစ်ပေသည်။",
      en: "To avoid all evil, to cultivate good, and to purify one's own mind—this is the teaching of the Buddhas.",
    },
    source: {
      my: "ဓမ္မပဒ ဂါထာ ၁၈၃",
      en: "Dhammapada, Verse 183",
    },
    reflection: {
      my: "စိတ်၏ စင်ကြယ်မှုနှင့် မှန်ကန်သော အကျင့်သီလသည် ကိုယ်ကျင့်တရား၏ အခြေခံအုတ်မြစ် ဖြစ်သည်။",
      en: "Ethical conduct begins with purifying our own intentions and actions.",
    },
  },
  {
    id: "int-christianity",
    topic: "integrity",
    faith: "christianity",
    quote: {
      my: "သင်တို့သည် အခြားသူများထံမှ ပြုစေလိုသည့်အတိုင်း ထိုသူတို့အပေါ်၌လည်း ထိုနည်းတူ ပြုကြလော့။",
      en: "Do to others as you would have them do to you.",
    },
    source: {
      my: "ရှင်လုကာခရစ်ဝင် ၆:၃၁",
      en: "Luke 6:31",
    },
    reflection: {
      my: "မိမိကိုယ်ကို လေးစားသကဲ့သို့ အခြားသူများကို တန်းတူ လေးစားဆက်ဆံခြင်းသည် ရိုးရှင်းသော်လည်း အမြင့်မြတ်ဆုံး စည်းမျဉ်းဖြစ်သည်။",
      en: "The Golden Rule reminds us that fairness and empathy start with how we treat others.",
    },
  },
  {
    id: "int-islam",
    topic: "integrity",
    faith: "islam",
    quote: {
      my: "မိမိကိုယ်တိုင်အတွက် နှစ်သက်မြတ်နိုးသော အရာကို မိမိ၏ ညီအစ်ကိုမောင်နှမ (လူသားချင်း) အတွက်လည်း မနှစ်သက်မချင်း သင်တို့အနက် မည်သူမျှ စစ်မှန်သော ယုံကြည်သူ မဖြစ်နိုင်။",
      en: "None of you truly believes until he loves for his brother what he loves for himself.",
    },
    source: {
      my: "ဟဒီးစ်ကျမ်း (Sahih al-Bukhari 13 / Sahih Muslim 45)",
      en: "Hadith (Sahih al-Bukhari 13 / Sahih Muslim 45)",
    },
    reflection: {
      my: "အခြားသူ၏ ကောင်းကျိုးကို မိမိကောင်းကျိုးကဲ့သို့ လိုလားခြင်းသည် စစ်မှန်သော သမာဓိတရား ဖြစ်သည်။",
      en: "Wishing for others the same dignity and well-being we wish for ourselves is true integrity.",
    },
  },
  {
    id: "int-hinduism",
    topic: "integrity",
    faith: "hinduism",
    quote: {
      my: "မိမိကိုယ်တိုင် မနှစ်သက်သော အပြုအမူကို အခြားသူတစ်ပါးအပေါ် မည်သည့်အခါမျှ မပြုလုပ်ရာ။ ဤသည်မှာ ဓမ္မ (ကိုယ်ကျင့်တရား) ၏ အနှစ်ချုပ် ဖြစ်ပေသည်။",
      en: "This is the sum of duty: do naught unto others which would cause you pain if done to you.",
    },
    source: {
      my: "မဟာဘာရတ (Mahabharata 5:1517)",
      en: "Mahabharata 5:1517",
    },
    reflection: {
      my: "ကိုယ်ချင်းစာတရားသည် ဘာသာတိုင်းတွင် တူညီစွာ တွေ့ရှိရသော အခြေခံ ကိုယ်ကျင့်တရား ဖြစ်သည်။",
      en: "Empathy in action is the universal thread uniting moral teachings across traditions.",
    },
  },

  // FORGIVENESS
  {
    id: "forg-buddhism",
    topic: "forgiveness",
    faith: "buddhism",
    quote: {
      my: "ခန္တီ (သည်းခံခွင့်လွှတ်ခြင်း) သည် အမြတ်ဆုံးသော အကျင့်တရား ဖြစ်ပေသည်။",
      en: "Patience and forbearance are the highest spiritual practice.",
    },
    source: {
      my: "ဓမ္မပဒ ဂါထာ ၁၈၄",
      en: "Dhammapada, Verse 184",
    },
    reflection: {
      my: "ဒေါသကို ထိန်းချုပ်၍ သည်းခံခွင့်လွှတ်နိုင်ခြင်းသည် အကြီးမားဆုံး စိတ်ပိုင်းဆိုင်ရာ ခွန်အားဖြစ်သည်။",
      en: "Forbearance is not weakness; it is the highest form of inner strength.",
    },
  },
  {
    id: "forg-christianity",
    topic: "forgiveness",
    faith: "christianity",
    quote: {
      my: "တစ်ဦးကိုတစ်ဦး သည်းခံကြလော့။ အချင်းချင်း အပြစ်တင်စရာ အကြောင်းရှိလျှင်လည်း ခွင့်လွှတ်ကြလော့။",
      en: "Bear with each other and forgive one another if any of you has a grievance against someone.",
    },
    source: {
      my: "ကောလောသဲဩဝါဒစာ ၃:၁၃",
      en: "Colossians 3:13",
    },
    reflection: {
      my: "ခွင့်လွှတ်ခြင်းသည် ဆက်ဆံရေးများကို ပြန်လည်ကုစားပေးပြီး အနာဂတ်အတွက် တံခါးဖွင့်ပေးသည်။",
      en: "Forgiveness heals fractured bonds and makes reconciliation possible.",
    },
  },
  {
    id: "forg-islam",
    topic: "forgiveness",
    faith: "islam",
    quote: {
      my: "မည်သူမဆို ခွင့်လွှတ်၍ ပြန်လည်သင့်မြတ်အောင် ပြုလုပ်ပါက ထိုသူ၏ အကျိုးကျေးဇူးသည် အလ္လာဟ်အရှင်မြတ်ထံ၌ ရှိပေသည်။",
      en: "Whoever pardons and makes reconciliation—his reward is with God.",
    },
    source: {
      my: "ကျမ်းတော်မြတ်ကုရ်အာန် ၄၂:၄၀",
      en: "The Holy Quran 42:40",
    },
    reflection: {
      my: "လက်တုံ့ပြန်မည့်အစား ခွင့်လွှတ်ခြင်းနှင့် ပြန်လည်သင့်မြတ်ခြင်းကို ရွေးချယ်ခြင်းသည် မွန်မြတ်သော လမ်းစဉ်ဖြစ်သည်။",
      en: "Choosing pardon and reconciliation over retaliation elevates the human spirit.",
    },
  },
  {
    id: "forg-hinduism",
    topic: "forgiveness",
    faith: "hinduism",
    quote: {
      my: "ခွင့်လွှတ်ခြင်းသည် စိတ်ဓာတ်ခွန်အားရှိသူတို့၏ အဆင်တန်ဆာ ဖြစ်သည်။ ခွင့်လွှတ်ခြင်းသည် စကြဝဠာကြီးကို ထိန်းသိမ်းထားသကဲ့သို့ ငြိမ်းချမ်းမှုကို ပေးစွမ်းသည်။",
      en: "Forgiveness is the ornament of the strong; forgiveness holds the world together in peace.",
    },
    source: {
      my: "မဟာဘာရတ (Mahabharata, Udyoga Parva 33)",
      en: "Mahabharata, Udyoga Parva 33",
    },
    reflection: {
      my: "ခွင့်လွှတ်နိုင်စွမ်းသည် ကြောက်ရွံ့မှုမဟုတ်ဘဲ ကြီးမြတ်သော နှလုံးသား၏ သက်သေဖြစ်သည်။",
      en: "Forgiveness is the hallmark of a courageous and steady heart.",
    },
  },

  // ADDITIONAL ENTRIES FOR DEEPER COVERAGE (2 per faith per topic)
  {
    id: "comp-buddhism-2",
    topic: "compassion",
    faith: "buddhism",
    quote: {
      my: "သတ္တဝါအားလုံးတို့သည် ဘေးရန်ကင်းကြပါစေ၊ စိတ်ဆင်းရဲခြင်း ကင်းကြပါစေ၊ ကိုယ်ဆင်းရဲခြင်း ကင်းကြပါစေ၊ ချမ်းသာစွာ နေနိုင်ကြပါစေ။",
      en: "May all beings be free from danger, free from mental suffering, free from physical pain, and live in happiness.",
    },
    source: {
      my: "မေတ္တာဘာဝနာ (ဝိသုဒ္ဓိမဂ် ၉)",
      en: "Metta Bhavana (Visuddhimagga IX)",
    },
    reflection: {
      my: "နေ့စဉ် မေတ္တာပို့သခြင်းသည် မိမိနှင့် ပတ်ဝန်းကျင်ကြားရှိ တင်းမာမှုများကို ပျော့ပျောင်းစေသည်။",
      en: "Daily loving-kindness meditation softens barriers between ourselves and others.",
    },
  },
  {
    id: "comp-christianity-2",
    topic: "compassion",
    faith: "christianity",
    quote: {
      my: "အချင်းချင်း တစ်ယောက်ကိုတစ်ယောက် ချစ်ကြလော့။ ငါသည် သင်တို့ကို ချစ်သကဲ့သို့ သင်တို့သည်လည်း အချင်းချင်း ချစ်ကြလော့။",
      en: "A new command I give you: Love one another. As I have loved you, so you must love one another.",
    },
    source: {
      my: "ရှင်ယောဟန်ခရစ်ဝင် ၁၃:၃၄",
      en: "John 13:34",
    },
    reflection: {
      my: "စာနာမှုနှင့် မေတ္တာသည် ယုံကြည်သူတို့၏ အထင်ရှားဆုံး လက္ခဏာဖြစ်သည်။",
      en: "Active love for one another is the defining mark of a compassionate life.",
    },
  },
  {
    id: "comp-islam-2",
    topic: "compassion",
    faith: "islam",
    quote: {
      my: "အလ္လာဟ်အရှင်မြတ်သည် တရားမျှတမှုကိုလည်းကောင်း၊ ကောင်းမြတ်သော ကြင်နာမှု (Ihsan) ကိုလည်းကောင်း၊ ဆွေမျိုးသားချင်းများအား ပေးကမ်းကူညီမှုကိုလည်းကောင်း အမိန့်ပေးတော်မူ၏။",
      en: "Indeed, God commands justice, excellence in kindness (Ihsan), and giving to relatives and those in need.",
    },
    source: {
      my: "ကျမ်းတော်မြတ်ကုရ်အာန် ၁၆:၉၀",
      en: "The Holy Quran 16:90",
    },
    reflection: {
      my: "တရားမျှတမှုနှင့် ကြင်နာမှု (Ihsan) သည် အမြဲတမ်း အတူယှဉ်တွဲနေရမည့် တန်ဖိုးများဖြစ်သည်။",
      en: "Justice paired with generous kindness (Ihsan) sustains a caring society.",
    },
  },
  {
    id: "comp-hinduism-2",
    topic: "compassion",
    faith: "hinduism",
    quote: {
      my: "သတ္တဝါအားလုံးတို့၌ မိမိကိုယ်ကို မြင်၍၊ မိမိကိုယ်၌လည်း သတ္တဝါအားလုံးကို မြင်နိုင်သူသည် မည်သူ့ကိုမျှ မမုန်းတီးတော့ပေ။",
      en: "One who sees all beings in the Self, and the Self in all beings, feels no hatred toward anyone.",
    },
    source: {
      my: "ဣသဥပနိသျှဒ် ဂါထာ ၆",
      en: "Isha Upanishad, Verse 6",
    },
    reflection: {
      my: "လူသားအားလုံး တစ်သားတည်း ဆက်နွှယ်နေကြောင်း သိမြင်ခြင်းက မေတ္တာကို မွေးဖွားပေးသည်။",
      en: "Recognizing our shared unity dissolves fear and awakens deep empathy.",
    },
  },
  {
    id: "peace-buddhism-2",
    topic: "peace",
    faith: "buddhism",
    quote: {
      my: "အမျက်ဒေါသကို မေတ္တာဖြင့် အောင်နိုင်ရာ၏။ မကောင်းမှုကို ကောင်းမှုဖြင့် အောင်နိုင်ရာ၏။",
      en: "Overcome anger by non-anger; overcome evil by good.",
    },
    source: {
      my: "ဓမ္မပဒ ဂါထာ ၂၂၃",
      en: "Dhammapada, Verse 223",
    },
    reflection: {
      my: "စိတ်၏ တည်ငြိမ်မှုဖြင့် ဒေါသကို တုံ့ပြန်ခြင်းသည် ငြိမ်းချမ်းရေးကို ထိန်းသိမ်းပေးသည်။",
      en: "Meeting anger with calm goodwill breaks cycles of conflict.",
    },
  },
  {
    id: "peace-christianity-2",
    topic: "peace",
    faith: "christianity",
    quote: {
      my: "သင်တို့သည် တတ်နိုင်သမျှ လူအပေါင်းတို့နှင့် ငြိမ်းချမ်းစွာ နေထိုင်ကြလော့။",
      en: "If it is possible, as far as it depends on you, live at peace with everyone.",
    },
    source: {
      my: "ရောမဩဝါဒစာ ၁၂:၁၈",
      en: "Romans 12:18",
    },
    reflection: {
      my: "ငြိမ်းချမ်းစွာ အတူနေထိုင်ရေးအတွက် မိမိဘက်မှ တာဝန်ယူကြိုးပမ်းရန် တိုက်တွန်းထားသည်။",
      en: "Each person has a share of responsibility in keeping peace within the community.",
    },
  },
  {
    id: "peace-islam-2",
    topic: "peace",
    faith: "islam",
    quote: {
      my: "ကရုဏာရှင်၏ ကျွန်တော်မျိုးများသည် မြေပြင်ပေါ်၌ နှိမ့်ချစွာ လျှောက်လှမ်းကြ၍၊ မသိနားမလည်သူများက ရိုင်းစိုင်းစွာ ပြောဆိုလာလျှင်ပင် 'ငြိမ်းချမ်းပါစေ (Salam)' ဟုသာ တုံ့ပြန်ကြ၏။",
      en: "The servants of the Most Merciful are those who walk upon the earth in humility, and when the harsh address them, they reply with words of peace (Salam).",
    },
    source: {
      my: "ကျမ်းတော်မြတ်ကုရ်အာန် ၂၅:၆၃",
      en: "The Holy Quran 25:63",
    },
    reflection: {
      my: "နှိမ့်ချခြင်းနှင့် ငြိမ်းချမ်းသော စကားလုံးများသည် ရန်လိုမှုကို အေးငြိမ်းစေသည်။",
      en: "Humility and peaceful speech calm tension even in difficult moments.",
    },
  },
  {
    id: "peace-hinduism-2",
    topic: "peace",
    faith: "hinduism",
    quote: {
      my: "အတူတကွ လျှောက်လှမ်းကြပါစို့၊ အတူတကွ စကားပြောဆိုကြပါစို့၊ ကျွန်ုပ်တို့၏ စိတ်နှလုံးများသည် ညီညွတ်မှု၌ တည်ရှိကြပါစေ။",
      en: "Walk together, speak together, let your minds be united in harmony.",
    },
    source: {
      my: "ရိဂ်ဝေဒ ၁၀.၁၉၁.၂",
      en: "Rigveda 10.191.2",
    },
    reflection: {
      my: "အပြန်အလှန် နားထောင်ခြင်းနှင့် စည်းလုံးညီညွတ်မှုသည် ငြိမ်းချမ်းသော အသိုင်းအဝိုင်း၏ အခြေခံဖြစ်သည်။",
      en: "Harmony grows when communities walk and dialogue together in mutual respect.",
    },
  },
  {
    id: "int-buddhism-2",
    topic: "integrity",
    faith: "buddhism",
    quote: {
      my: "မိမိကိုယ်ကိုသာ မိမိ၏ ကိုးကွယ်ရာ ဖြစ်၏။ မိမိကိုယ်ကို ကောင်းစွာ ဆုံးမနိုင်သူသည် ရခဲသော ကိုးကွယ်ရာကို ရရှိပေ၏။",
      en: "One is indeed one's own refuge; by taming oneself well, one attains a refuge hard to find.",
    },
    source: {
      my: "ဓမ္မပဒ ဂါထာ ၁၆၀",
      en: "Dhammapada, Verse 160",
    },
    reflection: {
      my: "မိမိ၏ စိတ်နှင့် အပြုအမူကို တာဝန်ယူထိန်းကျောင်းခြင်းသည် သမာဓိတရား၏ အနှစ်သာရဖြစ်သည်။",
      en: "Personal accountability and self-discipline form the bedrock of moral integrity.",
    },
  },
  {
    id: "int-christianity-2",
    topic: "integrity",
    faith: "christianity",
    quote: {
      my: "တရားမျှတစွာ ကျင့်ခြင်း၊ ကရုဏာကို နှစ်သက်ခြင်းနှင့် သင်၏ ဘုရားသခင်ရှေ့၌ နှိမ့်ချစွာ လျှောက်လှမ်းခြင်းမှတစ်ပါး အဘယ်အရာကို တောင်းဆိုတော်မူသနည်း။",
      en: "What does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.",
    },
    source: {
      my: "မိက္ခာအနာဂတ္တိကျမ်း ၆:၈",
      en: "Micah 6:8",
    },
    reflection: {
      my: "တရားမျှတမှု၊ ကရုဏာနှင့် နှိမ့်ချမှုတို့သည် ဖြောင့်မတ်သော ဘဝနေထိုင်မှုကို ဖော်ညွှန်းသည်။",
      en: "Justice, mercy, and humility together define a life of integrity.",
    },
  },
  {
    id: "int-islam-2",
    topic: "integrity",
    faith: "islam",
    quote: {
      my: "အို ယုံကြည်သူအပေါင်းတို့... မိမိကိုယ်တိုင် သို့မဟုတ် မိဘဆွေမျိုးများနှင့် ဆန့်ကျင်နေလျှင်ပင် တရားမျှတမှုဘက်မှ ခိုင်မာစွာ ရပ်တည်သက်သေခံကြလော့။",
      en: "O you who believe, stand firm for justice as witnesses to God, even if it be against yourselves or your own parents and relatives.",
    },
    source: {
      my: "ကျမ်းတော်မြတ်ကုရ်အာန် ၄:၁၃၅",
      en: "The Holy Quran 4:135",
    },
    reflection: {
      my: "ဘက်လိုက်မှုမရှိဘဲ အမှန်တရားနှင့် တရားမျှတမှုဘက်မှ ရပ်တည်ခြင်းသည် စစ်မှန်သော သမာဓိဖြစ်သည်။",
      en: "True integrity means upholding fairness without favoritism.",
    },
  },
  {
    id: "int-hinduism-2",
    topic: "integrity",
    faith: "hinduism",
    quote: {
      my: "အမှန်တရားသည်သာ အောင်နိုင်၏၊ မုသားသည် မအောင်နိုင်ပေ။",
      en: "Truth alone triumphs, not falsehood.",
    },
    source: {
      my: "မုဏ္ဍကဥပနိသျှဒ် ၃.၁.၆ (Satyameva Jayate)",
      en: "Mundaka Upanishad 3.1.6 (Satyameva Jayate)",
    },
    reflection: {
      my: "ရိုးသားဖြောင့်မတ်မှုနှင့် သစ္စာတရားသည် ရေရှည်တည်တံ့သော ယုံကြည်မှုကို တည်ဆောက်ပေးသည်။",
      en: "Honesty and truthfulness build enduring trust across communities.",
    },
  },
  {
    id: "forg-buddhism-2",
    topic: "forgiveness",
    faith: "buddhism",
    quote: {
      my: "'သူသည် ငါ့ကို ဆဲရေးခဲ့၏၊ ရိုက်နှက်ခဲ့၏' ဟု အငြိုးအတေး မထားသူတို့၌ ရန်ငြိုးသည် ငြိမ်းအေးသွား၏။",
      en: "Those who do not harbor resentment—thinking 'he abused me, he struck me'—in them hatred is pacified.",
    },
    source: {
      my: "ဓမ္မပဒ ဂါထာ ၄",
      en: "Dhammapada, Verse 4",
    },
    reflection: {
      my: "အတိတ်က နာကျင်မှုများကို စွန့်လွှတ်နိုင်ခြင်းသည် မိမိစိတ်ကို လွတ်မြောက်စေသည်။",
      en: "Letting go of past grievances frees the mind from carrying ongoing pain.",
    },
  },
  {
    id: "forg-christianity-2",
    topic: "forgiveness",
    faith: "christianity",
    quote: {
      my: "သင်တို့သည် သူတစ်ပါး၏ အပြစ်ကို လွှတ်လျှင် ကောင်းကင်ဘုံ၌ ရှိတော်မူသော သင်တို့အဘသည်လည်း သင်တို့၏ အပြစ်ကို လွှတ်တော်မူလိမ့်မည်။",
      en: "For if you forgive other people when they sin against you, your heavenly Father will also forgive you.",
    },
    source: {
      my: "ရှင်မဿဲခရစ်ဝင် ၆:၁၄",
      en: "Matthew 6:14",
    },
    reflection: {
      my: "ခွင့်လွှတ်ခြင်းသည် မိမိနှင့် အခြားသူနှစ်ဦးလုံးကို ဝန်ထုပ်ဝန်ပိုးမှ လွတ်မြောက်စေသည်။",
      en: "Forgiveness is a gift that liberates both the giver and the receiver.",
    },
  },
  {
    id: "forg-islam-2",
    topic: "forgiveness",
    faith: "islam",
    quote: {
      my: "အမျက်ဒေါသကို ထိန်းချုပ်နိုင်သူများနှင့် လူသားများအပေါ် ခွင့်လွှတ်တတ်သူများကို အလ္လာဟ်အရှင်မြတ်သည် ချစ်မြတ်နိုးတော်မူ၏။",
      en: "God loves those who restrain their anger and who pardon people.",
    },
    source: {
      my: "ကျမ်းတော်မြတ်ကုရ်အာန် ၃:၁၃၄",
      en: "The Holy Quran 3:134",
    },
    reflection: {
      my: "ဒေါသကို ထိန်းသိမ်း၍ ခွင့်လွှတ်နိုင်ခြင်းသည် မွန်မြတ်သော ကိုယ်ကျင့်သီလ ဖြစ်သည်။",
      en: "Self-restraint and pardon reflect deep spiritual maturity.",
    },
  },
  {
    id: "forg-hinduism-2",
    topic: "forgiveness",
    faith: "hinduism",
    quote: {
      my: "မကောင်းမှု ပြုသူအပေါ်၌ပင် ကောင်းမှုဖြင့် တုံ့ပြန်ခြင်းသည် စိတ်ဓာတ်မြင့်မြတ်သူတို့၏ အကျင့်ဖြစ်သည်။",
      en: "Returning good for harm done is the highest virtue of a noble heart.",
    },
    source: {
      my: "တိရုက္ကုရယ် ၃၁၄ (Tirukkural 314)",
      en: "Tirukkural, Verse 314",
    },
    reflection: {
      my: "သည်းခံခွင့်လွှတ်ခြင်းနှင့် ကောင်းမြတ်စွာ တုံ့ပြန်ခြင်းသည် လူသားဆန်မှုကို အမြင့်ဆုံးသို့ မြှင့်တင်ပေးသည်။",
      en: "Responding to hurt with goodness reveals the finest expression of humanity.",
    },
  },
];
