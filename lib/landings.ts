import { brand } from "@/lib/brand";
import { ceilingFansHeading, festiveHeading, festiveItemsHeading } from "@/lib/copy";
import { localSeoPages } from "@/lib/local-seo-pages";
import { withOfferMeta } from "@/lib/offer-copy";
import { withShopImage } from "@/lib/shop-photos";

export type LandingSection = {
  id?: string;
  showVisitActions?: boolean;
  enquiryName?: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  link?: LandingLink;
};

export type LandingFaq = {
  question: string;
  answer: string;
};

export type LandingLink = {
  href: string;
  label: string;
};

export type LandingProduct = {
  name: string;
  description: string;
  image: string;
  sku: string;
  brandName?: string;
  price?: number;
  mrp?: number;
  href: string;
  priceLabel: string;
};

export type Landing = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  hindi: string;
  intro?: string;
  showEmi?: boolean;
  showOffers?: boolean;
  showSharedFaqs?: boolean;
  lang?: "en" | "hi";
  sections: LandingSection[];
  faqs: LandingFaq[];
  links?: LandingLink[];
  products?: LandingProduct[];
  enquiryName?: string;
  trademarkNote?: string;
  image?: { src: string; width: number; height: number; alt: string };
};

const visitHours = `${brand.hoursNote}. Home delivery across Damoh.`;

const coreLandings: Record<string, Landing> = {
  "sound-home-theatre-damoh": {
    slug: "sound-home-theatre-damoh",
    path: "/sound-home-theatre-damoh",
    title: "Home Theatre, Soundbar, Amplifier & PA System Shop in Damoh | JTC",
    description:
      "Buy home theatre systems, soundbars, amplifiers, DJ and PA speakers in Damoh at Juneja Trading Corporation, Ghanta Ghar. Demo in store, setup support.",
    h1: "Home theatre & sound systems in Damoh",
    hindi: "होम थिएटर, साउंडबार, एम्पलीफायर और पीए सिस्टम — दमोह में।",
    sections: [
      {
        heading: "What we offer",
        items: [
          "Home theatre systems and soundbars (e.g. SB-421 soundbar with 6.5-inch woofer)",
          "PA amplifiers, horn speakers and mic sets (Ahuja and others; dealer status: confirm with shop)",
          "Speakers for shops, events, temples and weddings",
          "Car music players and Bluetooth speakers",
          "Listen before you buy: in-store demo (confirm with shop)",
          "Sound system repair and servicing",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I hear the system before buying?",
        answer:
          "Visit the shop at Ghanta Ghar for a demo. Call ahead to check which models are on display.",
      },
      {
        question: "Do you sell PA systems for events?",
        answer: "Yes, amplifiers, horn speakers and mic sets. Call for today's price.",
      },
    ],
  },
  "solar-damoh": {
    slug: "solar-damoh",
    path: "/solar-damoh",
    title: "Solar Panels, Solar Lights & Solar Fans in Damoh | JTC",
    description:
      "Solar panels, solar inverter solutions, solar street lights and DC fans in Damoh. Visit Juneja Trading Corporation, Ghanta Ghar, or call +91 99267 59557.",
    h1: "Solar products in Damoh",
    hindi: "सोलर पैनल, सोलर लाइट और सोलर पंखे — दमोह में।",
    sections: [
      {
        heading: "What we offer",
        items: [
          "Solar panels and solar solutions (Luminous and others; confirm models with shop)",
          "Solar street lights and 12V DC lights",
          "Solar and rechargeable DC fans",
          "Inverters, home UPS and batteries",
          "Guidance on the right system size for homes, shops and farms",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you install solar panels?",
        answer: "Installation availability and charges: confirm with shop.",
      },
      {
        question: "Which solar brand do you sell?",
        answer: "Luminous and others. Call for current stock.",
      },
    ],
  },
  "kisan-agri-damoh": {
    slug: "kisan-agri-damoh",
    path: "/kisan-agri-damoh",
    title: "Kisan Pump Shop in Damoh | JTC Since 1960",
    description:
      "Kisan pump shop in Damoh at Juneja Trading Corporation, Ghanta Ghar, since 1960. Submersible pumps, monoblock pumps, motors, starters and sprayers. Open Mon–Sun 10:00–22:00.",
    h1: "Kisan (farm) products in Damoh",
    hindi: "किसान भाइयों के लिए पंप, मोटर, स्प्रेयर — दमोह में।",
    intro:
      "Pumps and motors are on this page. Long-range rechargeable kisan torches and solar or electric jhatka machines (fence energizers) have their own pages, linked below.",
    sections: [
      {
        id: "farm-pumps",
        showVisitActions: true,
        heading: "Farm pumps and motors",
        paragraphs: [
          "Tell us where the water comes from, such as a borewell, well or tank, and what power is available there. If you’re comparing or replacing a pump, bring its model number or a photo of its label.",
        ],
        items: [
          "Submersible pumps (e.g. Indo submersible pump) and monoblock pumps",
          "Motors, starters and panel accessories (confirm with shop)",
          "Submersible cable and pipe fittings (confirm with shop)",
          "Solar pumps and solar DC options",
          "Pump and motor repair",
        ],
      },
      {
        id: "farm-sprayers",
        showVisitActions: true,
        heading: "Farm sprayers",
        paragraphs: [
          "Tell us the sprayer type and tank capacity you need. If you’re replacing a sprayer, bring a photo of its label for comparison.",
        ],
        items: ["Battery and manual sprayers (confirm with shop)"],
      },
      {
        heading: "Other farm products",
        items: [
          "Long-range rechargeable kisan torches for night field work, including the Globeam Noori kisan solar torch",
          "Solar and electric jhatka machines to keep neelgai and other animals out of the crop",
        ],
      },
    ],
    links: [
      { href: "/kisan-torch-damoh", label: "Best kisan torch in Damoh" },
      { href: "/product/globeam-noori-kisan-solar-torch", label: "Globeam Noori kisan solar torch" },
      { href: "/jhatka-machine-damoh", label: "Jhatka machine in Damoh" },
      { href: "/frp-fencing-rods-damoh", label: "FRP fencing rods in Damoh" },
      { href: "/hi/kisan-agri-damoh", label: "यह पेज हिन्दी में" },
    ],
    faqs: [
      {
        question: "Do you repair pumps and motors?",
        answer: "Bring the pump or motor to the shop. Repair options: confirm with shop.",
      },
      {
        question: "Which HP pump do I need?",
        answer: "Tell us your bore depth and water need, and we'll suggest options.",
      },
    ],
  },
  "electricals-damoh": {
    slug: "electricals-damoh",
    path: "/electricals-damoh",
    title: "Electrical Supply Store in Damoh | Juneja Trading Corporation",
    description:
      "Shop for house wire, switches, sockets, MCBs, extension boards and LED lighting at Juneja Trading Corporation near Ghanta Ghar, Damoh. Retail and wholesale.",
    h1: "Electrical supplies in Damoh",
    hindi: "वायर, स्विच, सॉकेट, एमसीबी, एक्सटेंशन बोर्ड और एलईडी लाइट — घंटा घर, दमोह।",
    intro: `Electricians, shopkeepers and homeowners can shop retail or wholesale at ${brand.streetAddress}. Call ahead to check the size or rating you need.`,
    sections: [
      {
        id: "wires-switches-mcbs",
        showVisitActions: true,
        link: {
          href: "/product/jbb-16-amp-power-house",
          label: "See the JBB 16 Amp Power House extension cord",
        },
        heading: "Wires, switches, MCBs and LED lighting",
        paragraphs: [
          "Bring your electrical parts list or a photo of the label on the part you need to match. Include the wire size or the rating on the switch or MCB if you know it, so we can compare options at the counter.",
        ],
        items: [
          "House wires and cables (Finolex, RR Kabel and others; confirm stock)",
          "Switches, sockets, MCBs, extension boards",
          "LED bulbs, battens and street lights (Philips, Surya, Havells and others)",
          "RR Lighting Avidite Neo 9W high beam LED bulb, B22, 1 star. Wholesale rates are available.",
          "Bulk orders for contractors and electricians",
        ],
      },
      {
        heading: "Room heaters, immersion rods and geysers",
        paragraphs: [
          "Shopping for winter appliances? For a room heater, tell us the size of the room. For an immersion rod, mention the wattage you want if you know it. For a geyser, tell us how many people will use it and where it will go so we can suggest a capacity.",
          `Call ${brand.phone} to check today's options before visiting Shop No. 6, Azad Market, Ghanta Ghar, Damoh.`,
        ],
      },
      {
        heading: ceilingFansHeading,
        paragraphs: [
          "Ceiling, table, pedestal and rechargeable fans from Atomberg, Orient, Crompton, Havells, Usha and others. Confirm the sweep and colour at the counter.",
        ],
      },
      {
        heading: festiveHeading,
        paragraphs: [
          "Festive lighting is on the counter through the season, including jhalar, fairy lights, torches, emergency lights, emergency bulbs and LED bulbs.",
        ],
      },
      {
        heading: festiveItemsHeading,
        items: [
          "Festive lighting",
          "Jhalar",
          "Fairy lights",
          "Torches",
          "Emergency lights",
          "Emergency bulbs",
          "LED bulbs",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you take bulk orders?",
        answer: "Yes. Call +91 99267 59557 for contractor and bulk orders. Wholesale rates are available on LED bulbs, including the RR Lighting Avidite Neo 9W.",
      },
    ],
    links: [
      { href: "/led-bulb-wholesale-damoh", label: "LED bulb wholesale in Damoh" },
      { href: "/product/rr-avidite-neo-9w-led-bulb", label: "RR Avidite Neo 9W LED bulb, wholesale rates available" },
      { href: "/winter-appliances-damoh", label: "Room heaters, immersion rods and geysers in Damoh" },
      { href: "/hi/electricals-damoh", label: "यह पेज हिन्दी में" },
    ],
  },
  "repair-damoh": {
    slug: "repair-damoh",
    path: "/repair-damoh",
    showOffers: false,
    title: "Electronics & DJ Amplifier Repair in Damoh | Juneja Trading",
    description:
      "DJ amplifier, speaker and electronics repair in Damoh. Bring your equipment to Juneja Trading Corporation near Ghanta Ghar. Open daily 10 AM–10 PM.",
    h1: "Electronics and sound system repair in Damoh",
    hindi: "दमोह में ऐम्प्लिफायर, स्पीकर और इलेक्ट्रॉनिक्स रिपेयर।",
    intro:
      "The repair counter handles amplifiers, speakers and DJ sound systems. Many small repairs, including rechargeable torches, can be done while you wait.",
    sections: [
      {
        id: "sound-repair",
        showVisitActions: true,
        heading: "DJ amplifier, speaker and sound system repair",
        paragraphs: [
          "Call ahead with the model number and tell us what is wrong with your amplifier, speaker or DJ sound system. For a large speaker or a setup with several units, ask the counter what to bring before transporting it. Repair options and timing depend on the fault and available parts.",
        ],
      },
      {
        id: "small-appliance-repair",
        showVisitActions: true,
        heading: "Fan, mixer grinder, iron and induction cooktop repair",
        paragraphs: [
          "Call with the appliance model and describe the fault. Ask what to bring to the repair counter at Shop No. 6, Azad Market, near Ghanta Ghar. We can discuss repair options once we check the appliance.",
        ],
      },
      {
        id: "led-tv-repair",
        showVisitActions: true,
        heading: "LED TV repair assessment",
        paragraphs: [
          "Before transporting your LED TV, call with its brand, screen size, model number and symptoms. Ask whether the shop can assess your set and whether to bring it in.",
        ],
      },
      {
        id: "winter-appliance-repair",
        showVisitActions: true,
        heading: "Room heater, geyser and immersion rod repair enquiries",
        paragraphs: [
          "Call ahead with the appliance model and describe the fault. Ask if the shop can assess your room heater, geyser or immersion rod and what to bring. Repair options depend on the fault and available parts.",
        ],
      },
      {
        heading: "What else we offer",
        items: [
          "Torch repair in Damoh: rechargeable, kisan and solar torches, searchlights and emergency lights",
          "Hand-to-hand repair: many small items fixed while you wait (confirm item types with shop)",
          "Rechargeable lights, torches, chargers, adapters",
          "Pumps and motors",
          "Honest advice: repair or replace",
        ],
      },
    ],
    links: [
      { href: "/torch-repair-damoh", label: "Torch Repair in Damoh – On-the-Spot, Hand-to-Hand" },
      { href: "/hi/repair-damoh", label: "यह पेज हिन्दी में" },
    ],
    faqs: [
      {
        question: "How long does a repair take?",
        answer: "Many small repairs are done on the spot. Bigger jobs depend on parts. Confirm with shop.",
      },
      {
        question: "What are the repair charges?",
        answer: "They depend on the fault. Ask at the counter.",
      },
    ],
  },
  "diwali-lights-damoh": {
    slug: "diwali-lights-damoh",
    path: "/diwali-lights-damoh",
    title: `Diwali Lights Shop in Damoh | ${festiveHeading} | JTC Since 1960`,
    description: `Diwali lights shop in Damoh. ${festiveHeading}. ${festiveItemsHeading}. ${ceilingFansHeading}. Jhalar, fairy lights and LED diyas at Juneja Trading Corporation, Ghanta Ghar, since 1960.`,
    h1: "Diwali lights in Damoh",
    hindi: "दिवाली झालर, फेयरी लाइट, एलईडी दीया — दमोह में।",
    sections: [
      {
        heading: festiveHeading,
        paragraphs: [
          "Juneja Trading Corporation keeps festive lighting for homes, shops and decorators in Damoh. Torches on this counter include the rechargeable LED searchlight with a big reflector, an LED side panel, solar charging and a carry handle.",
        ],
      },
      {
        heading: festiveItemsHeading,
        items: [
          "Festive lighting",
          "Jhalar",
          "Fairy lights",
          "Torches",
          "Emergency lights",
          "Emergency bulbs",
          "LED bulbs",
        ],
      },
      {
        heading: ceilingFansHeading,
        paragraphs: [
          "Ceiling fans are stocked alongside the festive lights. See the ceiling fan page or ask at the counter.",
        ],
      },
      {
        heading: "What we offer",
        items: [
          "LED jhalar and string lights (multi-colour and warm white)",
          "Rope and neon rope lights",
          "Fairy lights, USB fairy lights with remote, lantern and milky-ball lights",
          "Meteor rain and decorative fruit lights",
          "LED diyas",
          "Wholesale for shops and decorators (confirm with shop)",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you sell Diwali lights wholesale?",
        answer: "Retail and bulk. Call for today's rates.",
      },
    ],
    links: [
      { href: "/product/rechargeable-led-searchlight-torch", label: "Rechargeable LED searchlight torch with solar panel" },
      { href: "/emergency-light-damoh", label: "Emergency lights and torches in Damoh" },
      { href: "/kisan-torch-damoh", label: "Best kisan torch in Damoh" },
      { href: "/hi/diwali-lights-damoh", label: "यह पेज हिन्दी में" },
    ],
  },
  "ceiling-fans-damoh": {
    slug: "ceiling-fans-damoh",
    path: "/ceiling-fans-damoh",
    title: `${ceilingFansHeading} | Juneja Trading Corporation`,
    description: `${ceilingFansHeading}. Ceiling fans for rooms and shops in Damoh at Juneja Trading Corporation, Shop No. 6, Azad Market, Ghanta Ghar, Madiya Pangarha. Orient, Atomberg, Crompton, Havells, Usha and others. Confirm today's stock at the counter.`,
    h1: ceilingFansHeading,
    hindi: "सीलिंग फैन — दमोह में।",
    sections: [
      {
        heading: "What we offer",
        items: [
          "Ceiling fans for rooms, shops and halls",
          "Orient, Atomberg, Crompton, Havells, Usha and others (confirm stock)",
          "Table, pedestal and rechargeable fans on the same counter",
          "Help choosing sweep and colour for the room",
          "Home delivery across Damoh",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I buy ceiling fans in Damoh?",
        answer: `${brand.nap}.`,
      },
      {
        question: "Which ceiling fan brands are at the shop?",
        answer: "Orient, Atomberg, Crompton, Havells, Usha and others. Confirm the model with the shop.",
      },
      {
        question: "Do you deliver ceiling fans in Damoh?",
        answer: "Home delivery is available across Damoh. Call +91 99267 59557.",
      },
    ],
  },
  "led-tv-damoh": {
    slug: "led-tv-damoh",
    path: "/led-tv-damoh",
    title: `LED TV Shop in Damoh | ${brand.emiAvailable} | JTC Since 1960`,
    description: `LED TV shop in Damoh at ${brand.nap}, since 1960. ${brand.emiAvailable}. ${brand.emiTerms}. Call ${brand.phone} to confirm screen size and today's stock.`,
    h1: "LED TVs in Damoh",
    hindi: "एलईडी टीवी — दमोह में।",
    showEmi: true,
    intro: "LED TVs and smart TVs are on the counter at Ghanta Ghar. Confirm the size before you visit.",
    sections: [
      {
        heading: "What we offer",
        items: [
          "LED TVs",
          "Smart TVs",
          "Help matching the screen to the room",
          "Home delivery across Damoh",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Bajaj Finance EMI available on TVs?",
        answer: `${brand.emiAvailable}. ${brand.emiTerms}`,
      },
      {
        question: "Where is the TV counter in Damoh?",
        answer: brand.nap,
      },
    ],
    links: [
      { href: "/repair-damoh#led-tv-repair", label: "LED TV repair assessment in Damoh" },
    ],
  },
  "appliances-damoh": {
    slug: "appliances-damoh",
    path: "/appliances-damoh",
    title: `Home Appliance Shop in Damoh | ${brand.emiAvailable} | JTC Since 1960`,
    description: `Home appliance shop in Damoh at ${brand.nap}, since 1960. Refrigerators, washing machines, air conditioners and kitchen appliances. ${brand.emiAvailable}. ${brand.emiTerms}.`,
    h1: "Home appliances in Damoh",
    hindi: "फ्रिज, वॉशिंग मशीन और एसी — दमोह में।",
    showEmi: true,
    intro:
      "Refrigerators, washing machines, air conditioners and kitchen appliances are sold from the Damoh shop.",
    sections: [
      {
        heading: "What we offer",
        items: [
          "Refrigerators",
          "Washing machines",
          "Air conditioners",
          "Mixer grinders, juicers and other kitchen appliances",
          "Home delivery across Damoh",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Bajaj Finance EMI available on appliances?",
        answer: `${brand.emiAvailable}. ${brand.emiTerms}`,
      },
      {
        question: "Which appliances can I see in the shop?",
        answer:
          "Refrigerators, washing machines, air conditioners and kitchen appliances. Confirm the model at the counter.",
      },
    ],
    links: [
      { href: "/winter-appliances-damoh", label: "Room heaters, immersion rods and geysers in Damoh" },
    ],
  },
  "winter-appliances-damoh": {
    slug: "winter-appliances-damoh",
    path: "/winter-appliances-damoh",
    title: "Room Heaters, Immersion Rods & Geysers in Damoh | JTC",
    description:
      "Ask Juneja Trading Corporation near Ghanta Ghar, Damoh, about current options for room heaters, immersion rods and water geysers before you visit.",
    h1: "Winter appliances in Damoh",
    hindi: "रूम हीटर, इमर्शन रॉड और गीजर — घंटा घर, दमोह।",
    intro:
      "Call or message before you visit Juneja Trading Corporation, Shop No. 6, Azad Market, near Ghanta Ghar in Damoh, to check current options.",
    showOffers: false,
    showSharedFaqs: false,
    sections: [
      {
        id: "room-heaters",
        heading: "Room heaters",
        enquiryName: "room heater models and wattage",
        paragraphs: [
          "When you ask about a Bajaj room heater, tell the shop the size of the room you want to heat. Mention the heater type or wattage if you know it.",
        ],
        showVisitActions: true,
      },
      {
        id: "immersion-rods",
        heading: "Immersion rods",
        enquiryName: "immersion rod options and wattage",
        paragraphs: [
          "For an immersion rod water heater, tell us the wattage you want if you know it. If you are replacing one, read out its model and wattage or bring a photo of the label.",
        ],
        showVisitActions: true,
      },
      {
        id: "geysers",
        heading: "Water geysers",
        enquiryName: "instant and storage geyser options",
        paragraphs: [
          "When you ask about a Bajaj water heater (geyser), say whether you want instant or storage, the capacity in litres if you know it, and where it needs to fit. If you are still choosing a capacity, say how many people will use it.",
        ],
        showVisitActions: true,
      },
    ],
    faqs: [
      {
        question: "When can I visit the shop?",
        answer: `${brand.hoursNote}. Call ${brand.phone} to check today's options before you travel.`,
      },
    ],
    links: [
      { href: "/repair-damoh#winter-appliance-repair", label: "Room heater, geyser and immersion rod repair enquiries" },
      { href: "/electricals-damoh", label: "Electrical supplies in Damoh" },
      { href: "/appliances-damoh", label: "Home appliances in Damoh" },
      { href: "/hi/winter-appliances-damoh", label: "यह पेज हिन्दी में" },
    ],
  },
};

export const landings: Record<string, Landing> = Object.fromEntries(
  Object.entries({ ...coreLandings, ...localSeoPages }).map(([slug, page]) => [
    slug,
    withOfferMeta(withShopImage(page, "en")),
  ]),
);

export const landingList = Object.values(landings);

export const visitLine = visitHours;
