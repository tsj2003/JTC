import { hindiLandings } from "@/lib/hindi-landings";
import { landings } from "@/lib/landings";

type SearchTarget = {
  slug: string;
  sectionId?: string;
  terms: string[];
};

const winterApplianceTerms = ["winter appliance", "winter appliances", "सर्दियों के उपकरण", "सर्दी का सामान"];
const roomHeaterTerms = [
  "bajaj room heater", "room heater", "room heaters", "room blower", "room blower heater",
  "blower heater", "blower heaters", "fan heater", "fan heaters", "heater blower",
  "रूम हीटर", "बजाज रूम हीटर", "कमरे का हीटर", "रूम ब्लोअर", "ब्लोअर हीटर", "हीटर ब्लोअर", "फैन हीटर",
];
const immersionRodTerms = [
  "immersion rod", "immersion rods", "immersion heater", "immersion heater rod", "immersion water heater",
  "immersion heating rod", "immersion rod water heater", "water heater immersion rod", "water heater with immersion rod",
  "water heating rod", "water heating rods", "water heater rod", "water heater rods", "water heater heating rod",
  "rod water heater", "heating rod", "heater rod", "hot water rod", "bucket water heater",
  "इमर्शन रॉड", "इमर्शन राड", "इमर्शन हीटर", "पानी की रॉड", "पानी गरम करने की रॉड", "पानी गर्म करने की रॉड",
  "पानी गरम करने की राड", "पानी गर्म करने की राड", "पानी गरम करने वाली रॉड", "पानी गर्म करने वाली रॉड",
  "वॉटर हीटर रॉड", "वाटर हीटर रॉड", "water heater रॉड", "वॉटर हीटर rod",
  "pani garam karne ki rod", "pani garm karne ki rod",
];
const geyserTerms = [
  "geyser", "geysers", "gyser", "gysers", "water heater", "water heaters", "instant geyser", "storage geyser",
  "instant gyser", "storage gyser", "गीजर", "गीज़र", "गिजर", "वॉटर हीटर", "वाटर हीटर", "पानी का हीटर",
  "पानी गरम करने का हीटर", "पानी गर्म करने का हीटर", "इंस्टेंट गीजर", "इंस्टेंट गीज़र", "स्टोरेज गीजर", "स्टोरेज गीज़र",
];
const winterProductTerms = [...roomHeaterTerms, ...immersionRodTerms, ...geyserTerms];
const winterRepairTerms = [
  ...winterApplianceTerms, ...winterProductTerms, "heater", "हीटर",
];

const targets: SearchTarget[] = [
  {
    slug: "dj-sound-system-damoh",
    sectionId: "ahuja-pa-driver-units",
    terms: ["au-60", "au60", "au-40xt", "au40xt", "horn driver unit", "हॉर्न ड्राइवर"],
  },
  {
    slug: "dj-sound-system-damoh",
    sectionId: "pa-microphone-sets",
    terms: [
      "pa microphone", "pa microphones", "pa microphone set", "pa microphone sets",
      "microphone", "microphones", "microphone shop", "microphone set", "microphone sets", "pa mic", "pa mics", "pa mic set",
      "pa system mic", "pa system microphone", "mic shop", "mic set", "mic sets",
      "पीए माइक", "पीए माइक सेट", "पीए सिस्टम माइक", "पीए माइक्रोफोन", "पीए माइक्रोफ़ोन",
      "माइक", "माइक्रोफोन", "माइक्रोफ़ोन", "माइक सेट", "माइक की दुकान", "माइक्रोफोन की दुकान", "माइक्रोफ़ोन की दुकान",
    ],
  },
  {
    slug: "sasta-speaker-damoh",
    sectionId: "vintox-rocker",
    terms: ["vintox rocker", "vintox", "विंटॉक्स रॉकर", "विन्टॉक्स रॉकर"],
  },
  {
    slug: "winter-appliances-damoh",
    terms: winterApplianceTerms,
  },
  {
    slug: "winter-appliances-damoh",
    sectionId: "room-heaters",
    terms: roomHeaterTerms,
  },
  {
    slug: "winter-appliances-damoh",
    sectionId: "immersion-rods",
    terms: immersionRodTerms,
  },
  {
    slug: "winter-appliances-damoh",
    sectionId: "geysers",
    terms: geyserTerms,
  },
  {
    slug: "frp-fencing-rods-damoh",
    terms: [
      "frp", "frp stick", "frp sticks", "frp rod", "frp rods", "frp fencing rod", "frp fencing rods",
      "fibreglass fencing rod", "fiberglass fencing rod", "एफआरपी", "एफआरपी स्टिक", "frp स्टिक", "frp रॉड",
    ],
  },
  {
    slug: "dj-sound-system-damoh",
    terms: [
      "dj", "dj sound", "dj sound system", "dj speaker", "pa system", "pa sound system", "pa speaker",
      "डीजे", "डीजे साउंड", "पीए सिस्टम",
    ],
  },
  {
    slug: "amplifier-damoh",
    terms: [
      "amplifier", "amplifiers", "amplifer", "amplifier shop", "pa amplifier", "dj amplifier", "dj amplifiers",
      "एम्पलीफायर", "एम्प्लीफायर", "एम्प्लिफायर", "ऐम्प्लिफायर", "एंपलीफायर", "डीजे एम्पलीफायर",
    ],
  },
  {
    slug: "sound-home-theatre-damoh",
    terms: ["sound system", "home theatre", "home theater", "soundbar", "साउंड सिस्टम", "होम थिएटर", "साउंडबार"],
  },
  {
    slug: "sasta-speaker-damoh",
    terms: ["speaker", "speakers", "bluetooth speaker", "portable speaker", "sasta speaker", "स्पीकर", "ब्लूटूथ स्पीकर", "सस्ता स्पीकर"],
  },
  {
    slug: "electricals-damoh",
    terms: [
      "electrical", "electricals", "electrical supplies", "electrical shop", "led lighting",
      "इलेक्ट्रिकल", "इलेक्ट्रिकल सामान", "बिजली का सामान",
    ],
  },
  {
    slug: "electricals-damoh",
    sectionId: "wires-switches-mcbs",
    terms: [
      "wire", "wires", "cable", "cables", "wire and cable", "wires and cables", "house wire", "house wires",
      "house wiring", "copper wire", "copper wires", "copper cable", "electrical wire", "electrical cable",
      "finolex wire", "finolex wires", "finolex cable", "rr kabel", "rr kabel wire", "rr kabel cable",
      "switch", "switches", "electrical switch", "electrical switches", "socket", "sockets",
      "electrical socket", "electrical sockets", "mcb", "mcbs", "electrical mcb", "electrical mcbs",
      "extension board", "extension boards",
      "वायर", "तार", "केबल", "बिजली का तार", "बिजली के तार", "तांबे का तार", "ताँबे का तार",
      "फिनोलेक्स वायर", "फिनोलेक्स तार", "आरआर केबल", "आर आर केबल", "स्विच", "सॉकेट", "एमसीबी", "एम सी बी",
      "एक्सटेंशन बोर्ड",
    ],
  },
  {
    slug: "diwali-lights-damoh",
    terms: [
      "copper fairy lights", "copper wire light", "copper wire lights", "copper wire led light", "copper wire led lights",
      "copper wire lighting", "copper wire fairy light", "copper wire fairy lights", "copper wire string lights",
      "fairy lights copper wire", "string lights copper wire", "led lights copper wire",
      "कॉपर वायर फेयरी लाइट", "कॉपर वायर एलईडी लाइट", "कॉपर वायर वाली झालर", "तांबे के तार की झालर",
    ],
  },
  {
    slug: "kisan-torch-damoh",
    terms: [
      "kisan torch", "kissan torch", "kishan torch", "farm torch", "solar torch", "searchlight torch",
      "long range torch", "rechargeable torch", "torch", "किसान टॉर्च", "किसान टोर्च", "सोलर टॉर्च", "टॉर्च",
    ],
  },
  {
    slug: "jhatka-machine-damoh",
    terms: ["jhatka", "jhatka machine", "jhataka machine", "zatka machine", "fence energizer", "fence energiser", "झटका मशीन", "झटका"],
  },
  {
    slug: "kisan-agri-damoh",
    terms: [
      "farm products",
      "farm equipment",
      "farm implements",
      "farming tools",
      "farm supplies",
      "farm supply store",
      "kisan products",
      "agriculture",
      "किसान उत्पाद",
      "किसान सामान",
      "कृषि",
      "खेती का सामान",
      "खेती के उपकरण",
    ],
  },
  {
    slug: "kisan-agri-damoh",
    sectionId: "farm-pumps",
    terms: [
      "pump", "pumps", "farm pump", "water pump", "kisan pump", "borewell pump", "submersible pump",
      "monoblock pump", "solar pump", "pump motor", "motor", "motors", "water motor", "submersible cable",
      "पंप", "पम्प", "पानी का पंप", "पानी का पम्प", "पानी की मोटर", "मोटर", "सबमर्सिबल पंप",
      "सबमर्सिबल पम्प", "मोनोब्लॉक पंप", "सोलर पंप", "सबमर्सिबल केबल",
    ],
  },
  {
    slug: "kisan-agri-damoh",
    sectionId: "farm-sprayers",
    terms: [
      "sprayer", "sprayers", "farm sprayer", "agricultural sprayer", "agricultural sprayers", "agriculture sprayer",
      "battery sprayer", "manual sprayer", "hand sprayer", "spray pump", "sprayer pump", "battery spray pump", "स्प्रेयर", "स्प्रे पंप",
      "स्प्रे पम्प", "बैटरी स्प्रेयर", "बैटरी स्प्रे पंप", "हैंड स्प्रेयर", "दवा छिड़कने की मशीन",
    ],
  },
  {
    slug: "wholesale-electronics-damoh",
    terms: [
      "electronics store", "electronics shop", "electronics showroom",
      "electronic store", "electronic shop", "electronic showroom", "wholesale electronics", "electronics wholesale",
      "इलेक्ट्रॉनिक्स की दुकान", "इलेक्ट्रॉनिक्स दुकान", "इलेक्ट्रॉनिक्स स्टोर", "इलेक्ट्रॉनिक्स शोरूम",
      "इलेक्ट्रॉनिक की दुकान", "इलेक्ट्रॉनिक दुकान", "इलेक्ट्रॉनिक स्टोर", "इलेक्ट्रॉनिक शोरूम", "इलेक्ट्रॉनिक सामान की दुकान",
      "इलेक्ट्रॉनिक्स थोक", "थोक इलेक्ट्रॉनिक्स",
    ],
  },
  {
    slug: "led-bulb-wholesale-damoh",
    terms: ["led bulb", "led bulbs", "led bulb wholesale", "एलईडी बल्ब", "एलईडी बल्ब थोक"],
  },
  {
    slug: "ceiling-fans-damoh",
    terms: ["ceiling fan", "ceiling fans", "bldc fan", "सीलिंग फैन", "सीलिंग पंखा", "बीएलडीसी फैन"],
  },
];

const repairTargets: SearchTarget[] = [
  {
    slug: "torch-repair-damoh",
    terms: [
      "torch", "torches", "kisan torch", "kissan torch", "searchlight", "emergency light", "emergency lights",
      "टॉर्च", "टोर्च", "किसान टॉर्च", "सर्चलाइट", "इमरजेंसी लाइट",
    ],
  },
  {
    slug: "repair-damoh",
    sectionId: "sound-repair",
    terms: [
      "speaker", "speakers", "vintox rocker", "amplifier", "amplifiers", "amplifer", "amp", "dj", "dj amplifier",
      "sound system", "sound systems", "pa system", "स्पीकर", "डीजे", "डीजे ऐम्प्लिफायर", "साउंड सिस्टम", "पीए सिस्टम",
      "एम्पलीफायर", "एम्प्लीफायर", "एम्प्लिफायर", "ऐम्प्लिफायर", "ऐम्प्लीफायर", "एंपलीफायर",
    ],
  },
  {
    slug: "repair-damoh",
    sectionId: "small-appliance-repair",
    terms: [
      "fan", "fans", "ceiling fan", "pankha", "mixer", "mixer grinder", "mixer grinders", "iron", "irons",
      "induction", "induction cooktop", "पंखा", "पंखे", "फैन", "मिक्सर", "मिक्सर ग्राइंडर",
      "आयरन", "इस्त्री", "इंडक्शन", "इण्डक्शन",
    ],
  },
  {
    slug: "repair-damoh",
    sectionId: "led-tv-repair",
    terms: ["tv", "led tv", "smart tv", "television", "टीवी", "एलईडी टीवी", "स्मार्ट टीवी", "टेलीविजन", "टेलीविज़न"],
  },
  {
    slug: "repair-damoh",
    sectionId: "winter-appliance-repair",
    terms: winterRepairTerms,
  },
];

function normalize(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
}

function indexTargets(entries: SearchTarget[]) {
  return entries.map(({ terms, ...target }) => ({
    ...target,
    terms: terms.map((term) => {
      const normalized = normalize(term);
      return { phrase: ` ${normalized} `, words: normalized.split(" ").length };
    }),
  }));
}

const searchableTargets = indexTargets(targets);
const searchableRepairTargets = indexTargets(repairTargets);
const repairIntentTerms = ["repair", "repairs", "repairing", "reparing", "marammat", "रिपेयर", "रिपेयरिंग", "मरम्मत"];
const winterRepairPhrases = winterRepairTerms.map((term) => ` ${normalize(term)} `);
const winterProductPhrases = winterProductTerms.map((term) => ` ${normalize(term)} `);
const winterHeatingSymptoms = [
  "not heating",
  "गरम नहीं कर रहा", "गरम नहीं कर रही", "गरम नहीं हो रहा", "गरम नहीं हो रही",
  "गर्म नहीं कर रहा", "गर्म नहीं कर रही", "गर्म नहीं हो रहा", "गर्म नहीं हो रही",
  "garam nahi kar raha", "garam nahi kar rahi", "garam nahi ho raha", "garam nahi ho rahi",
  "garm nahi kar raha", "garm nahi kar rahi", "garm nahi ho raha", "garm nahi ho rahi",
];
const winterRepairIntents = [
  "fix", "fixing", "not working", "ठीक करना", "ठीक कराना", "ठीक करवाना", "ठीक कराने", "ठीक करवाने",
  "काम नहीं कर रहा", "काम नहीं कर रही", "theek karana", "thik karana",
];

export function searchLandingPages(query: string, lang: "en" | "hi") {
  const phrase = ` ${normalize(query)} `;
  const isWinterHeatingFault =
    winterHeatingSymptoms.some((term) => phrase.includes(` ${term} `)) &&
    winterProductPhrases.some((term) => phrase.includes(term));
  const isRepairSearch = isWinterHeatingFault || repairIntentTerms.some((term) => phrase.includes(` ${term} `)) ||
    (winterRepairIntents.some((term) => phrase.includes(` ${term} `)) &&
      winterRepairPhrases.some((term) => phrase.includes(term)));
  const candidates = isRepairSearch ? searchableRepairTargets : searchableTargets;
  const matches = candidates.map(({ terms, ...target }) => ({
    ...target,
    score: Math.max(0, ...terms.filter((term) => phrase.includes(term.phrase)).map((term) => term.words)),
  }));
  const highestScore = Math.max(0, ...matches.map((match) => match.score));
  const bestMatches = matches.filter(({ score }) => score > 0 && score === highestScore);
  if (isRepairSearch && !bestMatches.length) bestMatches.push({ slug: "repair-damoh", score: 0 });

  const links = bestMatches.flatMap(({ slug, sectionId }) => {
    const page = (lang === "hi" ? hindiLandings[slug] : undefined) ?? landings[slug];
    if (!page) return [];
    const section = page.sections.find(({ id }) => id && id === sectionId);
    return [{
      href: section ? `${page.path}#${section.id}` : page.path,
      label: section?.heading ?? page.h1,
      lang: page.lang ?? "en",
    }];
  });
  return [...new Map(links.map((link) => [link.href, link])).values()];
}
