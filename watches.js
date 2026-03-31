// ── Watch Data ────────────────────────────────────────────────────────────────
const INSTAGRAM_URL = "https://www.instagram.com/watch__cornerr?igsh=MW1qMDFzNHR0cWd0cQ==";
const INSTAGRAM_USERNAME = "watch__cornerr";
const WHATSAPP_NUMBER = "213542338497";
const WHATSAPP_URL = "https://wa.me/213542338497";

const watches = [
  {
    id: 1,
    slug: "noir-sovereign",
    name: "A",
    tagline: "Midnight Precision",
    taglineAr: "دقة منتصف الليل",
    price: "2,000 DA",
    description:
      "A masterpiece of midnight precision. The Noir Sovereign commands attention with its matte black dial, sapphire crystal glass, and hand-stitched genuine leather strap. Swiss-inspired movement. Water resistant to 50m.",
    descriptionAr:
      "تحفة من الدقة المتناهية بلون منتصف الليل، تأتيك بميناء أسود غير لامع وزجاج ياقوتي، مع حزام من الجلد الطبيعي وحركة أوتوماتيكية سويسرية.",
    longDescription:
      "The Noir Sovereign was born from an obsession with darkness and precision. Every curve of its matte black case is engineered to absorb light, creating an aura of quiet dominance on the wrist. The hand-stitched genuine leather strap develops a patina unique to its wearer — this watch becomes yours over time. Powered by a Swiss-inspired automatic movement with 42-hour power reserve, it ticks with the confidence of a timepiece that was built to outlast its owner.",
    features: ["Sapphire Crystal", "Leather Strap", "42mm Case", "50M Water Resistant"],
    specs: [
      { label: "Case Diameter", value: "42mm" },
      { label: "Case Material", value: "Matte Black PVD Steel" },
      { label: "Crystal", value: "Sapphire Anti-Reflective" },
      { label: "Strap", value: "Hand-stitched Genuine Leather" },
      { label: "Water Resistance", value: "50 Metres" },
      { label: "Movement", value: "Swiss-inspired Automatic" },
      { label: "Dial Color", value: "Matte Black" },
    ],
    image: "images/watch-real3.jpg",
    accentColor: "#d4af37",
  },
  {
    id: 2,
    slug: "desert-chronicle",
    name: "B",
    tagline: "Sands of Elegance",
    taglineAr: "رمال الأناقة",
    price: "3,000 DA",
    description:
      "Born from the sands of time. The Desert Chronicle features a warm champagne dial with Arabic-inspired indices, brushed gold-tone case, and a sand-beige NATO strap. A tribute to timeless elegance.",
    descriptionAr: "مستوحاة من رمال الصحراء، تتميز بميناء بلون الشمبانيا، وهيكل ذهبي مصقول، وحزام ناتو مقاوم، لأناقة لا تزول.",
    longDescription:
      "Conceived as a love letter to the Algerian Sahara, the Desert Chronicle draws its palette from the dunes at golden hour. Its champagne dial is set with Arabic-inspired indices, each one catching light differently throughout the day. The brushed gold-tone octagonal case evokes the geometric precision of Islamic architecture, while the sand-beige NATO strap keeps it wearable through every adventure. This watch doesn't just tell time — it tells stories.",
    features: ["Mineral Glass", "NATO Strap", "40mm Case", "30M Water Resistant"],
    specs: [
      { label: "Battery Life", value: "3 Years" },
    ],
    image: "images/watch-b.jpg",
    accentColor: "#c9a227",
  },
  {
    id: 3,
    slug: "iron-meridian",
    name: "C",
    tagline: "Built for the Relentless",
    taglineAr: "مصممة للصلابة",
    price: "3,000 DA",
    description:
      "Built for the relentless. The Iron Meridian sports a gunmetal case with luminous markers, a reinforced stainless steel bracelet, and 24-hour GMT hand. Engineered for those who never stop.",
    descriptionAr: "مصممة للتميز والقوة، بهيكل معدني داكن وعقارب مضيئة، مع حزام فولاذي متين لعشاق التفرد والتحدي.",
    longDescription:
      "Some watches whisper. The Iron Meridian commands. Its gunmetal case is constructed from 316L stainless steel with a hardened mineral crystal that shrugs off scratches. The luminous hour markers glow with Super-LumiNova, visible in pitch darkness. The 24-hour GMT hand lets you track two timezones simultaneously — for the operator, the traveller, the relentless. The integrated steel bracelet is machined to a tolerance of 0.01mm. This is not a fashion piece. This is a tool.",
    features: ["Hardened Mineral", "Steel Bracelet", "44mm Case", "100M Water Resistant"],
    specs: [
      { label: "Case Diameter", value: "44mm" },
      { label: "Case Material", value: "316L Stainless Steel Gunmetal" },
      { label: "Crystal", value: "Hardened Mineral, AR-coated" },
      { label: "Bracelet", value: "Integrated Steel, Butterfly Clasp" },
      { label: "Water Resistance", value: "100 Metres" },
      { label: "Movement", value: "GMT Quartz, Dual Timezone" },
      { label: "Lume", value: "Super-LumiNova Hour Markers" },
      { label: "Dial Color", value: "Gunmetal Grey" },
    ],
    image: "images/watch-c.jpg",
    accentColor: "#b8920a",
  },
];

function getWatchBySlug(slug) {
  return watches.find(function(w) { return w.slug === slug; });
}
