import type { ScriptureResponse, ScriptureVerseItem } from "@/app/api/scriptures/route";
import patthanaNiddesaItems from "./patthana-niddesa.json";

export const LOCAL_BUDDHIST_TEXTS: Record<string, ScriptureResponse> = {
  "patthana-niddesa": {
    title: "ပဋ္ဌာန်းတော် အကျယ် — ပစ္စယနိဒ္ဒေသ (၂၄ ပစ္စည်း ပါဠိတော်)",
    subtitle: "Full Canonical Pali (Myanmar Script) • Word-by-Word Burmese Nissaya",
    source: "အဘိဓမ္မာပိဋကတ် — မဟာပဋ္ဌာန်း ပစ္စယနိဒ္ဒေသပါဠိတော် (Myanmar Wikisource)",
    summaryMy:
      "ပဋ္ဌာန်း ၂၄ ပစ္စည်း၏ အကျယ်တဝင့် ပါဠိတော် (ပစ္စယနိဒ္ဒေသ) ကို မြန်မာအသံထွက်ဖြင့် ရွတ်ဖတ်ပူဇော်နိုင်ရန် အပိုဒ် (၁) မှ (၂၄) အထိ အပြည့်အစုံ ဖော်ပြထားပြီး အောက်တွင် ပါဠိ-မြန်မာ နိဿယအနက်ကိုပါ တွဲဖက်ဖတ်ရှုနိုင်ပါသည်။",
    totalCount: patthanaNiddesaItems.length,
    items: patthanaNiddesaItems as ScriptureVerseItem[],
  },

  "daily-homage": {
    title: "နေ့စဉ် ဘုရားရှိခိုး၊ သရဏဂုံနှင့် မေတ္တာပို့",
    subtitle: "Pali (Myanmar Script) • Burmese Meaning • English (Daily Chanting)",
    source: "နေ့စဉ် ဝတ်ရွတ်စဉ် (Daily Buddhist Chanting)",
    summaryMy:
      "မနက်နှင့် ညပိုင်းတွင် ဘုရား၊ တရား၊ သံဃာ ရတနာသုံးပါးကို ရိုသေစွာ ရှိခိုးကန်တော့၍ ငါးပါးသီလ ဆောက်တည်ခြင်း၊ မေတ္တာပို့သခြင်းနှင့် အမျှပေးဝေခြင်းတို့ ဖြစ်ပါသည်။",
    totalCount: 5,
    items: [
      {
        number: "၁",
        original: "နမော တဿ ဘဂဝတော အရဟတော သမ္မာသမ္ဗုဒ္ဓဿ။ (၃ ကြိမ်)",
        text: "ဘုန်းတော်ခြောက်ပါးနှင့် ပြည့်စုံတော်မူသော၊ ပူဇော်အထူးကို ခံယူတော်မူထိုက်သော၊ အလုံးစုံသော တရားတို့ကို ကိုယ်တိုင်မှန်ကန်စွာ သိတော်မူသော မြတ်စွာဘုရားအား ရိုသေစွာ ရှိခိုးပါ၏။",
        secondaryText: "Homage to the Blessed One, the Worthy One, the Fully Awakened One. (Recited 3 times)",
      },
      {
        number: "၂",
        original: "ဗုဒ္ဓံ သရဏံ ဂစ္ဆာမိ။ ဓမ္မံ သရဏံ ဂစ္ဆာမိ။ သံဃံ သရဏံ ဂစ္ဆာမိ။",
        text: "မြတ်စွာဘုရားကို ကိုးကွယ်ရာဟူ၍ ဆည်းကပ်ပါ၏။ တရားတော်ကို ကိုးကွယ်ရာဟူ၍ ဆည်းကပ်ပါ၏။ သံဃာတော်ကို ကိုးကွယ်ရာဟူ၍ ဆည်းကပ်ပါ၏။",
        secondaryText: "I go to the Buddha for refuge. I go to the Dhamma for refuge. I go to the Sangha for refuge.",
      },
      {
        number: "၃",
        original: "ပါဏာတိပါတာ... အဒိန္နာဒါနာ... ကာမေသုမိစ္ဆာစာရာ... မုသာဝါဒါ... သုရာမေရယ... ဝေရမဏိ သိက္ခာပဒံ သမာဒိယာမိ။",
        text: "ငါးပါးသီလ — သူ့အသက်သတ်ခြင်း၊ သူ့ဥစ္စာခိုးခြင်း၊ ကာမဂုဏ်၌ မှားယွင်းစွာကျင့်ခြင်း၊ လိမ်ညာပြောဆိုခြင်းနှင့် မူးယစ်သေစာ သောက်စားခြင်းတို့မှ ရှောင်ကြဉ်ပါ၏။",
        secondaryText: "Five Precepts — abstaining from harming life, stealing, sexual misconduct, false speech, and intoxicants.",
      },
      {
        number: "၄",
        original: "သဗ္ဗေ သတ္တာ အဝေရာ ဟောန္တု၊ အဗျာပဇ္ဇာ ဟောန္တု၊ အနီဃာ ဟောန္တု၊ သုခီ အတ္တာနံ ပရိဟရန္တု။",
        text: "မေတ္တာပို့ — သတ္တဝါအားလုံးတို့သည် ဘေးရန်ကင်းကြပါစေ၊ စိတ်ဆင်းရဲခြင်း ကင်းကြပါစေ၊ ကိုယ်ဆင်းရဲခြင်း ကင်းကြပါစေ၊ ကိုယ်စိတ်နှစ်ဖြာ ချမ်းသာစွာ နေနိုင်ကြပါစေ။",
        secondaryText: "May all beings be free from enmity, free from mental suffering, free from physical pain, and live happily.",
      },
      {
        number: "၅",
        original: "ဣဒံ မေ ပုညံ အာသဝက္ခယာ ဝဟံ ဟောတု။ သဗ္ဗေ သတ္တာ သမံ လဘန္တု။ (အမျှ... အမျှ... အမျှ...)",
        text: "အမျှဝေခြင်း — ကျွန်ုပ်ပြုခဲ့သော ကုသိုလ်ကောင်းမှုအဖို့ကို သတ္တဝါအားလုံးတို့အား အမျှပေးဝေပါ၏။ အားလုံး ဝမ်းမြောက်စွာ သာဓုခေါ်ဆိုနိုင်ကြပါစေ။",
        secondaryText: "May the merit of this wholesome deed be shared equally with all beings. May all rejoice in peace.",
      },
    ],
  },

  "patthana-24": {
    title: "ပဋ္ဌာန်းတော် — ပစ္စယုဒ္ဒေသ (၂၄ ပစ္စည်း)",
    subtitle: "Pali (Myanmar Script) • Burmese Meaning • English (24 Conditional Relations)",
    source: "အဘိဓမ္မာပိဋကတ် — မဟာပဋ္ဌာန်းကျမ်း (Patthana)",
    summaryMy:
      "ပဋ္ဌာန်း ၂၄ ပစ္စည်းသည် ရုပ်တရား၊ နာမ်တရားတို့ အချင်းချင်း ကျေးဇူးပြုပုံ အကြောင်းအကျိုး ဆက်နွှယ်မှု (၂၄) မျိုးကို ဟောကြားထားသော အဘိဓမ္မာတရားတော်ဖြစ်ပြီး နေ့စဉ် ငြိမ်းချမ်းမှုနှင့် သတိဉာဏ်အတွက် ရွတ်ဖတ်ပူဇော်လေ့ရှိကြပါသည်။",
    totalCount: 24,
    items: [
      {
        number: "၁",
        original: "ဟေတုပစ္စယော (Hetu-paccayo)",
        text: "ဟေတုပစ္စည်း — သစ်ပင်၏ အမြစ်သဖွယ် ကုသိုလ်/အကုသိုလ် တရားတို့၏ အခြေခံအကြောင်းရင်း (လောဘ၊ ဒေါသ၊ မောဟ၊ အလောဘ၊ အဒေါသ၊ အမောဟ) အဖြစ် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Root condition — foundational wholesome or unwholesome mental roots.",
      },
      {
        number: "၂",
        original: "အာရမ္မဏပစ္စယော (Ārammaṇa-paccayo)",
        text: "အာရမ္မဏပစ္စည်း — မျက်စိ၊ နား၊ နှာ၊ လျှာ၊ ကိုယ်၊ စိတ်တို့ သိအပ်သော အာရုံ (၆) ပါးအဖြစ် စိတ်စေတသိက်တို့ကို ကျေးဇူးပြုခြင်း။",
        secondaryText: "Object condition — sensory or mental objects supporting awareness.",
      },
      {
        number: "၃",
        original: "အဓိပတိပစ္စယော (Adhipati-paccayo)",
        text: "အဓိပတိပစ္စည်း — ဆန္ဒ၊ ဝီရိယ၊ စိတ္တ၊ ဝီမံသ ဟူသော အကြီးအမှူး ဦးဆောင်မှုဖြင့် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Predominance condition — guiding leadership of will, effort, mind, or wisdom.",
      },
      {
        number: "၄",
        original: "အနန္တရပစ္စယော (Anantara-paccayo)",
        text: "အနန္တရပစ္စည်း — ရှေ့စိတ်ချုပ်ပြီးသည်နှင့် အခြားမဲ့ နောက်စိတ်ချက်ချင်း ဖြစ်ပေါ်အောင် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Proximity condition — one moment of consciousness immediately giving way to the next.",
      },
      {
        number: "၅",
        original: "သမနန္တရပစ္စယော (Samanantara-paccayo)",
        text: "သမနန္တရပစ္စည်း — အကြားအလပ်မရှိ ကောင်းစွာ ဆက်စပ်ဖြစ်ပေါ်စေသောအားဖြင့် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Contiguity condition — seamless, unbroken succession of mental states.",
      },
      {
        number: "၆",
        original: "သဟဇာတပစ္စယော (Sahajāta-paccayo)",
        text: "သဟဇာတပစ္စည်း — ဆီမီးနှင့် အလင်းရောင်ကဲ့သို့ တစ်ပြိုင်နက်တည်း အတူတကွ ဖြစ်ပေါ်၍ ကျေးဇူးပြုခြင်း။",
        secondaryText: "Co-nascence condition — phenomena arising together simultaneously like lamp and light.",
      },
      {
        number: "၇",
        original: "အညမညပစ္စယော (Aññamañña-paccayo)",
        text: "အညမညပစ္စည်း — သစ်သားသုံးချောင်း မှီထောင်ထားသကဲ့သို့ အချင်းချင်း အပြန်အလှန် မှီခိုကျေးဇူးပြုခြင်း။",
        secondaryText: "Mutuality condition — reciprocal support, like three sticks leaning against each other.",
      },
      {
        number: "၈",
        original: "နိဿယပစ္စယော (Nissaya-paccayo)",
        text: "နိဿယပစ္စည်း — မြေကြီးသည် သစ်ပင်ကို မှီရာပေးသကဲ့သို့ တည်ရာမှီရာအဖြစ် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Support condition — serving as a foundation, like earth supporting trees.",
      },
      {
        number: "၉",
        original: "ဥပနိဿယပစ္စယော (Upanissaya-paccayo)",
        text: "ဥပနိဿယပစ္စည်း — မိုးကြီးရွာသကဲ့သို့ အားကောင်းသော မှီရာအကြောင်းအထောက်အပံ့အဖြစ် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Decisive support condition — strong past habits, environment, or faith shaping the present.",
      },
      {
        number: "၁၀",
        original: "ပုရေဇာတပစ္စယော (Purejāta-paccayo)",
        text: "ပုရေဇာတပစ္စည်း — ရှေးဦးစွာ ဖြစ်နှင့်ပြီးသော ရုပ်တရား (မျက်စိ၊ နား စသည်) က နောက်မှဖြစ်သော စိတ်ကို ကျေးဇူးပြုခြင်း။",
        secondaryText: "Pre-nascence condition — sense organs arising earlier to support consciousness.",
      },
      {
        number: "၁၁",
        original: "ပစ္ဆာဇာတပစ္စယော (Pacchājāta-paccayo)",
        text: "ပစ္ဆာဇာတပစ္စည်း — နောက်မှဖြစ်သော စိတ်စေတသိက်တို့က ရှေးကဖြစ်နှင့်ပြီးသော ခန္ဓာကိုယ်ကို ရှင်သန်စေရန် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Post-nascence condition — later mental states sustaining the previously arisen body.",
      },
      {
        number: "၁၂",
        original: "အာသေဝနပစ္စယော (Āsevana-paccayo)",
        text: "အာသေဝနပစ္စည်း — စာအထပ်ထပ် ကျက်မှတ်သကဲ့သို့ အကြိမ်ကြိမ် လေ့ကျင့်ပွားများမှုဖြင့် အားကောင်းအောင် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Repetition condition — repeated practice strengthening mindfulness and skill.",
      },
      {
        number: "၁၃",
        original: "ကမ္မပစ္စယော (Kamma-paccayo)",
        text: "ကမ္မပစ္စည်း — မျိုးစေ့မှ အပင်ပေါက်သကဲ့သို့ စေတနာကံ (ကောင်းမှု/မကောင်းမှု) က အကျိုးတရားကို ဖြစ်စေသောအားဖြင့် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Karma (volitional action) condition — intentional deeds shaping future results.",
      },
      {
        number: "၁၄",
        original: "ဝိပါကပစ္စယော (Vipāka-paccayo)",
        text: "ဝိပါကပစ္စည်း — ကံ၏ အကျိုးဖြစ်သော ငြိမ်သက်သည့် ဝိပါက်စိတ်တို့က အချင်းချင်း ကျေးဇူးပြုခြင်း။",
        secondaryText: "Resultant condition — peaceful resultant mental states supporting one another.",
      },
      {
        number: "၁၅",
        original: "အာဟာရပစ္စယော (Āhāra-paccayo)",
        text: "အာဟာရပစ္စည်း — ရုပ်အာဟာရနှင့် နာမ်အာဟာရတို့က ခန္ဓာနှင့် စိတ်ကို ထောက်ပံ့ရှင်သန်စေသောအားဖြင့် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Nutriment condition — physical and mental nourishment sustaining life.",
      },
      {
        number: "၁၆",
        original: "ဣန္ဒြိယပစ္စယော (Indriya-paccayo)",
        text: "ဣန္ဒြိယပစ္စည်း — မိမိဆိုင်ရာ ကိစ္စ၌ အစိုးရသော ဣန္ဒြေ (သဒ္ဓါ၊ ဝီရိယ၊ သတိ၊ သမာဓိ၊ ပညာ စသည်) အဖြစ် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Faculty condition — controlling faculties such as faith, energy, mindfulness, and wisdom.",
      },
      {
        number: "၁၇",
        original: "ဈာနပစ္စယော (Jhāna-paccayo)",
        text: "ဈာနပစ္စည်း — အာရုံကို စူးစိုက်ရှုမှတ်သော ဈာန်အင်္ဂါတို့ဖြင့် စိတ်တည်ကြည်မှုကို ကျေးဇူးပြုခြင်း။",
        secondaryText: "Absorption (Jhana) condition — deep meditative focus sustaining mental clarity.",
      },
      {
        number: "၁၈",
        original: "မဂ္ဂပစ္စယော (Magga-paccayo)",
        text: "မဂ္ဂပစ္စည်း — မှန်ကန်သော လမ်းကြောင်း (မဂ္ဂင်ရှစ်ပါး) အဖြစ် နိဗ္ဗာန်နှင့် ငြိမ်းချမ်းမှုသို့ ပို့ဆောင်ကျေးဇူးပြုခြင်း။",
        secondaryText: "Path condition — ethical and mental factors leading along the path to liberation.",
      },
      {
        number: "၁၉",
        original: "သမ္ပယုတ္တပစ္စယော (Sampayutta-paccayo)",
        text: "သမ္ပယုတ္တပစ္စည်း — နို့နှင့် ရေ ရောနှောသကဲ့သို့ စိတ်နှင့် စေတသိက်တို့ တစ်သားတည်း ယှဉ်တွဲကျေးဇူးပြုခြင်း။",
        secondaryText: "Association condition — mind and mental factors blending harmoniously.",
      },
      {
        number: "၂၀",
        original: "ဝိပ္ပယုတ္တပစ္စယော (Vippayutta-paccayo)",
        text: "ဝိပ္ပယုတ္တပစ္စည်း — ရုပ်နှင့် နာမ်တို့သည် သဘာဝမတူဘဲ မရောနှောသော်လည်း အချင်းချင်း ကျေးဇူးပြုခြင်း။",
        secondaryText: "Dissociation condition — body and mind supporting each other despite distinct natures.",
      },
      {
        number: "၂၁",
        original: "အတ္ထိပစ္စယော (Atthi-paccayo)",
        text: "အတ္ထိပစ္စည်း — နေရောင်ခြည် ထင်ရှားရှိနေခိုက် အလင်းရသကဲ့သို့ ထင်ရှားရှိနေခြင်းဖြင့် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Presence condition — supporting through active presence.",
      },
      {
        number: "၂၂",
        original: "နတ္ထိပစ္စယော (Natthi-paccayo)",
        text: "နတ္ထိပစ္စည်း — ညအမှောင် ပျောက်ကွယ်မှ နံနက်အလင်း ပေါ်သကဲ့သို့ ရှေ့စိတ်ချုပ်ပျောက်သွားခြင်းဖြင့် နောက်စိတ်ဖြစ်ရန် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Absence condition — the passing of one state making room for the next.",
      },
      {
        number: "၂၃",
        original: "ဝိဂတပစ္စယော (Vigata-paccayo)",
        text: "ဝိဂတပစ္စည်း — ရှေ့တရား ကင်းကွာသွားခြင်းဖြင့် နောက်တရား ဖြစ်ပေါ်ခွင့်ရအောင် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Disappearance condition — departure of a prior state allowing a new one to arise.",
      },
      {
        number: "၂၄",
        original: "အဝိဂတပစ္စယော (Avigata-paccayo)",
        text: "အဝိဂတပစ္စည်း — သမုဒ္ဒရာရေသည် ငါးတို့အား မကင်းကွာဘဲ မှီခိုရာပေးသကဲ့သို့ မကင်းကွာဘဲ တည်ရှိနေခြင်းဖြင့် ကျေးဇူးပြုခြင်း။",
        secondaryText: "Non-disappearance condition — continuous presence sustaining dependent phenomena.",
      },
    ],
  },

  "mangala-sutta": {
    title: "မင်္ဂလသုတ် (မင်္ဂလာ ၃၈ ပါး)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English (38 Blessings)",
    source: "ခုဒ္ဒကနိကာယ် — သုတ္တနိပါတ် ၂.၄ (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "လူသားတို့ ဘဝတစ်သက်တာ ငြိမ်းချမ်းတိုးတက်စေရန် ပညာရှိနှင့် ပေါင်းသင်းခြင်း၊ မိဘကို လုပ်ကျွေးခြင်း၊ သည်းခံခြင်းနှင့် မေတ္တာထားခြင်း စသည့် မင်္ဂလာတရား (၃၈) ပါးကို ဟောကြားထားသော သုတ္တန်ဖြစ်သည်။",
    totalCount: 10,
    items: [
      {
        number: "၁",
        original: "အသေဝနာ စ ဗာလာနံ၊ ပဏ္ဍိတာနဉ္စ သေဝနာ။ ပူဇာ စ ပူဇနေယျာနံ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "လူမိုက်တို့ကို မမှီဝဲ မပေါင်းသင်းခြင်း၊ ပညာရှိတို့ကို မှီဝဲပေါင်းသင်းခြင်း၊ ပူဇော်ထိုက်သူတို့ကို ပူဇော်ခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Not associating with the foolish, associating with the wise, and honoring those worthy of honor—this is the highest blessing.",
      },
      {
        number: "၂",
        original: "ပတိရူပဒေသဝါသော စ၊ ပုဗ္ဗေ စ ကတပုညတာ။ အတ္တသမ္မာပဏိဓိ စ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "သင့်တင့်လျောက်ပတ်သော အရပ်၌ နေထိုင်ခြင်း၊ ရှေးကပြုခဲ့သော ကုသိုလ်ကောင်းမှုရှိခြင်း၊ မိမိကိုယ်ကို ကောင်းစွာ ထားရှိခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Living in a suitable place, having done meritorious deeds in the past, and setting oneself in the right direction—this is the highest blessing.",
      },
      {
        number: "၃",
        original: "ဗာဟုသစ္စဉ္စ သိပ္ပဉ္စ၊ ဝိနယော စ သုသိက္ခိတော။ သုဘာသိတာ စ ယာ ဝါစာ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "အကြားအမြင် ဗဟုသုတ များခြင်း၊ အတတ်ပညာ တတ်မြောက်ခြင်း၊ စည်းကမ်းဝိနည်းကို ကောင်းစွာ သင်ယူလိုက်နာခြင်း၊ ကောင်းသော စကားကို ပြောဆိုခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Vast learning, skill in craft, well-trained discipline, and well-spoken words—this is the highest blessing.",
      },
      {
        number: "၄",
        original: "မာတာပိတု ဥပဋ္ဌာနံ၊ ပုတ္တဒါရဿ သင်္ဂဟော။ အနာကုလာ စ ကမ္မန္တာ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "မိဘနှစ်ပါးကို လုပ်ကျွေးပြုစုခြင်း၊ သားမယားတို့ကို ချီးမြှောက်ထောက်ပံ့ခြင်း၊ အနှောင့်အယှက်မရှိ သန့်ရှင်းသော အလုပ်ကို လုပ်ကိုင်ခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Supporting mother and father, caring for partner and children, and peaceful livelihoods—this is the highest blessing.",
      },
      {
        number: "၅",
        original: "ဒါနဉ္စ ဓမ္မစရိယာ စ၊ ဉာတကာနဉ္စ သင်္ဂဟော။ အနဝဇ္ဇာနိ ကမ္မာနိ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "အလှူဒါန ပေးကမ်းခြင်း၊ တရားနှင့်အညီ ကျင့်ကြံခြင်း၊ ဆွေမျိုးတို့ကို ချီးမြှောက်ခြင်း၊ အပြစ်ကင်းသော အမှုတို့ကို ပြုလုပ်ခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Generosity, righteous living, helping relatives, and blameless actions—this is the highest blessing.",
      },
      {
        number: "၆",
        original: "အာရတီ ဝိရတီ ပါပါ၊ မဇ္ဇပါနာ စ သံယမော။ အပ္ပမာဒေါ စ ဓမ္မေသု၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "မကောင်းမှုမှ စိတ်ဖြင့်လည်းကောင်း၊ ကိုယ်နှုတ်ဖြင့်လည်းကောင်း ရှောင်ကြဉ်ခြင်း၊ မူးယစ်သေစာ သောက်စားမှုမှ စောင့်စည်းခြင်း၊ ကုသိုလ်တရားတို့၌ မမေ့လျော့ခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Abstaining from evil, refraining from intoxicants, and diligence in wholesome virtues—this is the highest blessing.",
      },
      {
        number: "၇",
        original: "ဂါရဝေါ စ နိဝါတော စ၊ သန္တုဋ္ဌိ စ ကတညုတာ။ ကာလေန ဓမ္မဿဝနံ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "ရိုသေထိုက်သူကို ရိုသေခြင်း၊ မာန်မာနချ၍ နှိမ့်ချခြင်း၊ ရောင့်ရဲတင်းတိမ်ခြင်း၊ သူတစ်ပါး၏ ကျေးဇူးကို သိတတ်ခြင်း၊ သင့်လျော်သောအခါ တရားနာယူခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Reverence, humility, contentment, gratitude, and timely listening to wisdom—this is the highest blessing.",
      },
      {
        number: "၈",
        original: "ခန္တီ စ သောဝစဿတာ၊ သမဏာနဉ္စ ဒဿနံ။ ကာလေန ဓမ္မသာကစ္ဆာ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "သည်းခံခြင်း၊ ဆုံးမစကားကို နာခံလွယ်ခြင်း၊ သူတော်ကောင်း ရဟန်းသံဃာတို့ကို ဖူးမြော်ခြင်း၊ သင့်လျော်သောအခါ တရားဆွေးနွေးခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Patience, openness to gentle guidance, seeing spiritual practitioners, and timely Dhamma dialogue—this is the highest blessing.",
      },
      {
        number: "၉",
        original: "တပေါ စ ဗြဟ္မစရိယဉ္စ၊ အရိယသစ္စာန ဒဿနံ။ နိဗ္ဗာနသစ္ဆိကိရိယာ စ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "ကိလေသာကို ခြိုးခြံစွာ စောင့်ထိန်းခြင်း၊ မြတ်သောအကျင့်ကို ကျင့်ခြင်း၊ အရိယသစ္စာလေးပါးကို သိမြင်ခြင်း၊ နိဗ္ဗာန်ကို မျက်မှောက်ပြုခြင်းသည် မြတ်သော မင်္ဂလာမည်၏။",
        secondaryText: "Self-restraint, noble conduct, insight into the Four Noble Truths, and realizing peace (Nibbana)—this is the highest blessing.",
      },
      {
        number: "၁၀",
        original: "ဖုဋ္ဌဿ လောကဓမ္မေဟိ၊ စိတ္တံ ယဿ န ကမ္ပတိ။ အသောကံ ဝိရဇံ ခေမံ၊ ဧတံ မင်္ဂလမုတ္တမံ။",
        text: "လောကဓံတရား ရှစ်ပါးနှင့် တွေ့ကြုံသော်လည်း စိတ်မတုန်လှုပ်ခြင်း၊ စိုးရိမ်မှုကင်းခြင်း၊ ကိလေသာမြူကင်းခြင်း၊ ဘေးကင်းအေးချမ်းခြင်းသည် အမြတ်ဆုံး မင်္ဂလာမည်၏။",
        secondaryText: "A mind unshaken by the ups and downs of life, sorrowless, stainless, and secure—this is the highest blessing.",
      },
    ],
  },

  "ratana-sutta": {
    title: "ရတနသုတ် (ပရိတ်ကြီး — အဓိကဂါထာများ)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English (Jewel Discourse)",
    source: "ခုဒ္ဒကနိကာယ် — သုတ္တနိပါတ် ၂.၁ (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "ဝေသာလီပြည်၌ ကပ်ဘေးကြီးများ ငြိမ်းအေးစေရန် ဘုရား၊ တရား၊ သံဃာ ရတနာသုံးပါး၏ ဂုဏ်ကျေးဇူးဖြင့် သတ္တဝါအားလုံး ဘေးကင်းချမ်းသာစေရန် မေတ္တာပို့သ ဟောကြားထားသော သုတ္တန်ဖြစ်သည်။",
    totalCount: 5,
    items: [
      {
        number: "၁",
        original: "ယာနီဓ ဘူတာနိ သမာဂတာနိ၊ ဘုမ္မာနိ ဝါ ယာနိ ဝ အန္တလိက္ခေ။ သဗ္ဗေဝ ဘူတာ သုမနာ ဘဝန္တု၊ အထောပိ သက္ကစ္စ သုဏန္တု ဘာသိတံ။",
        text: "မြေပြင်၌လည်းကောင်း၊ ကောင်းကင်၌လည်းကောင်း စုဝေးရောက်ရှိနေကြကုန်သော နတ်ဗြဟ္မာ သတ္တဝါအားလုံးတို့သည် ဝမ်းမြောက်ကြည်လင်သော စိတ်ရှိကြပါစေကုန်၊ မြတ်စွာဘုရား၏ တရားစကားကို ရိုသေစွာ နာယူကြပါစေကုန်။",
        secondaryText: "Whatever beings are assembled here, on earth or in the sky—may all beings be happy-hearted and listen attentively to these words.",
      },
      {
        number: "၂",
        original: "တသ္မာ ဟိ ဘူတာ နိသာမေထ သဗ္ဗေ၊ မေတ္တံ ကရောထ မာနုသိယာ ပဇာယ။",
        text: "ထို့ကြောင့် သတ္တဝါအားလုံးတို့သည် နားစိုက်ထောင်၍ လူသားသတ္တဝါအပေါင်းအပေါ်၌ မေတ္တာစိတ်ကို ပွားများကြပါကုန်လော့။",
        secondaryText: "Therefore, all beings, pay heed: radiate loving-kindness toward the human race.",
      },
      {
        number: "၃",
        original: "ယံ ကိဉ္စိ ဝိတ္တံ ဣဓ ဝါ ဟုရံ ဝါ၊ သဂ္ဂေသု ဝါ ယံ ရတနံ ပဏီတံ။ န နော သမံ အတ္ထိ တထာဂတေန၊ ဣဒမ္ပိ ဗုဒ္ဓေ ရတနံ ပဏီတံ။ ဧတေန သစ္စေန သုဝတ္ထိ ဟောတု။",
        text: "ဤလောက၌လည်းကောင်း၊ အခြားလောက၌လည်းကောင်း၊ နတ်ပြည်တို့၌လည်းကောင်း မြတ်သော ရတနာဟူသမျှသည် မြတ်စွာဘုရားနှင့် တူမျှသည်မရှိ။ ဤမှန်သော သစ္စာစကားကြောင့် သတ္တဝါအားလုံး ချမ်းသာကြပါစေ။",
        secondaryText: "Whatever treasure exists in this world or beyond cannot equal the Awakened One. By this truth, may there be well-being.",
      },
      {
        number: "၄",
        original: "ခယံ ဝိရာဂံ အမတံ ပဏီတံ၊ ယဒဇ္ဈဂါ သကျမုနီ သမာဟိတော။ ဣဒမ္ပိ ဓမ္မေ ရတနံ ပဏီတံ။ ဧတေန သစ္စေန သုဝတ္ထိ ဟောတု။",
        text: "ကိလေသာကုန်ရာ၊ တပ်မက်မှုကင်းရာ၊ မသေရာ မြတ်သော နိဗ္ဗာန်တရားတော်သည် အမြတ်ဆုံး ရတနာဖြစ်ပေ၏။ ဤမှန်သော သစ္စာစကားကြောင့် သတ္တဝါအားလုံး ချမ်းသာကြပါစေ။",
        secondaryText: "The peace free from passion and death realized by the Sage is the supreme jewel in the Dhamma. By this truth, may there be well-being.",
      },
      {
        number: "၅",
        original: "ယေ ပုဂ္ဂလာ အဋ္ဌ သတံ ပသတ္ထာ၊ စတ္တာရိ ဧတာနိ ယုဂါနိ ဟောန္တိ။ ဣဒမ္ပိ သံဃေ ရတနံ ပဏီတံ။ ဧတေန သစ္စေန သုဝတ္ထိ ဟောတု။",
        text: "သူတော်ကောင်းတို့ ချီးမွမ်းအပ်သော အရိယာပုဂ္ဂိုလ်ရှစ်ဦး (သံဃာတော်) သည် အမြတ်ဆုံး ရတနာဖြစ်ပေ၏။ ဤမှန်သော သစ္စာစကားကြောင့် သတ္တဝါအားလုံး ချမ်းသာကြပါစေ။",
        secondaryText: "The noble community praised by the wise is the supreme jewel in the Sangha. By this truth, may there be well-being.",
      },
    ],
  },

  "khandha-sutta": {
    title: "ခန္ဓသုတ် (ပရိတ်ကြီး — မေတ္တာဘေးကင်းရေး)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English",
    source: "အင်္ဂုတ္တရနိကာယ် — ပရိတ်ကြီး ၁၁ သုတ်",
    summaryMy:
      "မြွေနှင့် အဆိပ်ရှိသော သတ္တဝါများအပါအဝင် သက်ရှိသတ္တဝါအားလုံးအပေါ် မေတ္တာစိတ်ထား၍ အချင်းချင်း မထိခိုက်စေဘဲ ဘေးကင်းစွာ အတူနေထိုင်နိုင်ရန် ရွတ်ဖတ်သော ပရိတ်သုတ်ဖြစ်သည်။",
    totalCount: 3,
    items: [
      {
        number: "၁",
        original: "ဝိရူပက္ခေဟိ မေ မေတ္တံ၊ မေတ္တံ ဧရာပထေဟိ မေ။ ဆဗျာပုတ္တေဟိ မေ မေတ္တံ၊ မေတ္တံ ကဏှာဂေါတမကေဟိ စ။",
        text: "နဂါးမင်းမျိုးအပေါင်းတို့နှင့် ငါ၏ မေတ္တာစိတ်သည် ယှဉ်တွဲတည်ရှိပါစေ။ အချင်းချင်း ချစ်ခင်ငြိမ်းချမ်းကြပါစေ။",
        secondaryText: "May my loving-kindness extend to all royal serpent lineages and every creature of the earth.",
      },
      {
        number: "၂",
        original: "အပါဒကေဟိ မေ မေတ္တံ၊ မေတ္တံ ဒွိပါဒကေဟိ မေ။ စတုပ္ပဒေဟိ မေ မေတ္တံ၊ မေတ္တံ ဗဟုပ္ပဒေဟိ မေ။",
        text: "အခြေမရှိသော သတ္တဝါ၊ အခြေနှစ်ချောင်းရှိသော သတ္တဝါ၊ အခြေလေးချောင်းရှိသော သတ္တဝါ၊ အခြေများစွာရှိသော သတ္တဝါအားလုံးတို့အပေါ်၌ ငါ၏ မေတ္တာစိတ် တည်ရှိပါစေ။",
        secondaryText: "May I have goodwill for footless beings, two-footed beings, four-footed beings, and many-footed beings.",
      },
      {
        number: "၃",
        original: "သဗ္ဗေ သတ္တာ သဗ္ဗေ ပါဏာ၊ သဗ္ဗေ ဘူတာ စ ကေဝလာ။ သဗ္ဗေ ဘဒြာနိ ပဿန္တု၊ မာ ကိဉ္စိ ပါပမာဂမာ။",
        text: "သတ္တဝါအားလုံးတို့သည် ကောင်းမြတ်သော အာရုံတို့ကိုသာ မြင်တွေ့ကြပါစေ၊ မည်သူတစ်ဦးတစ်ယောက်ထံသို့မျှ မကောင်းသော ဆင်းရဲဘေးဒုက္ခ မကျရောက်ပါစေနှင့်။",
        secondaryText: "May all living creatures see only what is auspicious; may no harm come to any being.",
      },
    ],
  },

  "mora-sutta": {
    title: "မောရသုတ် (ပရိတ်ကြီး — နံနက်/ည ဘေးကင်းရေး)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English",
    source: "ခုဒ္ဒကနိကာယ် — ဇာတက (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "နေထွက်ချိန်နှင့် နေဝင်ချိန်တို့တွင် ဘုရားရှင်တို့၏ ဂုဏ်တော်ကို ဦးညွှတ်ပူဇော်၍ နေ့ညမပြတ် ဘေးကင်းလုံခြုံစေရန် ရွတ်ဖတ်သော ပရိတ်သုတ်ဖြစ်သည်။",
    totalCount: 2,
    items: [
      {
        number: "၁",
        original: "ဥဒေတယံ စက္ခုမာ ဧကရာဇာ၊ ဟရိဿဝဏ္ဏော ပထဝိပ္ပဘာသော။ တံ တံ နမဿာမိ ဟရိဿဝဏ္ဏံ ပထဝိပ္ပဘာသံ၊ တယာဇ္ဇ ဂုတ္တာ ဝိဟရေမု ဒိဝသံ။",
        text: "မြေပြင်ကို ထွန်းလင်းစေလျက် ထွက်ပေါ်လာသော နေမင်းကို ရှိခိုးပါ၏။ ထိုအလင်းရောင်ကဲ့သို့ စောင့်ရှောက်မှုဖြင့် ယနေ့တစ်နေ့တာလုံး ဘေးကင်းစွာ နေနိုင်ကြပါစေ။",
        secondaryText: "Rising in golden splendor to illuminate the earth—protected in calm awareness, may we pass this day in safety.",
      },
      {
        number: "၂",
        original: "ယေ ဗြာဟ္မဏာ ဝေဒဂူ သဗ္ဗဓမ္မေ၊ တေ မေ နမော တေ စ မံ ပါလယန္တု။ နမတ္ထု ဗုဒ္ဓါနံ နမတ္ထု ဗောဓိယာ၊ နမော ဝိမုတ္တာနံ နမော ဝိမုတ္တိယာ။",
        text: "တရားအားလုံးကို သိမြင်တော်မူသော ဘုရားရှင်တို့အား ရှိခိုးပါ၏။ သဗ္ဗညုတဉာဏ်တော်နှင့် ကိလေသာမှ လွတ်မြောက်ပြီးသော အရိယာတို့အား ရှိခိုးပါ၏။",
        secondaryText: "Homage to the Awakened Ones and to Awakening itself; homage to the liberated and to liberation.",
      },
    ],
  },

  "vatta-sutta": {
    title: "ဝဋ္ဋသုတ် (ပရိတ်ကြီး — သစ္စာအဓိဋ္ဌာန်)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English",
    source: "ခုဒ္ဒကနိကာယ် — စရိယာပိဋကတ် (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "ဘုရားလောင်း ငုံးငယ်ဘဝက တောမီးဘေးမှ လွတ်မြောက်စေရန် သီလနှင့် သစ္စာတရားကို တိုင်တည်ခဲ့သော သစ္စာအဓိဋ္ဌာန် ပရိတ်သုတ်ဖြစ်သည်။",
    totalCount: 2,
    items: [
      {
        number: "၁",
        original: "အတ္ထိ လောကေ သီလဂုဏော၊ သစ္စံ သောစေယျ နုဒ္ဒယာ။ တေန သစ္စေန ကာဟာမိ၊ သစ္စကိရိယ မုတ္တမံ။",
        text: "လောက၌ သီလဂုဏ်၊ သစ္စာတရား၊ စင်ကြယ်မှုနှင့် သနားကြင်နာမှု ကရုဏာတရားတို့ အမှန်တကယ် ရှိကုန်၏။ ထိုမှန်သော သစ္စာစကားဖြင့် မြတ်သော သစ္စာအဓိဋ္ဌာန်ကို ပြုပါ၏။",
        secondaryText: "In this world there exist virtue, truth, purity, and compassion. By this truth, I make a solemn vow of peace.",
      },
      {
        number: "၂",
        original: "သန္တိ ပက္ခာ အပတနာ၊ သန္တိ ပါဒါ အဝဉ္စနာ။ မာတာ ပိတာ စ နိက္ခန္တာ၊ ဇာတဝေဒ ပဋိက္ကမ။",
        text: "အတောင်များရှိသော်လည်း မပျံနိုင်သေး၊ ခြေများရှိသော်လည်း မသွားနိုင်သေး၊ မိဘများလည်း ထွက်သွားကြပြီ။ အို မီးဘေးအန္တရာယ်အပေါင်းတို့ ငြိမ်းအေးဖယ်ခွာသွားကြပါစေ။",
        secondaryText: "With wings yet unable to fly and feet yet unable to walk—by the power of truth and compassion, may danger recede.",
      },
    ],
  },

  "dhajagga-sutta": {
    title: "ဓဇဂ္ဂသုတ် (ပရိတ်ကြီး — ကြောက်ရွံ့မှု ကင်းစေရေး)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English",
    source: "သံယုတ္တနိကာယ် — SN 11.3 (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "ကြောက်ရွံ့ထိတ်လန့်မှု ဖြစ်ပေါ်လာသည့်အခါ ဘုရား၊ တရား၊ သံဃာ ရတနာသုံးပါး၏ ဂုဏ်တော်များကို အောက်မေ့သတိရခြင်းဖြင့် စိတ်တည်ငြိမ်ရဲရင့်မှု ရရှိစေရန် ဟောကြားထားသည်။",
    totalCount: 3,
    items: [
      {
        number: "၁",
        original: "ဣတိပိ သော ဘဂဝါ အရဟံ သမ္မာသမ္ဗုဒ္ဓေါ ဝိဇ္ဇာစရဏသမ္ပန္နော သုဂတော လောကဝိဒူ အနုတ္တရော ပုရိသဒမ္မသာရထိ သတ္ထာ ဒေဝမနုဿာနံ ဗုဒ္ဓေါ ဘဂဝါတိ။",
        text: "ဘုရားဂုဏ်တော် ၉ ပါး — မြတ်စွာဘုရားသည် ကိလေသာကင်းစင်၍ အလုံးစုံသော တရားကို ကိုယ်တိုင်သိမြင်တော်မူသော နတ်လူတို့၏ ဆရာဖြစ်တော်မူ၏။",
        secondaryText: "Recollection of the Buddha: worthy, fully awakened, endowed with wisdom and conduct, teacher of all.",
      },
      {
        number: "၂",
        original: "သွာက္ခာတော ဘဂဝတာ ဓမ္မော သန္ဒိဋ္ဌိကော အကာလိကော ဧဟိပဿိကော ဩပနေယျိကော ပစ္စတ္တံ ဝေဒိတဗ္ဗော ဝိညူဟီတိ။",
        text: "တရားဂုဏ်တော် ၆ ပါး — မြတ်စွာဘုရား ဟောကြားတော်မူသော တရားတော်သည် ကိုယ်တိုင်လက်တွေ့ သိမြင်နိုင်၍ အချိန်မရွေး အကျိုးပေးသော တရားဖြစ်၏။",
        secondaryText: "Recollection of the Dhamma: well-expounded, directly visible, timeless, inviting inspection, experienced by the wise.",
      },
      {
        number: "၃",
        original: "သုပ္ပဋိပန္နော ဘဂဝတော သာဝကသံဃော ဥဇုပ္ပဋိပန္နော... ဉာယပ္ပဋိပန္နော... သာမီစိပ္ပဋိပန္နော...",
        text: "သံဃာ့ဂုဏ်တော် ၉ ပါး — မြတ်စွာဘုရား၏ တပည့်သား သံဃာတော်သည် ကောင်းစွာ၊ ဖြောင့်မတ်စွာ၊ မှန်ကန်စွာ ကျင့်ကြံတော်မူကြကုန်၏။",
        secondaryText: "Recollection of the Sangha: practicing well, uprightly, wisely, and harmoniously.",
      },
    ],
  },

  "atanatiya-sutta": {
    title: "အာဋာနာဋိယသုတ် (ပရိတ်ကြီး ၈ — ဘုရားရှင် ၇ ဆူ ရှိခိုးဂါထာ)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English (DN 32)",
    source: "ဒီဃနိကာယ် — DN 32 (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "ဝိပဿီ၊ သိခီ၊ ဝေဿဘူ၊ ကကုသန်၊ ကောဏာဂုံ၊ ကဿပ၊ ဂေါတမ ဟူသော ဘုရားရှင် (၇) ဆူအား ရိုသေစွာ ရှိခိုးပူဇော်၍ နတ်မင်းကြီး (၄) ပါးတို့၏ စောင့်ရှောက်မှုဖြင့် ဘေးကင်းငြိမ်းချမ်းစေရန် ရွတ်ဖတ်သော ပရိတ်သုတ်ဖြစ်သည်။",
    totalCount: 4,
    items: [
      {
        number: "၁",
        original: "ဝိပဿိဿ စ နမတ္ထု၊ စက္ခုမန္တဿ သိရီမတော။ သိခိဿပိ စ နမတ္ထု၊ သဗ္ဗဘူတာနုကမ္ပိနော။",
        text: "ဉာဏ်မျက်စိနှင့် ကျက်သရေတော် ပြည့်စုံတော်မူသော ဝိပဿီမြတ်စွာဘုရားအား ရှိခိုးပါ၏။ သတ္တဝါအားလုံးကို သနားကြင်နာတော်မူသော သိခီမြတ်စွာဘုရားအား ရှိခိုးပါ၏။",
        secondaryText: "Homage to Vipassi Buddha, radiant with wisdom; homage to Sikhi Buddha, compassionate toward all beings.",
      },
      {
        number: "၂",
        original: "ဝေဿဘုဿ စ နမတ္ထု၊ နှာတကဿ တပဿိနော။ နမတ္ထု ကကုသန္ဓဿ၊ မာရသေနာပမဒ္ဒိနော။",
        text: "ကိလေသာကို ဆေးကြောတော်မူပြီးသော ဝေဿဘူမြတ်စွာဘုရားအား ရှိခိုးပါ၏။ မာရ်စစ်သည်ကို အောင်မြင်တော်မူသော ကကုသန်မြတ်စွာဘုရားအား ရှိခိုးပါ၏။",
        secondaryText: "Homage to Vessabhu Buddha, purified and serene; homage to Kakusandha Buddha, victor over Mara's forces.",
      },
      {
        number: "၃",
        original: "ကောဏာဂမနဿ နမတ္ထု၊ ဗြာဟ္မဏဿ ဝုသီမတော။ ကဿပဿ စ နမတ္ထု၊ ဝိပ္ပမုတ္တဿ သဗ္ဗဓိ။",
        text: "မကောင်းမှုကို ပယ်စွန့်ပြီးသော ကောဏာဂုံမြတ်စွာဘုရားအား ရှိခိုးပါ၏။ အလုံးစုံသော ကိလေသာတို့မှ လွတ်မြောက်တော်မူသော ကဿပမြတ်စွာဘုရားအား ရှိခိုးပါ၏။",
        secondaryText: "Homage to Konagamana Buddha, accomplished in virtue; homage to Kassapa Buddha, freed from every bond.",
      },
      {
        number: "၄",
        original: "အင်္ဂီရသဿ နမတ္ထု၊ သကျပုတ္တဿ သိရီမတော။ ယော ဣမံ ဓမ္မံ ဒေသေသိ၊ သဗ္ဗဒုက္ခာပနူဒနံ။",
        text: "ဆင်းရဲဒုက္ခအားလုံးကို ပယ်ဖျောက်နိုင်သည့် ဤတရားတော်ကို ဟောကြားတော်မူသော ကျက်သရေတော်နှင့် ပြည့်စုံသည့် ဂေါတမမြတ်စွာဘုရားအား ရှိခိုးပါ၏။",
        secondaryText: "Homage to Gotama Buddha, the luminous sage of the Sakyas, who taught the Dhamma that dispels all suffering.",
      },
    ],
  },

  "angulimala-sutta": {
    title: "အင်္ဂုလိမာလသုတ် (ပရိတ်ကြီး ၉ — မေတ္တာသစ္စာ)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English (MN 86)",
    source: "မဇ္ဈိမနိကာယ် — MN 86 (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "အရှင်အင်္ဂုလိမာလ မထေရ်မြတ်က အရိယာဇာတ်၌ ဖြစ်ပြီးနောက် မည်သည့်သတ္တဝါကိုမျှ မညှဉ်းဆဲခဲ့သော မှန်ကန်သည့် သစ္စာစကားဖြင့် သတ္တဝါများ ဘေးကင်းချမ်းသာစေရန် မေတ္တာပို့သ ရွတ်ဆိုခဲ့သော ပရိတ်သုတ်ဖြစ်သည်။",
    totalCount: 2,
    items: [
      {
        number: "၁",
        original: "ယတောဟံ ဘဂိနိ အရိယာယ ဇာတိယာ ဇာတော၊ နာဘိဇာနာမိ သဉ္စိစ္စ ပါဏံ ဇီဝိတာ ဝေါရောပေတာ။",
        text: "နှမ... ငါသည် မြတ်သော အရိယာအဖြစ်သို့ ရောက်ရှိသည့်အချိန်မှစ၍ မည်သည့်သက်ရှိသတ္တဝါကိုမျှ စေတနာဖြင့် အသက်သတ်ဖြတ်ခြင်း မပြုခဲ့ဖူးပါ။",
        secondaryText: "Sister, since I was born into the noble birth, I do not recall ever intentionally depriving any living being of life.",
      },
      {
        number: "၂",
        original: "တေန သစ္စေန သောတ္ထိ တေ ဟောတု၊ သောတ္ထိ ဂဗ္ဘဿ။",
        text: "ထိုမှန်သော သစ္စာစကားကြောင့် သင်သည် ဘေးကင်းချမ်းသာပါစေ၊ သင်၏ ရင်သွေးငယ်သည်လည်း ဘေးကင်းချမ်းသာပါစေ။",
        secondaryText: "By the power of this truth, may there be safety and well-being for you, and safety for the child.",
      },
    ],
  },

  "bojjhanga-sutta": {
    title: "ဗောဇ္ဈင်္ဂသုတ် (ပရိတ်ကြီး — ကျန်းမာငြိမ်းချမ်းရေး)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English (7 Factors of Awakening)",
    source: "သံယုတ္တနိကာယ် — ပရိတ်ကြီး ၁၁ သုတ်",
    summaryMy:
      "သတိ၊ ဓမ္မဝိစယ၊ ဝီရိယ၊ ပီတိ၊ ပဿဒ္ဓိ၊ သမာဓိ၊ ဥပေက္ခာ ဟူသော ဗောဇ္ဈင် ၇ ပါးကို ပွားများအောက်မေ့ခြင်းဖြင့် ကိုယ်စိတ်ကျန်းမာ ချမ်းသာစေရန် ရွတ်ဖတ်သော သုတ္တန်ဖြစ်သည်။",
    totalCount: 2,
    items: [
      {
        number: "၁",
        original: "သတိ သမ္ဗောဇ္ဈင်္ဂေါ၊ ဓမ္မဝိစယ သမ္ဗောဇ္ဈင်္ဂေါ၊ ဝီရိယ သမ္ဗောဇ္ဈင်္ဂေါ၊ ပီတိ သမ္ဗောဇ္ဈင်္ဂေါ၊ ပဿဒ္ဓိ သမ္ဗောဇ္ဈင်္ဂေါ၊ သမာဓိ သမ္ဗောဇ္ဈင်္ဂေါ၊ ဥပေက္ခာ သမ္ဗောဇ္ဈင်္ဂေါ။",
        text: "ဗောဇ္ဈင် ၇ ပါး — သတိရှိခြင်း၊ တရားသဘောကို စူးစမ်းဆင်ခြင်ခြင်း၊ လုံ့လဝီရိယ၊ ဝမ်းမြောက်ပီတိ၊ ကိုယ်စိတ်ငြိမ်းအေးခြင်း၊ စိတ်တည်ကြည်ခြင်းနှင့် လျစ်လျူရှု တည်ငြိမ်ခြင်း (ဥပေက္ခာ) တို့ဖြစ်သည်။",
        secondaryText: "The Seven Factors of Awakening: mindfulness, investigation, energy, joy, tranquility, concentration, and equanimity.",
      },
      {
        number: "၂",
        original: "ဧတေန သစ္စဝဇ္ဇေန၊ သောတ္ထိ တေ ဟောတု သဗ္ဗဒါ။",
        text: "ဤမှန်ကန်သော သစ္စာစကားကြောင့် သင်တို့အားလုံး အခါခပ်သိမ်း ကိုယ်စိတ်နှစ်ဖြာ ကျန်းမာချမ်းသာကြပါစေ။",
        secondaryText: "By the power of this truth, may health, safety, and well-being be with you always.",
      },
    ],
  },

  "pubbanha-sutta": {
    title: "ပုဗ္ဗဏှသုတ် (ပရိတ်ကြီး — မင်္ဂလာအချိန်ကောင်း)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English",
    source: "အင်္ဂုတ္တရနိကာယ် — AN 3.155 (ပရိတ်ကြီး ၁၁ သုတ်)",
    summaryMy:
      "ကောင်းသော ကာယကံ၊ ဝစီကံ၊ မနောကံတို့ကို ပြုကျင့်နေသော နံနက်၊ နေ့လယ်၊ ညနေ အချိန်တိုင်းသည်သာ အကောင်းဆုံး မင်္ဂလာအချိန်၊ အကောင်းဆုံး နက္ခတ်ဖြစ်ကြောင်း ဟောကြားထားသည်။",
    totalCount: 2,
    items: [
      {
        number: "၁",
        original: "သုနက္ခတ္တံ သုမင်္ဂလံ၊ သုပ္ပဘာတံ သုဟုဋ္ဌိတံ။ သုခဏော သုမုဟုတ္တော စ၊ သုယိဋ္ဌံ ဗြဟ္မစာရိသု။",
        text: "ကောင်းမှုကုသိုလ် ပြုကျင့်နေသော အချိန်သည်သာ နက္ခတ်ကောင်း၊ မင်္ဂလာကောင်း၊ နံနက်ခင်းကောင်း၊ အချိန်အခါကောင်း ဖြစ်ပေ၏။",
        secondaryText: "A good star, a good blessing, a good dawn, and a good moment belong to those who practice wholesome deeds.",
      },
      {
        number: "၂",
        original: "ပဒက္ခိဏံ ကာယကမ္မံ၊ ဝါစာကမ္မံ ပဒက္ခိဏံ။ ပဒက္ခိဏံ မနောကမ္မံ၊ ပဏီဓိ တေ ပဒက္ခိဏေ။",
        text: "ကောင်းမြတ်သော ကိုယ်အမူအရာ၊ နှုတ်အမူအရာ၊ စိတ်အမူအရာနှင့် ကောင်းသော ဆန္ဒတို့ကို ပြုကျင့်သူတို့သည် ချမ်းသာတိုးတက်ခြင်းကိုသာ ရရှိကြပေ၏။",
        secondaryText: "Righteous actions of body, speech, mind, and noble aspiration bring lasting harmony and well-being.",
      },
    ],
  },

  "mahasamaya-sutta": {
    title: "မဟာသမယသုတ် (Mahasamaya Sutta — DN 20)",
    subtitle: "Pali (Myanmar Script) • Burmese Translation • English (The Great Assembly)",
    source: "ဒီဃနိကာယ် — မဟာဝဂ္ဂပါဠိ (DN 20)",
    summaryMy:
      "ကပိလဝတ်ပြည် မဟာဝုန်တောကြီး၌ ရဟန္တာ ၅၀၀ နှင့်အတူ သီတင်းသုံးနေတော်မူသော မြတ်စွာဘုရားရှင်ထံ စကြဝဠာတစ်သောင်းမှ နတ်ဗြဟ္မာအပေါင်းတို့ စုဝေးဖူးမြော်ကြသည့် ငြိမ်းချမ်းရေးနှင့် ညီညွတ်ရေးဆိုင်ရာ အထင်ရှားဆုံး သုတ္တန်ကြီးဖြစ်သည်။",
    totalCount: 6,
    items: [
      {
        number: "၁",
        original: "ဧဝံ မေ သုတံ — ဧကံ သမယံ ဘဂဝါ သက္ကေသု ဝိဟရတိ ကပိလဝတ္ထုသ္မိံ မဟာဝနေ မဟတာ ဘိက္ခုသံဃေန သဒ္ဓိံ ပဉ္စမတ္တေဟိ ဘိက္ခုသတေဟိ သဗ္ဗေဟေဝ အရဟန္တေဟိ။",
        text: "အကျွန်ုပ် ဤသို့ ကြားနာခဲ့ရပါသည် — အခါတစ်ပါး၌ မြတ်စွာဘုရားသည် သကျတိုင်း ကပိလဝတ်ပြည် မဟာဝုန်တောကြီး၌ အားလုံး ရဟန္တာချည်းဖြစ်ကုန်သော ရဟန်းငါးရာခန့် ပါဝင်သည့် ကြီးမားသော သံဃာ့အဖွဲ့နှင့်အတူ သီတင်းသုံးနေတော်မူ၏။",
        secondaryText: "Thus have I heard: At one time the Blessed One was staying in the Great Forest near Kapilavatthu with a great gathering of five hundred monks, all of them arahants.",
      },
      {
        number: "၂",
        original: "မဟာသမယော ပဝနသ္မိံ၊ ဒေဝကာယာ သမာဂတာ။ အာဂတမှ ဣမံ ဓမ္မသမယံ၊ ဒက္ခိတာယေ အပရာဇိတသံဃံ။",
        text: "မဟာဝုန်တောကြီးအတွင်း၌ ကြီးမားသော အစည်းအဝေးကြီး ဖြစ်ပေါ်နေ၏၊ နတ်ဗြဟ္မာအပေါင်းတို့ စုဝေးရောက်ရှိလာကြကုန်၏။ မည်သူမျှ မအောင်မြင်နိုင်သော ဤသံဃာတော်အပေါင်းကို ဖူးမြော်ရန် ဤတရားအစည်းအဝေးသို့ ငါတို့ ရောက်ရှိလာကြပါကုန်၏။",
        secondaryText: "A great assembly has gathered in the forest; hosts of devas have come together to behold this unconquerable community of peace.",
      },
      {
        number: "၃",
        original: "တတြ ခေါ ဘိက္ခဝေ ဘဂဝါ ဘိက္ခူ အာမန္တေသိ — ယေဘုယျေန ဘိက္ခဝေ ဒသသု လောကဓာတူသု ဒေဝတာ သန္နိပတိတာ ဟောန္တိ တထာဂတံ ဒဿနာယ ဘိက္ခုသံဃဉ္စ။",
        text: "ရဟန်းတို့... စကြဝဠာလောကဓာတ် တစ်သောင်းမှ နတ်ဗြဟ္မာအပေါင်းတို့သည် မြတ်စွာဘုရားနှင့် ရဟန်းသံဃာတော်ကို ဖူးမြော်ရန် ဤနေရာ၌ စုဝေးရောက်ရှိနေကြကုန်၏။",
        secondaryText: "Monks, beings from ten thousand world-systems have assembled here in harmony to see the Tathagata and the Sangha.",
      },
      {
        number: "၄",
        original: "သဗ္ဗေ ဝိတက္ကာ ဝူပသန္တာ၊ မေတ္တစိတ္တေန သမာဂတာ။ ဘုမ္မာ စ အန္တလိက္ခာ စ၊ ဒေဝါ ဗြဟ္မာ စ သဗ္ဗသော။",
        text: "မြေပြင်နေနတ်၊ ကောင်းကင်နေနတ်နှင့် ဗြဟ္မာအပေါင်းတို့သည် ကြမ်းတမ်းသော အကြံအစည်များ ငြိမ်းအေးလျက် မေတ္တာစိတ်ဖြင့် ငြိမ်းချမ်းစွာ စုဝေးရောက်ရှိလာကြကုန်၏။",
        secondaryText: "Earth-dwelling spirits, sky devas, and brahmas alike gather with restless thoughts stilled, united in a spirit of loving-kindness.",
      },
      {
        number: "၅",
        original: "ယေ ကေစိ ဗုဒ္ဓံ သရဏံ ဂတာသေ၊ န တေ ဂမိဿန္တိ အပါယဘူမိံ။ ပဟာယ မာနုသံ ဒေဟံ၊ ဒေဝကာယံ ပရိပူရေဿန္တိ။",
        text: "မြတ်စွာဘုရားကို ကိုးကွယ်ဆည်းကပ်ကြကုန်သော သူတို့သည် အပါယ်ဘုံသို့ မလားရောက်ကြကုန်။ လူ့ခန္ဓာကို စွန့်ပယ်ပြီးနောက် ကောင်းမြတ်သော သုဂတိဘုံသို့ ရောက်ရှိကြကုန်၏။",
        secondaryText: "Those who take refuge in Awakening and walk in virtue will not fall into realms of woe, but attain states of peace and brightness.",
      },
      {
        number: "၆",
        original: "သဗ္ဗေ သတ္တာ သုခိတာ ဟောန္တု၊ အဝေရာ အဗျာပဇ္ဇာ အနီဃာ သုခီ အတ္တာနံ ပရိဟရန္တု။",
        text: "မဟာသမယသုတ် နိဂုံးမေတ္တာ — စကြဝဠာအတွင်းရှိ သတ္တဝါအားလုံးတို့သည် ရန်ငြိုးကင်း၍ ကိုယ်စိတ်နှစ်ဖြာ ငြိမ်းချမ်းသာယာကြပါစေကုန်သတည်း။",
        secondaryText: "Closing Blessing of Mahasamaya: May all beings across every realm live free from enmity, free from distress, and abide in lasting peace.",
      },
    ],
  },
};
