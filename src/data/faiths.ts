import { FaithId } from "./teachings";

export interface FaithPractice {
  title: { my: string; en: string };
  description: { my: string; en: string };
}

export interface FaithProfile {
  id: FaithId;
  name: { my: string; en: string };
  subtitle: { my: string; en: string };
  overview: { my: string; en: string };
  coreValues: { my: string[]; en: string[] };
  respectfulNote: { my: string; en: string };
  practices: FaithPractice[];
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
  },
];
