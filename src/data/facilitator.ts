export interface FacilitatorStep {
  duration: string;
  title: { my: string; en: string };
  detail: { my: string; en: string };
}

export const FACILITATOR_AGENDA: FacilitatorStep[] = [
  {
    duration: "10 min",
    title: {
      my: "၁။ ကြိုဆိုနှုတ်ဆက်ခြင်းနှင့် စည်းမျဉ်းများ သဘောတူခြင်း",
      en: "1. Welcome & Shared Ground Rules",
    },
    detail: {
      my: "Agape ၏ အပြန်အလှန် လေးစားမှု စည်းမျဉ်း ၄ ချက် (နားထောင်ရန်၊ မဝေဖန်ရန်၊ တန်းတူလေးစားရန်) ကို အတူတကွ ဖတ်ရှုသဘောတူပါ။",
      en: "Briefly review the 4 Principles of Dialogue together—agreeing to listen with curiosity rather than debate.",
    },
  },
  {
    duration: "15 min",
    title: {
      my: "၂။ မိတ်ဆက် Icebreaker မေးခွန်းများ",
      en: "2. Warm Icebreaker Reflections",
    },
    detail: {
      my: "ပါဝင်သူတစ်ဦးချင်းစီက မိမိတို့၏ ယဉ်ကျေးမှု သို့မဟုတ် မိသားစုထဲမှ အနှစ်သက်ဆုံး ကောင်းမှု/ပွဲတော် အမှတ်တရတစ်ခုကို မျှဝေပါ။",
      en: "Each participant shares a favorite childhood memory of kindness, hospitality, or a sacred festival.",
    },
  },
  {
    duration: "25 min",
    title: {
      my: "၃။ တူညီသော အဆုံးအမတစ်ခုကို အတူဆင်ခြင်ခြင်း",
      en: "3. Reflecting on a Common Teaching",
    },
    detail: {
      my: "Common Teachings စာမျက်နှာမှ ခေါင်းစဉ်တစ်ခု (ဥပမာ - မေတ္တာ သို့မဟုတ် ခွင့်လွှတ်မှု) ကို ရွေးချယ်၍ ဘာသာအသီးသီး၏ အမြင်ကို ဖလှယ်ပါ။",
      en: "Pick one topic from Common Teachings (e.g., Compassion or Forgiveness) and discuss how it appears in daily life.",
    },
  },
  {
    duration: "10 min",
    title: {
      my: "၄။ ကျေးဇူးတင်စကားနှင့် လက်တွေ့ခြေလှမ်း",
      en: "4. Gratitude & Next Shared Step",
    },
    detail: {
      my: "နောက်တစ်ပတ်အတွင်း အတူတကွ လုပ်ဆောင်နိုင်မည့် ပရဟိတ သို့မဟုတ် ကောင်းမှုတစ်ခု (ဥပမာ - အစားအစာ မျှဝေခြင်း) ကို ရွေးချယ်၍ နိဂုံးချုပ်ပါ။",
      en: "Close with gratitude and pick one small community act (such as meal sharing or a blood drive) to do together.",
    },
  },
];

export const ICEBREAKER_QUESTIONS: { my: string; en: string }[] = [
  {
    my: "သင့်ဘဝမှာ မတူညီတဲ့ ယုံကြည်မှုရှိသူတစ်ဦးဆီက ရရှိခဲ့ဖူးတဲ့ အကောင်းဆုံး ကြင်နာမှုတစ်ခုက ဘာလဲ။",
    en: "What is one memorable act of kindness you received from someone of a different faith?",
  },
  {
    my: "သင့်ရိုးရာ/ယုံကြည်မှုထဲမှာ ငြိမ်းချမ်းမှု (သို့မဟုတ်) ကျေးဇူးသိတတ်မှုကို ဘယ်လိုလက်တွေ့ ကျင့်သုံးလေ့ရှိသလဲ။",
    en: "How does your tradition practice peace or gratitude in everyday family life?",
  },
  {
    my: "ကျွန်တော်တို့ ရပ်ကွက်/အသိုင်းအဝိုင်းထဲမှာ ဘာသာမရွေး အတူကူညီနိုင်တဲ့ အလုပ်တစ်ခုက ဘာဖြစ်မလဲ။",
    en: "What is one practical way neighbors of all faiths could help our local community this month?",
  },
];
