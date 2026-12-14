import { FaithId } from "./teachings";

export interface FaithPractice {
  title: { my: string; en: string };
  description: { my: string; en: string };
}

export interface FaithScripture {
  title: { my: string; en: string };
  summary: { my: string; en: string };
  verse: { my: string; en: string };
  reference: { my: string; en: string };
}

export interface FaithProfile {
  id: FaithId;
  name: { my: string; en: string };
  subtitle: { my: string; en: string };
  overview: { my: string; en: string };
  coreValues: { my: string[]; en: string[] };
  respectfulNote: { my: string; en: string };
  practices: FaithPractice[];
  scriptures: FaithScripture[];
}

export const FAITH_PROFILES: FaithProfile[] = [
  {
    id: "buddhism",
    name: { my: "ဗုဒ္ဓဘာသာ", en: "Buddhism" },
    subtitle: {
      my: "သတိပဋ္ဌာန်၊ မေတ္တာနှင့် ဉာဏ်ပညာလမ်းစဉ်",
      en: "Path of Mindfulness, Compassion, and Wisdom",
    },
    overview: {
      my: "ဗုဒ္ဓဘာသာသည် ဆင်းရဲဒုက္ခ၏ အကြောင်းရင်းကို နားလည်ပြီး ကိုယ်ကျင့်သီလ (သီလ)၊ စိတ်တည်ငြိမ်မှု (သမာဓိ) နှင့် ဉာဏ်ပညာ (ပညာ) တို့မှတစ်ဆင့် စိတ်နှလုံး ငြိမ်းချမ်းမှုကို ရှာဖွေသော အဆုံးအမဖြစ်သည်။",
      en: "Buddhism emphasizes understanding the nature of suffering and cultivating inner peace through ethical conduct (Sila), mental cultivation (Samadhi), and wisdom (Panna).",
    },
    coreValues: {
      my: ["မေတ္တာ (Metta)", "ကရုဏာ (Karuna)", "သတိပဋ္ဌာန် (Mindfulness)", "အဟိံသ (Non-harm)"],
      en: ["Loving-kindness (Metta)", "Compassion (Karuna)", "Mindfulness", "Non-harm (Ahimsa)"],
    },
    respectfulNote: {
      my: "ထေရဝါဒ၊ မဟာယာနနှင့် ဝဇီရယာန စသည့် ဂိုဏ်းကွဲများအကြား ဓလေ့ထုံးတမ်း ကွဲပြားမှုများ ရှိသော်လည်း အားလုံးသည် သတ္တဝါအားလုံး၏ ငြိမ်းချမ်းမှုကို ဦးတည်သည်။",
      en: "Across Theravada, Mahayana, and Vajrayana traditions, practices vary while sharing a common commitment to awakening and compassion for all beings.",
    },
    practices: [
      {
        title: { my: "တရားထိုင်ခြင်း (Meditation)", en: "Meditation (Vipassana & Samatha)" },
        description: {
          my: "ဝင်လေထွက်လေနှင့် စိတ်အစဉ်ကို သတိကပ်၍ ရှုမှတ်ခြင်းဖြင့် စိတ်တည်ငြိမ်မှုနှင့် သတိတရားကို လေ့ကျင့်ခြင်း။",
          en: "Sitting in quiet awareness of breath and mind to cultivate clarity, calm, and insight.",
        },
      },
      {
        title: { my: "ပုတီးစိပ်ခြင်းနှင့် မေတ္တာပို့ခြင်း", en: "Prayer Beads (Mala) & Metta Practice" },
        description: {
          my: "ဂုဏ်တော်များကို ပုတီးစိပ်ပွားများခြင်းနှင့် သတ္တဝါအားလုံး ဘေးကင်းငြိမ်းချမ်းစေရန် နေ့စဉ် မေတ္တာပို့သခြင်း။",
          en: "Using meditation beads to anchor recitation and sending wishes of safety and peace to all beings.",
        },
      },
      {
        title: { my: "ဒါနနှင့် သီလစောင့်ထိန်းခြင်း", en: "Generosity (Dana) & Ethical Precepts" },
        description: {
          my: "လှူဒါန်းပေးကမ်းခြင်းနှင့် အခြားသူများကို မထိခိုက်စေသည့် ငါးပါးသီလကို လက်တွေ့စောင့်ထိန်းခြင်း။",
          en: "Practicing selfless giving and upholding ethical precepts that protect life, truth, and harmony.",
        },
      },
      {
        title: { my: "ဘုရားရှိခိုးခြင်းနှင့် ပရိတ်ရွတ်ဖတ်ခြင်း", en: "Daily Homage & Paritta Chanting" },
        description: {
          my: "မနက်နှင့် ညပိုင်းတွင် ပန်း၊ ရေချမ်း၊ ဆီမီးကပ်လှူ၍ ဘုရားဂုဏ်တော်များနှင့် ပရိတ်တော်များကို ငြိမ်းချမ်းစွာ ရွတ်ဖတ်ပူဇော်ခြင်း။",
          en: "Offering flowers, water, and light at a home shrine while chanting protective verses (Paritta) for calm and goodwill.",
        },
      },
      {
        title: { my: "ဆွမ်းလောင်းလှူခြင်းနှင့် ဥပုသ်သီလစောင့်ခြင်း", en: "Alms Offering & Uposatha Observance" },
        description: {
          my: "နံနက်ခင်း ဆွမ်းလောင်းလှူခြင်းနှင့် လပြည့်လကွယ် ဥပုသ်နေ့များတွင် ရှစ်ပါးသီလစောင့်ထိန်း၍ တရားနာယူခြင်း။",
          en: "Offering morning alms (Dana) and observing extra precepts, reflection, and Dhamma listening on full/new moon Uposatha days.",
        },
      },
      {
        title: { my: "အမျှပေးဝေခြင်း (Sharing Merit)", en: "Sharing Merit (Dedication of Goodwill)" },
        description: {
          my: "ကောင်းမှုကုသိုလ် ပြုလုပ်ပြီးတိုင်း မိမိ၏ ဝမ်းမြောက်မှုနှင့် ကုသိုလ်အဖို့ကို သတ္တဝါအားလုံးထံ မျှဝေပေးခြင်း။",
          en: "Closing every good deed by dedicating its merit to all beings, wishing everyone peace and joy.",
        },
      },
    ],
    scriptures: [
      {
        title: { my: "တိပိဋက (ပိဋကတ်သုံးပုံ) — ဓမ္မပဒ", en: "Tipitaka (Pali Canon) — Dhammapada" },
        summary: {
          my: "ဗုဒ္ဓမြတ်စွာဘုရား၏ အဆုံးအမတော်များကို ဝိနည်း၊ သုတ္တန်၊ အဘိဓမ္မာဟူ၍ စုစည်းထားသော အခြေခံကျမ်းဂန်ဖြစ်ပြီး ဓမ္မပဒသည် နေ့စဉ်ကျင့်သုံးရန် အထင်ရှားဆုံး ဂါထာများဖြစ်သည်။",
          en: "The foundational collection of the Buddha's teachings (Vinaya, Sutta, Abhidhamma), with the Dhammapada offering timeless verses on daily ethics and peace.",
        },
        verse: {
          my: "မကောင်းမှုဟူသမျှကို ရှောင်ကြဉ်ခြင်း၊ ကောင်းမှုကုသိုလ်ကို ပြည့်စုံစွာ ပြုလုပ်ခြင်းနှင့် မိမိစိတ်ကို စင်ကြယ်အောင် ထားခြင်းသည် ဘုရားရှင်တို့၏ အဆုံးအမ ဖြစ်ပေသည်။",
          en: "To avoid all evil, to cultivate good, and to purify one's own mind—this is the teaching of the Buddhas.",
        },
        reference: { my: "ဓမ္မပဒ ဂါထာ ၁၈၃", en: "Dhammapada, Verse 183" },
      },
      {
        title: { my: "သုတ္တနိပါတ် — ကရဏီယမေတ္တသုတ်", en: "Sutta Nipata — Karaniya Metta Sutta" },
        summary: {
          my: "သတ္တဝါအားလုံးအပေါ် အတိုင်းအဆမရှိသော မေတ္တာစိတ် ထားရှိပွားများနည်းကို ဟောကြားထားသော သုတ္တန်ဖြစ်သည်။",
          en: "A cherished discourse on cultivating boundless, unconditional loving-kindness toward every living being.",
        },
        verse: {
          my: "မိခင်သည် မိမိ၏ တစ်ဦးတည်းသော သားငယ်ကို အသက်နှင့်လဲ၍ စောင့်ရှောက်သကဲ့သို့၊ သတ္တဝါအားလုံးတို့အပေါ်၌ အတိုင်းအဆမရှိသော မေတ္တာစိတ်ကို ပွားများရာ၏။",
          en: "Just as a mother would protect her only child at the risk of her own life, cultivate a boundless heart toward all beings.",
        },
        reference: { my: "သုတ္တနိပါတ် ၁.၈", en: "Sutta Nipata 1.8" },
      },
    ],
  },
  {
    id: "christianity",
    name: { my: "ခရစ်ယာန်ဘာသာ", en: "Christianity" },
    subtitle: {
      my: "ချစ်ခြင်းမေတ္တာ၊ ကျေးဇူးတော်နှင့် ခွင့်လွှတ်ခြင်းလမ်းစဉ်",
      en: "Path of Love, Grace, and Reconciliation",
    },
    overview: {
      my: "ခရစ်ယာန်ဘာသာသည် ဘုရားသခင်ကို ချစ်ခြင်းနှင့် မိမိ၏ အိမ်နီးချင်း (လူသားအားလုံး) ကို မိမိကိုယ်နှင့်အမျှ ချစ်ခြင်းဟူသော အဓိကပညတ်တော်အပေါ် အခြေခံသည်။",
      en: "Christianity centers on the teachings of Jesus Christ, anchored in loving God and loving one's neighbor as oneself through grace, humility, and service.",
    },
    coreValues: {
      my: ["ချစ်ခြင်းမေတ္တာ (Agape)", "ခွင့်လွှတ်ခြင်း (Forgiveness)", "နှိမ့်ချခြင်း (Humility)", "အစေခံခြင်း (Service)"],
      en: ["Unconditional Love (Agape)", "Forgiveness", "Humility", "Service to Neighbors"],
    },
    respectfulNote: {
      my: "ကက်သလစ်၊ ပရိုတက်စတင့်နှင့် အော်သိုဒေါ့စ် အသင်းတော်များအကြား ဝတ်ပြုပုံ ဓလေ့များ ကွဲပြားသော်လည်း မေတ္တာနှင့် မျှော်လင့်ခြင်း၌ တူညီကြသည်။",
      en: "Catholic, Protestant, and Orthodox communities express worship in rich, varied ways while sharing devotion to love, mercy, and hope.",
    },
    practices: [
      {
        title: { my: "ဆုတောင်းခြင်း (Prayer & Contemplation)", en: "Prayer & Quiet Contemplation" },
        description: {
          my: "နေ့စဉ် ကျေးဇူးတော်ချီးမွမ်းခြင်း၊ အခြားသူများအတွက် ဆုတောင်းပေးခြင်းနှင့် ငြိမ်းချမ်းစွာ ဆင်ခြင်ခြင်း။",
          en: "Daily expressions of gratitude, intercession for others, and quiet reflection.",
        },
      },
      {
        title: { my: "အတူတကွ ဝတ်ပြုခြင်းနှင့် သမ္မာကျမ်းစာ ဖတ်ရှုခြင်း", en: "Fellowship & Scripture Reading" },
        description: {
          my: "ဘုရားကျောင်းတွင် စုဝေး၍ ဓမ္မတေးသီဆိုခြင်း၊ ကျမ်းစာလေ့လာခြင်းနှင့် အသိုင်းအဝိုင်းချင်း ဖေးမခြင်း။",
          en: "Gathering in community for worship, shared hymns, scripture study, and mutual encouragement.",
        },
      },
      {
        title: { my: "ပရဟိတနှင့် ကရုဏာလုပ်ငန်းများ", en: "Charity & Compassionate Service" },
        description: {
          my: "ဆင်းရဲနွမ်းပါးသူ၊ နာမကျန်းသူနှင့် အထီးကျန်သူများကို လက်တွေ့ကူညီစောင့်ရှောက်ခြင်း။",
          en: "Serving the vulnerable, feeding the hungry, and caring for those in need.",
        },
      },
    ],
    scriptures: [
      {
        title: { my: "သမ္မာကျမ်းစာ — ဓမ္မသစ်ကျမ်း (ခရစ်ဝင်ကျမ်းများ)", en: "The Holy Bible — The Gospels" },
        summary: {
          my: "ယေရှုခရစ်တော်၏ သွန်သင်ချက်များ၊ ချစ်ခြင်းမေတ္တာ၊ ခွင့်လွှတ်ခြင်းနှင့် ငြိမ်းချမ်းရေး တရားတော်များကို မှတ်တမ်းတင်ထားသော ကျမ်းမြတ်ဖြစ်သည်။",
          en: "Recording the life and teachings of Jesus Christ, emphasizing love of neighbor, mercy, humility, and peacemaking.",
        },
        verse: {
          my: "ငြိမ်းချမ်းရေးကို ဖန်တီးတတ်သော သူတို့သည် မင်္ဂလာရှိကြ၏။ အကြောင်းမူကား ထိုသူတို့သည် ဘုရားသခင်၏ သားသမီးများဟု ခေါ်ဝေါ်ခြင်းကို ခံရကြလတ္တံ့။",
          en: "Blessed are the peacemakers, for they will be called children of God.",
        },
        reference: { my: "ရှင်မဿဲခရစ်ဝင် ၅:၉", en: "Matthew 5:9" },
      },
      {
        title: { my: "သမ္မာကျမ်းစာ — ဩဝါဒစာစောင်များ", en: "The Holy Bible — Epistles" },
        summary: {
          my: "အသိုင်းအဝိုင်းအတွင်း စိတ်ရှည်ခြင်း၊ ကြင်နာခြင်းနှင့် အပြန်အလှန် သည်းခံခွင့်လွှတ်ခြင်းတို့ကို လမ်းညွှန်ထားသော စာစောင်များဖြစ်သည်။",
          en: "Letters guiding early Christian communities in patience, kindness, reconciliation, and selfless love.",
        },
        verse: {
          my: "ချစ်ခြင်းမေတ္တာသည် စိတ်ရှည်တတ်၏။ ကျေးဇူးပြုတတ်၏။ မနာလိုခြင်းမရှိ။ မဝါကြွားတတ်။ မာန်မာနမရှိ။",
          en: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
        },
        reference: { my: "ကောရိန္သုဩဝါဒစာ ပထမစောင် ၁၃:၄", en: "1 Corinthians 13:4" },
      },
    ],
  },
  {
    id: "islam",
    name: { my: "အစ္စလာမ်ဘာသာ", en: "Islam" },
    subtitle: {
      my: "ငြိမ်းချမ်းမှု၊ တရားမျှတမှုနှင့် ညီအစ်ကိုမောင်နှမစိတ်ဓာတ်",
      en: "Path of Peace, Justice, and Brotherhood",
    },
    overview: {
      my: "အစ္စလာမ်ဟူသော စကားလုံးသည် ငြိမ်းချမ်းမှု (Salam) နှင့် အလ္လာဟ်အရှင်မြတ်ထံ ကျိုးနွံနာခံမှုကို ဆိုလိုပြီး တရားမျှတမှု၊ ကရုဏာနှင့် လူသားချင်း စာနာကူညီမှုကို အလေးထားသည်။",
      en: "Rooted in the word Salam (peace), Islam emphasizes devotion to one God, moral responsibility, social justice, and compassion toward all creation.",
    },
    coreValues: {
      my: ["ငြိမ်းချမ်းမှု (Salam)", "ကရုဏာ (Rahmah)", "တရားမျှတမှု (Adl)", "ရက်ရောမှု (Charity)"],
      en: ["Peace (Salam)", "Mercy (Rahmah)", "Justice (Adl)", "Generosity (Zakat)"],
    },
    respectfulNote: {
      my: "ကမ္ဘာတစ်ဝန်းရှိ မွတ်စလင်များသည် မတူညီသော ယဉ်ကျေးမှုများမှ လာကြသော်လည်း ငြိမ်းချမ်းစွာ နှုတ်ဆက်ခြင်း ('Assalamu Alaikum' - သင့်အပေါ် ငြိမ်းချမ်းမှု ရှိပါစေ) ဖြင့် စည်းလုံးကြသည်။",
      en: "Muslims across diverse cultures share the universal greeting 'Assalamu Alaikum' (Peace be upon you) as a daily reminder of goodwill.",
    },
    practices: [
      {
        title: { my: "တစ်နေ့ ငါးကြိမ် ဝတ်ပြုခြင်း (Salah)", en: "Five Daily Prayers (Salah)" },
        description: {
          my: "နေ့စဉ် သတ်မှတ်ထားသော အချိန်များတွင် စိတ်နှလုံး ငြိမ်းအေးစေရန်နှင့် ကျေးဇူးသိတတ်ရန် ဝတ်ပြုဆုတောင်းခြင်း။",
          en: "Pausing five times a day for mindful prayer, humility, and spiritual grounding.",
        },
      },
      {
        title: { my: "ဇကာသ်နှင့် ဒါနပြုခြင်း (Zakat & Sadaqah)", en: "Zakat & Voluntary Charity (Sadaqah)" },
        description: {
          my: "မိမိပိုင်ဆိုင်မှု၏ အစိတ်အပိုင်းကို လိုအပ်နေသူများထံ မျှဝေပေးကမ်းခြင်းဖြင့် လူမှုတရားမျှတမှုကို တည်ဆောက်ခြင်း။",
          en: "Sharing a portion of one's wealth with those in need to uphold dignity and community care.",
        },
      },
      {
        title: { my: "ဇိကိရ် ရွတ်ဖတ်ခြင်းနှင့် ဥပုသ်စောင့်ခြင်း (Dhikr & Fasting)", en: "Remembrance (Dhikr) & Fasting (Sawm)" },
        description: {
          my: "ပုတီး (Tasbih) ဖြင့် ဘုရားသခင်ကို အောက်မေ့သတိရခြင်းနှင့် ရမဿွာန်လတွင် ဥပုသ်စောင့်၍ ကိုယ်ချင်းစာတရား ပွားများခြင်း။",
          en: "Using prayer beads (Tasbih) for quiet remembrance and fasting during Ramadan to deepen empathy.",
        },
      },
    ],
    scriptures: [
      {
        title: { my: "ကျမ်းတော်မြတ်ကုရ်အာန် (The Holy Quran)", en: "The Holy Quran" },
        summary: {
          my: "အစ္စလာမ်ဘာသာ၏ အမြင့်မြတ်ဆုံး ကျမ်းတော်ဖြစ်ပြီး တစ်ဆူတည်းသော ဘုရားသခင်အပေါ် ယုံကြည်မှု၊ တရားမျှတမှု၊ ကရုဏာနှင့် လူသားချင်း အပြန်အလှန် သိကျွမ်းနားလည်မှုတို့ကို သွန်သင်ထားသည်။",
          en: "The central sacred scripture of Islam, teaching devotion to God, social justice, mercy, and mutual understanding among all peoples.",
        },
        verse: {
          my: "အို လူသားအပေါင်းတို့... သင်တို့ အချင်းချင်း သိကျွမ်းနားလည်ကြစေရန် ငါအရှင်သည် သင်တို့အား လူမျိုးစုများနှင့် အနွယ်တော်များအဖြစ် ဖန်ဆင်းတော်မူခဲ့၏။",
          en: "O humanity, We created you from a single pair and made you into nations and tribes so that you may come to know one another.",
        },
        reference: { my: "ကျမ်းတော်မြတ်ကုရ်အာန် ၄၉:၁၃", en: "The Holy Quran 49:13" },
      },
      {
        title: { my: "ဟဒီးစ်တော်များ (Hadith Collections)", en: "Hadith (Prophetic Traditions)" },
        summary: {
          my: "တမန်တော် မုဟမ္မဒ် (PBUH) ၏ စကားတော်များနှင့် လက်တွေ့စံနမူနာများကို စုစည်းထားပြီး နေ့စဉ် ကြင်နာမှုနှင့် ကိုယ်ချင်းစာတရားကို လမ်းညွှန်ထားသည်။",
          en: "Recorded sayings and actions of Prophet Muhammad (PBUH) guiding everyday compassion, honesty, and care for all creation.",
        },
        verse: {
          my: "မြေပြင်ပေါ်ရှိ သတ္တဝါများအပေါ် သနားကြင်နာပါ၊ ကောင်းကင်ဘုံရှင်က သင့်အပေါ် သနားကြင်နာတော်မူမည်။",
          en: "Be merciful to those on earth, and the One in heaven will be merciful to you.",
        },
        reference: { my: "Sunan Abi Dawud 4941 / Tirmidhi 1924", en: "Sunan Abi Dawud 4941 / Jami' at-Tirmidhi 1924" },
      },
    ],
  },
  {
    id: "hinduism",
    name: { my: "ဟိန္ဒူဘာသာ", en: "Hinduism" },
    subtitle: {
      my: "ဓမ္မ (မှန်ကန်သော အကျင့်)၊ အဟိံသနှင့် စကြဝဠာ ညီညွတ်မှု",
      en: "Path of Dharma, Non-violence, and Harmony",
    },
    overview: {
      my: "ဟိန္ဒူဘာသာ (Sanatana Dharma) သည် မှန်ကန်သော အကျင့်သီလ (Dharma)၊ မထိခိုက်စေခြင်း (Ahimsa) နှင့် 'Vasudhaiva Kutumbakam' (ကမ္ဘာကြီးတစ်ခုလုံးသည် မိသားစုတစ်ခုတည်း ဖြစ်သည်) ဟူသော အမြင်ကို ကိုင်စွဲထားသည်။",
      en: "Hinduism (Sanatana Dharma) honors righteous living (Dharma), non-violence (Ahimsa), and the timeless principle 'Vasudhaiva Kutumbakam'—the world is one family.",
    },
    coreValues: {
      my: ["ဓမ္မ (Dharma)", "အဟိံသ (Ahimsa)", "သစ္စာ (Truthfulness)", "စေတနာ့ဝန်ထမ်း (Seva)"],
      en: ["Righteous Duty (Dharma)", "Non-violence (Ahimsa)", "Truth (Satya)", "Selfless Service (Seva)"],
    },
    respectfulNote: {
      my: "ဟိန္ဒူဘာသာသည် မတူညီသော ဝတ်ပြုကိုးကွယ်မှု ပုံစံများနှင့် ဒဿနိကဗေဒများကို လေးစားလက်ခံပြီး အမှန်တရားသို့ ရောက်ရာလမ်းကြောင်း များစွာရှိကြောင်း ယုံကြည်သည်။",
      en: "Hinduism embraces diverse philosophical paths and devotional expressions, recognizing that truth can be approached in many ways.",
    },
    practices: [
      {
        title: { my: "ယောဂနှင့် တရားရှုမှတ်ခြင်း (Yoga & Dhyana)", en: "Yoga & Meditation (Dhyana)" },
        description: {
          my: "ခန္ဓာကိုယ်၊ အသက်ရှူမှုနှင့် စိတ်တို့ကို ဟန်ချက်ညီစေရန် ယောဂကျင့်စဉ်နှင့် တရားထိုင်ခြင်းကို လေ့ကျင့်ခြင်း။",
          en: "Harmonizing body, breath, and mind through mindful movement and quiet meditation.",
        },
      },
      {
        title: { my: "ပူဇော်ဝတ်ပြုခြင်းနှင့် မန္တန်ရွတ်ဆိုခြင်း (Puja & Mantra)", en: "Devotional Worship (Puja) & Mantras" },
        description: {
          my: "ပန်း၊ ဆီမီးတို့ဖြင့် ကျေးဇူးတင်ဝတ်ပြုခြင်းနှင့် ငြိမ်းချမ်းရေး မန္တန် (Shanti Mantra) များ ရွတ်ဆိုခြင်း။",
          en: "Offering flowers and light in gratitude, and chanting peace mantras for universal harmony.",
        },
      },
      {
        title: { my: "စေတနာ့ဝန်ထမ်း အစေခံခြင်း (Seva)", en: "Selfless Service (Seva)" },
        description: {
          my: "အကျိုးအမြတ်မမျှော်ကိုးဘဲ အစားအစာ ကျွေးမွေးခြင်းနှင့် လူ့အဖွဲ့အစည်းကို ကူညီခြင်း။",
          en: "Serving others without expectation of reward, including community meals and hospitality.",
        },
      },
    ],
    scriptures: [
      {
        title: { my: "ဝေဒကျမ်းများနှင့် ဥပနိသျှဒ်များ (Vedas & Upanishads)", en: "The Vedas & Upanishads" },
        summary: {
          my: "ဟိန္ဒူဘာသာ၏ ရှေးအကျဆုံး ကျမ်းဂန်များဖြစ်ပြီး အမှန်တရား (Satya)၊ ငြိမ်းချမ်းရေး (Shanti) နှင့် သတ္တဝါအားလုံး တစ်သားတည်း ဆက်နွှယ်မှုကို ဖော်ပြထားသည်။",
          en: "The foundational sacred texts of Hinduism exploring truth (Satya), cosmic harmony (Shanti), and the unity of all existence.",
        },
        verse: {
          my: "အတူတကွ လျှောက်လှမ်းကြပါစို့၊ အတူတကွ စကားပြောဆိုကြပါစို့၊ ကျွန်ုပ်တို့၏ စိတ်နှလုံးများသည် ညီညွတ်မှု၌ တည်ရှိကြပါစေ။",
          en: "Walk together, speak together, let your minds be united in harmony.",
        },
        reference: { my: "ရိဂ်ဝေဒ ၁၀.၁၉၁.၂", en: "Rigveda 10.191.2" },
      },
      {
        title: { my: "ဘဂဝါဒ်ဂီတာ (Bhagavad Gita)", en: "Bhagavad Gita" },
        summary: {
          my: "မှန်ကန်သော ကျင့်ဝတ် (Dharma)၊ ကိုယ်ကျိုးမဖက်သော အစေခံခြင်းနှင့် သတ္တဝါအားလုံးအပေါ် မိတ်ဆွေစိတ် ကရုဏာထားရှိခြင်းကို သွန်သင်ထားသော ကျမ်းဖြစ်သည်။",
          en: "A timeless spiritual dialogue on righteous duty (Dharma), selfless action, and friendliness toward all beings.",
        },
        verse: {
          my: "မည်သူ့ကိုမျှ မမုန်းတီးဘဲ သတ္တဝါအားလုံးအပေါ် မိတ်ဆွေစိတ်၊ ကရုဏာစိတ်ထားရှိသူသည် ချစ်ခင်မြတ်နိုးအပ်သူ ဖြစ်ပေ၏။",
          en: "One who bears malice toward none, who is friendly and compassionate to all beings, is dear to the Divine.",
        },
        reference: { my: "ဘဂဝါဒ်ဂီတာ ၁၂:၁၃", en: "Bhagavad Gita 12:13" },
      },
    ],
  },
];
