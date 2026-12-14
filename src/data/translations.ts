import { Locale } from "./teachings";

export const TRANSLATIONS: Record<
  Locale,
  {
    brand: {
      name: string;
      tagline: string;
    };
    nav: {
      home: string;
      teachings: string;
      faiths: string;
      about: string;
      join: string;
    };
    home: {
      heroBadge: string;
      coreMessageLine1: string;
      coreMessageLine2: string;
      missionSummary: string;
      ctaTeachings: string;
      ctaFaiths: string;
      dailyQuoteLabel: string;
      nextQuoteBtn: string;
      exploreTitle: string;
      exploreSubtitle: string;
      cards: {
        teachingsTitle: string;
        teachingsDesc: string;
        faithsTitle: string;
        faithsDesc: string;
        aboutTitle: string;
        aboutDesc: string;
        joinTitle: string;
        joinDesc: string;
      };
    };
    teachingsPage: {
      title: string;
      subtitle: string;
      filterTopic: string;
      filterFaith: string;
      allTopics: string;
      allFaiths: string;
      sourceLabel: string;
      emptyState: string;
      accuracyTitle: string;
      accuracyDesc: string;
    };
    faithsPage: {
      title: string;
      subtitle: string;
      coreValuesLabel: string;
      practicesLabel: string;
      respectfulNoteLabel: string;
      comingSoonTitle: string;
      comingSoonDesc: string;
    };
    aboutPage: {
      title: string;
      subtitle: string;
      missionTitle: string;
      missionText: string;
      whyInterfaithTitle: string;
      whyInterfaithText: string;
      guidelinesTitle: string;
      guidelinesSubtitle: string;
      guidelines: { title: string; desc: string }[];
    };
    joinPage: {
      title: string;
      subtitle: string;
      formTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      interestLabel: string;
      interests: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successDesc: string;
      roadmapTitle: string;
      roadmapItems: { title: string; desc: string; status: string }[];
    };
    footer: {
      summary: string;
      linksTitle: string;
      focusTitle: string;
      focusItems: string[];
      copyright: string;
    };
  }
> = {
  my: {
    brand: {
      name: "Humanized",
      tagline: "မတူညီမှုများကြားမှ တူညီသော လူသားဆန်မှု",
    },
    nav: {
      home: "ပင်မစာမျက်နှာ",
      teachings: "တူညီသော အဆုံးအမများ",
      faiths: "ဘာသာတရားနှင့် ကွဲပြားမှုများ",
      about: "ကျွန်ုပ်တို့အကြောင်း",
      join: "ပါဝင်ရန်",
    },
    home: {
      heroBadge: "ကမ္ဘာလုံးဆိုင်ရာ အပြန်အလှန် နားလည်မှု အသိုင်းအဝိုင်း",
      coreMessageLine1: "ယုံကြည်မှုတူညီမှ အတူယှဉ်တွဲနေထိုင်နိုင်သည် မဟုတ်ပါ။",
      coreMessageLine2: "မတူညီသော ယုံကြည်မှုများကို အပြန်အလှန် လေးစားနိုင်ခြင်းကသာ စစ်မှန်သော ငြိမ်းချမ်းမှု၏ အခြေခံဖြစ်သည်။",
      missionSummary:
        "Humanized သည် ဘာသာတိုင်းတွင် တူညီစွာ ရှိနေသော လူသားချင်း စာနာမှု၊ ငြိမ်းချမ်းမှုနှင့် မှန်ကန်သော အကျင့်သီလများကို မီးမောင်းထိုးပြကာ၊ မတူညီမှုများကို ကွဲပြားခြားနားစေခြင်းမဟုတ်ဘဲ အချင်းချင်း နားလည်မှု တိုးပွားစေရန် ရည်ရွယ်သော အွန်လိုင်း အသိုင်းအဝိုင်း ဖြစ်ပါသည်။",
      ctaTeachings: "တူညီသော အဆုံးအမများ ဖတ်ရှုရန်",
      ctaFaiths: "ဘာသာတရားများ လေ့လာရန်",
      dailyQuoteLabel: "နေ့စဉ် အဆုံးအမ ကောက်နုတ်ချက်",
      nextQuoteBtn: "နောက်ထပ် ကောက်နုတ်ချက် ကြည့်ရန်",
      exploreTitle: "အဓိက ကဏ္ဍများကို စူးစမ်းလေ့လာပါ",
      exploreSubtitle: "ဘာသာတစ်ခုချင်းစီ၏ တန်ဖိုးကို လေးစားကာ တူညီသော လူသားဆိုင်ရာ အခြေခံအဆုံးအမများကို မျှဝေပါသည်။",
      cards: {
        teachingsTitle: "တူညီသော အဆုံးအမများ",
        teachingsDesc: "မေတ္တာ၊ ငြိမ်းချမ်းရေး၊ သမာဓိနှင့် ခွင့်လွှတ်မှု ခေါင်းစဉ်များအလိုက် ဘာသာတိုင်း၏ ကျမ်းဂန်လာ အဆုံးအမများကို ယှဉ်တွဲလေ့လာပါ။",
        faithsTitle: "ဘာသာတရားနှင့် ကွဲပြားမှုများ",
        faithsDesc: "ဘာသာတစ်ခုချင်းစီ၏ အခြေခံတန်ဖိုးများ၊ ဓလေ့ထုံးတမ်းများနှင့် လက်တွေ့ လှုပ်ရှားမှုများကို လေးစားစွာ ရှင်းလင်းတင်ပြထားပါသည်။",
        aboutTitle: "ကျွန်ုပ်တို့အကြောင်းနှင့် စည်းမျဉ်းများ",
        aboutDesc: "Humanized ၏ မစ်ရှင်၊ ဘာသာရေးကို ဦးစားပေးရခြင်း အကြောင်းနှင့် အပြန်အလှန် လေးစားမှု စည်းမျဉ်းများကို ဖတ်ရှုပါ။",
        joinTitle: "ပါဝင်ရန် / ဆက်သွယ်ရန်",
        joinDesc: "အကြံပြုချက်များ ပေးပို့ရန်နှင့် ငြိမ်းချမ်းသော အွန်လိုင်းအသိုင်းအဝိုင်းတွင် ပါဝင်စာရင်းသွင်းရန်။",
      },
    },
    teachingsPage: {
      title: "တူညီသော အဆုံးအမများ",
      subtitle:
        "ဘာသာတရားအသီးသီး၏ ကျမ်းဂန်များတွင် တူညီစွာ ဖော်ပြထားသော မေတ္တာ၊ ငြိမ်းချမ်းရေး၊ သမာဓိနှင့် ခွင့်လွှတ်မှု အဆုံးအမများကို တိကျသော စာကိုးစာကားများနှင့်တကွ ဘေးချင်းယှဉ်၍ လေ့လာနိုင်ပါသည်။",
      filterTopic: "ခေါင်းစဉ်အလိုက် စစ်ထုတ်ရန်",
      filterFaith: "ဘာသာအလိုက် စစ်ထုတ်ရန်",
      allTopics: "ခေါင်းစဉ်အားလုံး",
      allFaiths: "ဘာသာအားလုံး",
      sourceLabel: "စာကိုး",
      emptyState: "ရွေးချယ်ထားသော စစ်ထုတ်မှုအတွက် အဆုံးအမ မတွေ့ရှိပါ။",
      accuracyTitle: "ကျမ်းဂန်ကိုးကားချက် တိကျမှုဆိုင်ရာ မှတ်ချက်",
      accuracyDesc:
        "ဖော်ပြထားသော ကျမ်းဂန်အဆုံးအမများကို ယုံကြည်စိတ်ချရသော ဘာသာပြန်များမှ ကိုးကားထားပါသည်။ ဘာသာရေးဆိုင်ရာ စကားရပ် သို့မဟုတ် စာကိုးတစ်ခုခုကို ပြင်ဆင်ဖြည့်စွက်လိုပါက Join & Connect စာမျက်နှာမှတစ်ဆင့် အကြံပြုပေးနိုင်ပါသည်။",
    },
    faithsPage: {
      title: "ဘာသာတရားနှင့် ကွဲပြားမှုများ",
      subtitle:
        "မတူညီသော ယုံကြည်မှုများနှင့် ဓလေ့ထုံးတမ်းများကို ဘက်လိုက်မှုမရှိဘဲ လေးစားစွာ နားလည်နိုင်ရန် ဘာသာတစ်ခုချင်းစီ၏ အခြေခံတန်ဖိုးများနှင့် နေ့စဉ် လက်တွေ့လှုပ်ရှားမှုများ (Practices) ကို ဖော်ပြထားပါသည်။",
      coreValuesLabel: "အခြေခံတန်ဖိုးများ",
      practicesLabel: "လက်တွေ့ လှုပ်ရှားမှုများ (Practices & Activities)",
      respectfulNoteLabel: "လေးစားမှုဆိုင်ရာ မှတ်ချက်",
      comingSoonTitle: "နောက်ထပ် ထပ်မံဖြည့်စွက်မည့် ကဏ္ဍ",
      comingSoonDesc:
        "လက်ရှိတွင် ဘာသာရေးဆိုင်ရာ အပြန်အလှန် နားလည်မှုကို ဦးစားပေးတင်ပြထားပြီး၊ နောက်ပိုင်းတွင် လူမျိုးရေးနှင့် ယဉ်ကျေးမှု ကွဲပြားခြင်းဆိုင်ရာ အကြောင်းအရာများကိုလည်း ဆက်လက်ထည့်သွင်းသွားပါမည်။",
    },
    aboutPage: {
      title: "ကျွန်ုပ်တို့အကြောင်းနှင့် စည်းမျဉ်းများ",
      subtitle: "Humanized ၏ ရည်ရွယ်ချက်၊ ဦးစားပေးမှုနှင့် ငြိမ်းချမ်းစွာ ဆွေးနွေးပြောဆိုခြင်းဆိုင်ရာ မူဝါဒများ။",
      missionTitle: "မစ်ရှင် Statement",
      missionText:
        "Humanized သည် ဘာသာတိုင်းတွင် တူညီစွာ ရှိနေသော လူသားချင်း စာနာမှု၊ ငြိမ်းချမ်းမှုနှင့် မှန်ကန်သော အကျင့်သီလများကို မီးမောင်းထိုးပြကာ၊ မတူညီမှုများကို ကွဲပြားခြားနားစေခြင်းမဟုတ်ဘဲ အချင်းချင်း နားလည်မှု တိုးပွားစေရန် ရည်ရွယ်သော ကမ္ဘာလုံးဆိုင်ရာ အွန်လိုင်း အသိုင်းအဝိုင်း ဖြစ်ပါသည်။",
      whyInterfaithTitle: "ဘာသာရေး (Interfaith) ကို အဘယ်ကြောင့် ဦးစားပေးရသနည်း။",
      whyInterfaithText:
        "ယုံကြည်မှုသည် လူသားများ၏ အနက်ရှိုင်းဆုံးသော တန်ဖိုးထားမှုနှင့် ကိုယ်ကျင့်တရားကို ပုံဖော်ပေးပါသည်။ ဘာသာတစ်ခုချင်းစီ၏ စစ်မှန်သော အနှစ်သာရကို နားလည်လာသောအခါ ကြောက်ရွံ့မှုနှင့် အထင်အမြင်လွဲမှားမှုများ လျော့နည်းသွားပါသည်။ ဘာသာရေးဆိုင်ရာ နားလည်မှု ခိုင်မာပြီးနောက် လူမျိုးရေးနှင့် အခြားကွဲပြားမှုများကို ဆက်လက်ချဲ့ထွင်သွားမည် ဖြစ်ပါသည်။",
      guidelinesTitle: "အပြန်အလှန် လေးစားမှု စည်းမျဉ်းများ (Principles of Dialogue)",
      guidelinesSubtitle: "Humanized အသိုင်းအဝိုင်းအတွင်း ပါဝင်သူတိုင်း လိုက်နာရမည့် အခြေခံမူများ —",
      guidelines: [
        {
          title: "၁။ ဘက်လိုက်မှုမရှိဘဲ တန်းတူလေးစားခြင်း",
          desc: "မည်သည့် ဘာသာတရား သို့မဟုတ် ယုံကြည်မှုကိုမျှ အခြားတစ်ခုထက် ပိုမြင့်မြတ်သည် သို့မဟုတ် နိမ့်ကျသည်ဟု နှိုင်းယှဉ်ဝေဖန်ခြင်း မပြုပါ။",
        },
        {
          title: "၂။ နားထောင်ရန်နှင့် သင်ယူရန် စိတ်ထားခြင်း",
          desc: "အငြင်းပွားအနိုင်ယူရန် မဟုတ်ဘဲ အခြားသူ၏ အမြင်နှင့် ယုံကြည်မှုကို စိတ်ရင်းမှန်ဖြင့် နားလည်နိုင်ရန် နားထောင်ပါ။",
        },
        {
          title: "၃။ တိကျမှန်ကန်သော ကိုးကားချက်ကို အခြေခံခြင်း",
          desc: "ကျမ်းဂန်အဆုံးအမများကို ဖော်ပြရာတွင် မူရင်းအဓိပ္ပာယ် မပျက်စေဘဲ တိကျသော စာကိုးစာကားများနှင့်တကွ မျှဝေပါ။",
        },
        {
          title: "၄။ အမုန်းစကားနှင့် ခွဲခြားဆက်ဆံမှုကို ရှောင်ကြဉ်ခြင်း",
          desc: "လူမျိုး၊ ဘာသာ၊ ကျား/မ သို့မဟုတ် ယုံကြည်မှုအပေါ် အခြေခံ၍ ထိခိုက်စော်ကားသော စကားလုံးများကို လုံးဝ ခွင့်မပြုပါ။",
        },
      ],
    },
    joinPage: {
      title: "ပါဝင်ရန် / ဆက်သွယ်ရန်",
      subtitle: "Humanized အသိုင်းအဝိုင်းတွင် ပါဝင်ရန် စာရင်းသွင်းနိုင်သလို သင်၏ အကြံပြုချက်များကိုလည်း ပေးပို့နိုင်ပါသည်။",
      formTitle: "ပါဝင်စာရင်းသွင်းရန်နှင့် အကြံပြုချက် ပေးပို့ရန်",
      nameLabel: "အမည်",
      namePlaceholder: "သင်၏ အမည်",
      emailLabel: "အီးမေးလ်",
      emailPlaceholder: "example@email.com",
      interestLabel: "ပါဝင်လိုသည့် ကဏ္ဍ",
      interests: [
        "နေ့စဉ် အဆုံးအမများ (Newsletter) လက်ခံလိုသည်",
        "ဘာသာပြန် / အကြောင်းအရာ ပြုစုရာတွင် ကူညီလိုသည်",
        "လက်တွေ့ဘဝ ဇာတ်လမ်း (Real-Life Story) မျှဝေလိုသည်",
        "အကြံပြုချက် ပေးပို့လိုသည်",
      ],
      messageLabel: "မက်ဆေ့ချ် / အကြံပြုချက်",
      messagePlaceholder: "သင်၏ အတွေးအမြင် သို့မဟုတ် အကြံပြုချက်ကို ရေးသားပါ...",
      submitBtn: "ပေးပို့မည်",
      successTitle: "ကျေးဇူးတင်ပါသည်!",
      successDesc: "သင်၏ စာရင်းသွင်းမှု / အကြံပြုချက်ကို လက်ခံရရှိပါပြီ။ ငြိမ်းချမ်းသော အသိုင်းအဝိုင်းအတွက် အတူတကွ ပါဝင်ပေးသည့်အတွက် ဝမ်းမြောက်ပါသည်။",
      roadmapTitle: "ရှေ့ဆက် ထည့်သွင်းသွားမည့် ကဏ္ဍများ (Upcoming Features)",
      roadmapItems: [
        {
          title: "လက်တွေ့ဘဝ ဇာတ်လမ်းများ (Real-Life Stories / Voices)",
          desc: "မတူညီသော ဘာသာဝင်များအကြား အပြန်အလှန် ကူညီစာနာခဲ့ကြသည့် ဖြစ်ရပ်မှန် ဇာတ်လမ်းများ",
          status: "စီစဉ်နေဆဲ",
        },
        {
          title: "အပြန်အလှန် ဆွေးနွေးခန်း (Community Dialogue Space)",
          desc: "လေးစားမှု စည်းမျဉ်းများနှင့်အညီ အမြင်ချင်း ဖလှယ်ဆွေးနွေးနိုင်မည့် နေရာ",
          status: "နောက်တစ်ဆင့်",
        },
      ],
    },
    footer: {
      summary: "မတူညီသော ယုံကြည်မှုများကို အပြန်အလှန် လေးစားခြင်းဖြင့် ငြိမ်းချမ်းသော ကမ္ဘာ့အသိုင်းအဝိုင်းကို တည်ဆောက်ပါသည်။",
      linksTitle: "စာမျက်နှာများ",
      focusTitle: "ဦးတည်ချက်",
      focusItems: ["ဘာသာရေး အပြန်အလှန် နားလည်မှု", "လူသားချင်း စာနာမှုနှင့် ငြိမ်းချမ်းရေး", "မြန်မာ / English နှစ်ဘာသာ"],
      copyright: "© 2026 Humanized Project. ငြိမ်းချမ်းမှုနှင့် အပြန်အလှန် လေးစားမှုအတွက်။",
    },
  },
  en: {
    brand: {
      name: "Humanized",
      tagline: "Shared Humanity Across Every Faith",
    },
    nav: {
      home: "Home",
      teachings: "Common Teachings",
      faiths: "Faiths & Diversity",
      about: "About & Principles",
      join: "Join & Connect",
    },
    home: {
      heroBadge: "A Global Interfaith Community for Mutual Understanding",
      coreMessageLine1: "We do not need identical beliefs to live together in harmony.",
      coreMessageLine2: "Mutual respect across diverse faiths is the true foundation of lasting peace.",
      missionSummary:
        "Humanized is a global online community dedicated to highlighting the compassion, peace, and ethical wisdom shared across all faiths—turning our differences into bridges of understanding rather than walls of division.",
      ctaTeachings: "Explore Common Teachings",
      ctaFaiths: "Discover Faiths & Practices",
      dailyQuoteLabel: "Daily Wisdom Quote",
      nextQuoteBtn: "Next Quote",
      exploreTitle: "Explore Our Five Pillars",
      exploreSubtitle: "Honoring the dignity of every tradition while illuminating the universal values that unite humanity.",
      cards: {
        teachingsTitle: "Common Teachings",
        teachingsDesc: "Compare sacred teachings on compassion, peace, integrity, and forgiveness side by side with verified scripture references.",
        faithsTitle: "Faiths & Diversity",
        faithsDesc: "Learn about the core values, traditions, and everyday spiritual practices of Buddhism, Christianity, Islam, and Hinduism.",
        aboutTitle: "About & Principles",
        aboutDesc: "Read our mission, why we begin with interfaith understanding, and our Community Guidelines for respectful dialogue.",
        joinTitle: "Join & Connect",
        joinDesc: "Sign up to participate, share feedback, and stay updated as we launch Real-Life Stories and community dialogue.",
      },
    },
    teachingsPage: {
      title: "Common Teachings",
      subtitle:
        "Explore side-by-side sacred passages from world faiths on compassion, peace, integrity, and forgiveness—complete with authentic sources and shared reflections.",
      filterTopic: "Filter by Topic",
      filterFaith: "Filter by Faith",
      allTopics: "All Topics",
      allFaiths: "All Faiths",
      sourceLabel: "Source",
      emptyState: "No teachings match the selected filter.",
      accuracyTitle: "Note on Scriptural Accuracy",
      accuracyDesc:
        "All passages are drawn from recognized translations and cited with their chapter or verse. If you notice any phrasing or reference that could be refined by a scholar or practitioner, please share feedback via Join & Connect.",
    },
    faithsPage: {
      title: "Faiths & Diversity",
      subtitle:
        "A respectful introduction to each faith's core values, diverse traditions, and practical everyday activities—presented equally without favoring any single color or tradition.",
      coreValuesLabel: "Core Values",
      practicesLabel: "Everyday Practices & Activities",
      respectfulNoteLabel: "Note on Diversity",
      comingSoonTitle: "Expanding Our Scope",
      comingSoonDesc:
        "Humanized begins by focusing on interfaith understanding. In future phases, we will expand to include ethnic, cultural, and broader human diversity.",
    },
    aboutPage: {
      title: "About & Principles",
      subtitle: "Our mission, our focus on interfaith harmony, and the principles that guide every conversation.",
      missionTitle: "Mission Statement",
      missionText:
        "Humanized is a global online community that highlights the shared compassion, peace, and moral virtues present in every faith, fostering deeper mutual understanding rather than division.",
      whyInterfaithTitle: "Why Focus on Interfaith First?",
      whyInterfaithText:
        "Faith shapes our deepest values, ethics, and sense of meaning. When people understand the true spirit of their neighbors' beliefs, fear and prejudice give way to respect. Once this foundation of interfaith understanding is strong, Humanized will expand to embrace ethnic and cultural diversity as well.",
      guidelinesTitle: "Principles of Dialogue (Community Guidelines)",
      guidelinesSubtitle: "Shared commitments for everyone who participates in the Humanized community:",
      guidelines: [
        {
          title: "1. Equal Respect Without Hierarchy",
          desc: "We never rank, compare for superiority, or demean any faith or spiritual tradition.",
        },
        {
          title: "2. Listen to Understand, Not to Win",
          desc: "Approach dialogue with curiosity and humility, seeking to understand others as they understand themselves.",
        },
        {
          title: "3. Grounded in Accurate Sources",
          desc: "Share scriptural teachings faithfully with clear references and respectful context.",
        },
        {
          title: "4. Zero Tolerance for Hate or Discrimination",
          desc: "Language that demeans people based on religion, ethnicity, gender, or belief has no place here.",
        },
      ],
    },
    joinPage: {
      title: "Join & Connect",
      subtitle: "Sign up to join our growing community or send us your thoughts and suggestions.",
      formTitle: "Community Sign-Up & Feedback",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "example@email.com",
      interestLabel: "How would you like to participate?",
      interests: [
        "Receive Daily Wisdom Quotes & Updates",
        "Contribute to translations & content research",
        "Share a Real-Life Interfaith Story",
        "Send general feedback or suggestions",
      ],
      messageLabel: "Message / Feedback",
      messagePlaceholder: "Share your thoughts, questions, or suggestions...",
      submitBtn: "Submit",
      successTitle: "Thank you for connecting!",
      successDesc: "We have received your submission. We are grateful to walk this path of mutual respect with you.",
      roadmapTitle: "Coming Soon to Humanized",
      roadmapItems: [
        {
          title: "Real-Life Stories / Voices",
          desc: "True stories of everyday kindness, friendship, and solidarity across different faiths.",
          status: "Planned",
        },
        {
          title: "Community Dialogue Space",
          desc: "A moderated forum guided by our Principles of Dialogue for thoughtful exchange.",
          status: "Next Phase",
        },
      ],
    },
    footer: {
      summary: "Building a peaceful global community through mutual respect across diverse faiths.",
      linksTitle: "Pages",
      focusTitle: "Our Focus",
      focusItems: ["Interfaith Understanding", "Compassion & Peace", "Bilingual: Myanmar & English"],
      copyright: "© 2026 Humanized Project. Built for peace and mutual respect.",
    },
  },
};
