import { FaithId } from "./teachings";

export interface SacredDay {
  id: string;
  faith: FaithId;
  name: { my: string; en: string };
  timing: { my: string; en: string };
  meaning: { my: string; en: string };
  greeting: { my: string; en: string };
}

export const SACRED_DAYS: SacredDay[] = [
  {
    id: "vesak",
    faith: "buddhism",
    name: {
      my: "ကဆုန်လပြည့် (ဗုဒ္ဓနေ့ / Vesak)",
      en: "Vesak (Kason Full Moon Day)",
    },
    timing: {
      my: "မေလ (ကဆုန်လပြည့်နေ့)",
      en: "May (Full Moon of Kason)",
    },
    meaning: {
      my: "ဗုဒ္ဓမြတ်စွာဘုရား ဖွားမြင်တော်မူခြင်း၊ ဘုရားဖြစ်တော်မူခြင်းနှင့် ပရိနိဗ္ဗာန်စံဝင်တော်မူခြင်းတို့ကို အောက်မေ့ပူဇော်သော နေ့ထူးနေ့မြတ်။",
      en: "Commemorating the birth, enlightenment, and passing of Gautama Buddha with acts of kindness and reflection.",
    },
    greeting: {
      my: "ကဆုန်လပြည့် ဗုဒ္ဓနေ့မှာ စိတ်နှလုံး အေးချမ်း၍ မေတ္တာတရား ပွားများနိုင်ကြပါစေ။",
      en: "Wishing you peace, clarity, and boundless compassion on this sacred Vesak Day.",
    },
  },
  {
    id: "thadingyut",
    faith: "buddhism",
    name: {
      my: "သီတင်းကျွတ် မီးထွန်းပွဲတော်",
      en: "Thadingyut Festival of Lights",
    },
    timing: {
      my: "အောက်တိုဘာလ (သီတင်းကျွတ်လပြည့်)",
      en: "October (Full Moon of Thadingyut)",
    },
    meaning: {
      my: "ဝါတွင်းသုံးလ ကုန်ဆုံးခြင်းနှင့် မိဘ၊ ဆရာသမား၊ လူကြီးသူမများကို ဂါရဝပြု ကန်တော့ကြသည့် ကျေးဇူးသိတတ်မှု ပွဲတော်။",
      en: "Celebrating the end of Buddhist Lent with lights, gratitude, and paying respect to elders and teachers.",
    },
    greeting: {
      my: "သီတင်းကျွတ် အခါသမယမှာ မိသားစုနှင့်အတူ ငြိမ်းချမ်းပျော်ရွှင်ကြပါစေ။",
      en: "Wishing you and your loved ones warmth, gratitude, and peace this Thadingyut.",
    },
  },
  {
    id: "christmas",
    faith: "christianity",
    name: {
      my: "ခရစ္စမတ်နေ့ (Christmas)",
      en: "Christmas Day",
    },
    timing: {
      my: "ဒီဇင်ဘာ ၂၅",
      en: "December 25",
    },
    meaning: {
      my: "ယေရှုခရစ်တော် ဖွားမြင်ခြင်းကို အောက်မေ့ကာ ငြိမ်းချမ်းရေး၊ ချစ်ခြင်းမေတ္တာနှင့် မျှဝေပေးကမ်းခြင်းတို့ကို ဂုဏ်ပြုသောနေ့။",
      en: "Celebrating the birth of Jesus Christ—a season of peace, goodwill, and generosity toward neighbors.",
    },
    greeting: {
      my: "ပျော်ရွှင်ဖွယ် ခရစ္စမတ် အခါသမယ ဖြစ်ပါစေ။ ငြိမ်းချမ်းခြင်းနှင့် မေတ္တာတရား ပြည့်စုံပါစေ။",
      en: "Wishing you a joyful Christmas filled with peace, hope, and love.",
    },
  },
  {
    id: "easter",
    faith: "christianity",
    name: {
      my: "အီစတာနေ့ (Easter)",
      en: "Easter Sunday",
    },
    timing: {
      my: "မတ်လ / ဧပြီလ (နွေဦး)",
      en: "March / April",
    },
    meaning: {
      my: "မျှော်လင့်ခြင်း၊ အသစ်ပြန်လည် ရှင်သန်ခြင်းနှင့် ခွင့်လွှတ်ခြင်း မေတ္တာတော်ကို ဂုဏ်ပြုသော နေ့ထူးနေ့မြတ်။",
      en: "Celebrating renewal, hope, and the triumph of grace and forgiveness.",
    },
    greeting: {
      my: "အီစတာ အခါသမယမှာ မျှော်လင့်ခြင်းနှင့် ငြိမ်းချမ်းမှုအသစ်များ ရရှိကြပါစေ။",
      en: "Wishing you renewed hope, peace, and joy this Easter.",
    },
  },
  {
    id: "eid-al-fitr",
    faith: "islam",
    name: {
      my: "အီးဒ်အလ်ဖိသ်ရ် (Eid al-Fitr)",
      en: "Eid al-Fitr",
    },
    timing: {
      my: "ရမဿွာန် ဥပုသ်လ ကုန်ဆုံးချိန်",
      en: "End of Ramadan (Lunar Calendar)",
    },
    meaning: {
      my: "တစ်လတာ ဥပုသ်စောင့်ထိန်းမှု ပြီးဆုံးခြင်းကို ကျေးဇူးတင်ဝမ်းမြောက်စွာဖြင့် ဆင်းရဲနွမ်းပါးသူများအား ဒါနပြု၍ ဂုဏ်ပြုသောနေ့။",
      en: "Marking the end of Ramadan fasting with gratitude, charity (Zakat al-Fitr), and shared meals.",
    },
    greeting: {
      my: "Eid Mubarak! ငြိမ်းချမ်းပျော်ရွှင်သော အီးဒ်အခါသမယ ဖြစ်ပါစေ။",
      en: "Eid Mubarak! Wishing you and your family peace, joy, and abundant blessings.",
    },
  },
  {
    id: "eid-al-adha",
    faith: "islam",
    name: {
      my: "အီးဒ်အလ်အဿွဟာ (Eid al-Adha)",
      en: "Eid al-Adha",
    },
    timing: {
      my: "ဇုလ်ဟစ်ဂျဟ်လ ၁၀ ရက်",
      en: "10th of Dhul Hijjah (Lunar Calendar)",
    },
    meaning: {
      my: "ကိုယ်ကျိုးစွန့် အနစ်နာခံမှု၊ ယုံကြည်မှုနှင့် အစားအစာများကို အိမ်နီးချင်းများနှင့် လိုအပ်သူများထံ မျှဝေပေးကမ်းခြင်း အထိမ်းအမှတ်။",
      en: "Honoring devotion, humility, and sharing meals generously with family, neighbors, and those in need.",
    },
    greeting: {
      my: "Eid al-Adha Mubarak! မျှဝေခြင်းနှင့် ငြိမ်းချမ်းခြင်းများ ပြည့်စုံသော နေ့ရက်ဖြစ်ပါစေ။",
      en: "Eid al-Adha Mubarak! May this day bring peace, compassion, and unity.",
    },
  },
  {
    id: "diwali",
    faith: "hinduism",
    name: {
      my: "ဒီပါဝလီ မီးထွန်းပွဲတော် (Diwali)",
      en: "Diwali (Festival of Lights)",
    },
    timing: {
      my: "အောက်တိုဘာ / နိုဝင်ဘာလ",
      en: "October / November",
    },
    meaning: {
      my: "အမှောင်ထုအပေါ် အလင်းရောင်က အောင်နိုင်ခြင်း၊ မသိနားမလည်မှုအပေါ် ဉာဏ်ပညာက အောင်နိုင်ခြင်းကို ဂုဏ်ပြုသော မီးထွန်းပွဲတော်။",
      en: "Celebrating the triumph of light over darkness, knowledge over ignorance, and good over evil.",
    },
    greeting: {
      my: "ပျော်ရွှင်ဖွယ် ဒီပါဝလီ ဖြစ်ပါစေ။ အလင်းရောင်နှင့် ငြိမ်းချမ်းမှုများ ထွန်းလင်းပါစေ။",
      en: "Happy Diwali! May light, wisdom, and peace illuminate your home.",
    },
  },
  {
    id: "holi",
    faith: "hinduism",
    name: {
      my: "ဟိုလီ အရောင်စုံပွဲတော် (Holi)",
      en: "Holi (Festival of Colors)",
    },
    timing: {
      my: "မတ်လ (နွေဦး)",
      en: "March (Spring Full Moon)",
    },
    meaning: {
      my: "ခွင့်လွှတ်ခြင်း၊ ပြန်လည်သင့်မြတ်ခြင်းနှင့် မတူညီမှုများကြားမှ ချစ်ခင်ပျော်ရွှင်မှုကို ဖော်ပြသော နွေဦးပွဲတော်။",
      en: "A joyful spring festival celebrating forgiveness, renewed friendships, and unity across diversity.",
    },
    greeting: {
      my: "Happy Holi! ချစ်ခင်ခြင်းနှင့် ငြိမ်းချမ်းခြင်း အရောင်များဖြင့် ပျော်ရွှင်ကြပါစေ။",
      en: "Happy Holi! Wishing you a vibrant season of friendship, forgiveness, and joy.",
    },
  },
];
