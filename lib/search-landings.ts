import { hindiLandings } from "@/lib/hindi-landings";
import { landings } from "@/lib/landings";

type SearchTarget = {
  slug: string;
  sectionId?: string;
  terms: string[];
};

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
    sectionId: "room-heaters",
    terms: ["bajaj room heater", "room heater", "room heaters", "रूम हीटर", "बजाज रूम हीटर"],
  },
  {
    slug: "winter-appliances-damoh",
    sectionId: "immersion-rods",
    terms: ["immersion rod", "immersion rods", "immersion rod water heater", "इमर्शन रॉड", "पानी गरम करने की रॉड"],
  },
  {
    slug: "winter-appliances-damoh",
    sectionId: "geysers",
    terms: ["geyser", "geysers", "water heater", "गीजर", "गीज़र", "वॉटर हीटर"],
  },
  {
    slug: "frp-fencing-rods-damoh",
    terms: [
      "frp", "frp stick", "frp sticks", "frp rod", "frp rods", "frp fencing rod", "frp fencing rods",
      "fibreglass fencing rod", "fiberglass fencing rod", "एफआरपी", "एफआरपी स्टिक", "frp स्टिक", "frp रॉड",
    ],
  },
  {
    slug: "torch-repair-damoh",
    terms: ["torch repair", "torch repairing", "kisan torch repair", "kissan torch repair", "टॉर्च रिपेयर", "टॉर्च रिपेयरिंग"],
  },
  {
    slug: "repair-damoh",
    terms: [
      "electronics repair", "electronic repair", "electronics repairing", "sound system repair", "sound repair",
      "speaker repair", "amplifier repair", "dj amplifier repair", "dj repair", "fan repair", "repair", "repairing",
      "इलेक्ट्रॉनिक्स रिपेयर", "साउंड सिस्टम रिपेयर", "स्पीकर रिपेयर", "एम्पलीफायर रिपेयर", "ऐम्प्लिफायर रिपेयर",
      "डीजे रिपेयर", "रिपेयर", "रिपेयरिंग",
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
      "electrical", "electricals", "electrical supplies", "electrical shop", "house wire",
      "switches", "sockets", "mcb", "extension board", "led lighting",
      "इलेक्ट्रिकल", "इलेक्ट्रिकल सामान", "बिजली का सामान", "वायर", "स्विच", "सॉकेट", "एमसीबी",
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
    terms: ["farm products", "agriculture", "kisan pump", "submersible pump", "monoblock pump", "sprayer", "किसान उत्पाद", "सबमर्सिबल पंप", "स्प्रेयर", "कृषि"],
  },
  {
    slug: "wholesale-electronics-damoh",
    terms: [
      "electronics store", "electronics shop", "electronics showroom", "wholesale electronics", "electronics wholesale",
      "इलेक्ट्रॉनिक्स की दुकान", "इलेक्ट्रॉनिक्स दुकान", "इलेक्ट्रॉनिक्स स्टोर", "इलेक्ट्रॉनिक्स शोरूम",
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

function normalize(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
}

const searchableTargets = targets.map(({ terms, ...target }) => ({
  ...target,
  terms: terms.map((term) => {
    const normalized = normalize(term);
    return { phrase: ` ${normalized} `, words: normalized.split(" ").length };
  }),
}));

export function searchLandingPages(query: string, lang: "en" | "hi") {
  const phrase = ` ${normalize(query)} `;
  const isRepairSearch = ["repair", "repairs", "repairing", "रिपेयर", "रिपेयरिंग", "मरम्मत"]
    .some((term) => phrase.includes(` ${term} `));
  const matches = searchableTargets.map(({ terms, ...target }) => ({
    ...target,
    score: isRepairSearch && target.sectionId === "pa-microphone-sets"
      ? 0
      : Math.max(0, ...terms.filter((term) => phrase.includes(term.phrase)).map((term) => term.words)),
  }));
  const highestScore = Math.max(0, ...matches.map((match) => match.score));
  if (!highestScore) return [];

  return matches
    .filter(({ score }) => score === highestScore)
    .flatMap(({ slug, sectionId }) => {
      const page = (lang === "hi" ? hindiLandings[slug] : undefined) ?? landings[slug];
      if (!page) return [];
      const section = page.sections.find(({ id }) => id && id === sectionId);
      return [{
        href: section ? `${page.path}#${section.id}` : page.path,
        label: section?.heading ?? page.h1,
        lang: page.lang ?? "en",
      }];
    });
}
