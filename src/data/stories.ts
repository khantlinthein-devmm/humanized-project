export interface RealLifeStory {
  id: string;
  location: { my: string; en: string };
  title: { my: string; en: string };
  summary: { my: string; en: string };
  faithsInvolved: { my: string; en: string };
}

export interface CommunityProject {
  id: string;
  title: { my: string; en: string };
  description: { my: string; en: string };
  howToStart: { my: string; en: string };
}

export const REAL_LIFE_STORIES: RealLifeStory[] = [
  {
    id: "flood-relief",
    location: { my: "ရန်ကုန်နှင့် မန္တလေး", en: "Yangon & Mandalay" },
    title: {
      my: "ရေဘေးကူညီရေးတွင် အတူတကွ လက်တွဲခဲ့ကြသော လူငယ်များ",
      en: "Youth Volunteers Uniting Across Faiths for Flood Relief",
    },
    summary: {
      my: "သဘာဝဘေးအန္တရာယ် ကြုံတွေ့ချိန်တွင် ဗုဒ္ဓဘာသာ၊ ခရစ်ယာန်၊ အစ္စလာမ်နှင့် ဟိန္ဒူ လူငယ်ပရဟိတအဖွဲ့များသည် ဘုန်းကြီးကျောင်း၊ ဘုရားကျောင်းနှင့် ဗလီဝတ်ကျောင်းများကို အခြေပြု၍ အစားအစာနှင့် သောက်ရေများကို ခွဲခြားမှုမရှိဘဲ အတူတကွ ဝေမျှကူညီခဲ့ကြပါသည်။",
      en: "During seasonal floods, young volunteers from Buddhist, Christian, Muslim, and Hindu communities coordinated together—using monasteries, churches, and mosques as shared supply hubs to deliver food and clean water to everyone in need.",
    },
    faithsInvolved: {
      my: "ဘာသာပေါင်းစုံ လူငယ်ပရဟိတအဖွဲ့",
      en: "Interfaith Youth Network",
    },
  },
  {
    id: "blood-drive",
    location: { my: "မန္တလေးမြို့", en: "Mandalay" },
    title: {
      my: "အသက်ကယ် သွေးလှူဒါန်းပွဲမှ မိတ်ဆွေရင်းချာများ",
      en: "A Shared Blood Drive Building Lifelong Friendships",
    },
    summary: {
      my: "ဆေးရုံများတွင် သွေးလိုအပ်ချက် မြင့်မားနေချိန်၌ ဘာသာပေါင်းစုံမှ လူငယ် ၄၀ ကျော် စုပေါင်း၍ ၃ လတစ်ကြိမ် သွေးလှူဒါန်းပွဲ ကျင်းပရာမှ စတင်ကာ ယခုအခါ ရပ်ကွက်အတွင်း အပြန်အလှန် ဖေးမကူညီသည့် မိတ်ဆွေအသိုင်းအဝိုင်း ဖြစ်လာခဲ့ပါသည်။",
      en: "What started as 40 neighbors from different faiths organizing a quarterly hospital blood drive grew into an ongoing neighborhood mutual-aid circle.",
    },
    faithsInvolved: {
      my: "ရပ်ကွက်အခြေပြု ဘာသာပေါင်းစုံ မိတ်ဆွေများ",
      en: "Neighborhood Interfaith Circle",
    },
  },
  {
    id: "tea-circle",
    location: { my: "အွန်လိုင်း (ကမ္ဘာတစ်ဝန်း)", en: "Online (Global)" },
    title: {
      my: "လက်ဖက်ရည်ဝိုင်း စကားဝိုင်းမှ အထင်အမြင်လွဲမှားမှုများ ပျောက်ကွယ်ခြင်း",
      en: "How a Monthly Tea Circle Replaced Fear with Understanding",
    },
    summary: {
      my: "တစ်လတစ်ကြိမ် အွန်လိုင်းမှတစ်ဆင့် မိမိတို့၏ ယဉ်ကျေးမှုနှင့် ဘာသာရေး ဓလေ့များအကြောင်း အငြင်းအခုံမပါဘဲ နားထောင်ဖလှယ်ကြသည့် စကားဝိုင်းကြောင့် မသိနားမလည်မှုမှ ဖြစ်ပေါ်လာသော စိုးရိမ်စိတ်များ ပျောက်ကွယ်၍ စစ်မှန်သော မိတ်ဆွေဖြစ်မှုကို ရရှိခဲ့ကြပါသည်။",
      en: "Through a monthly online tea circle where participants simply listened to each other's traditions without debate, stereotypes gave way to genuine friendship.",
    },
    faithsInvolved: {
      my: "Agape စကားဝိုင်း ပါဝင်သူများ",
      en: "Agape Dialogue Participants",
    },
  },
];

export const COMMUNITY_PROJECTS: CommunityProject[] = [
  {
    id: "meal-sharing",
    title: {
      my: "ရပ်ကွက်အတွင်း အစားအစာ မျှဝေခြင်း (Community Meal Sharing)",
      en: "Neighborhood Meal & Pantry Sharing",
    },
    description: {
      my: "နေ့ထူးနေ့မြတ်များတွင် မိမိတို့၏ ရိုးရာအစားအစာများကို ဘာသာမရွေး အိမ်နီးချင်းများထံ မျှဝေပေးကမ်းခြင်း။",
      en: "Sharing traditional festive meals with neighbors of all faiths during sacred holidays.",
    },
    howToStart: {
      my: "စတင်နည်း - မိတ်ဆွေ ၃-၅ ဦးဖြင့် စုပေါင်း၍ လိုအပ်နေသော မိသားစုများထံ ထမင်းဘူး/စားသောက်ဖွယ်ရာများ ဝေမျှပါ။",
      en: "How to start: Partner with 3–5 friends from different backgrounds to prepare and share meal boxes locally.",
    },
  },
  {
    id: "blood-donation",
    title: {
      my: "ဘာသာပေါင်းစုံ သွေးလှူဒါန်းပွဲ (Interfaith Blood Drive)",
      en: "Interfaith Community Blood Drive",
    },
    description: {
      my: "အသက်ကယ်ရန်အတွက် မည်သူမဆို ပါဝင်နိုင်သော လူသားချင်း စာနာမှု လှုပ်ရှားမှု။",
      en: "A universal act of compassion where people of every faith unite to save lives.",
    },
    howToStart: {
      my: "စတင်နည်း - နီးစပ်ရာ ဆေးရုံ/သွေးလှူဘဏ်နှင့် ချိတ်ဆက်၍ လစဉ် သို့မဟုတ် ၃ လတစ်ကြိမ် စုပေါင်းသွားရောက် လှူဒါန်းပါ။",
      en: "How to start: Coordinate a group visit with your local hospital or blood bank once a quarter.",
    },
  },
  {
    id: "dialogue-tea",
    title: {
      my: "ငြိမ်းချမ်းသော လက်ဖက်ရည်ဝိုင်း (Interfaith Tea Circle)",
      en: "Interfaith Listening & Tea Circle",
    },
    description: {
      my: "About စာမျက်နှာရှိ Facilitator Kit ကို အသုံးပြု၍ လူငယ်များအကြား နားလည်မှု တည်ဆောက်သည့် စကားဝိုင်း။",
      en: "A small, welcoming gathering using our Facilitator Kit to build trust and mutual understanding.",
    },
    howToStart: {
      my: "စတင်နည်း - လူ ၆-၁၀ ဦးခန့်ဖြင့် ၁ နာရီကြာ တွေ့ဆုံပြီး Icebreaker မေးခွန်းများဖြင့် စတင်ပါ။",
      en: "How to start: Gather 6–10 people for 60 minutes using our 3-step Dialogue Facilitator Kit.",
    },
  },
];
