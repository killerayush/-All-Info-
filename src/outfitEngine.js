const PROVIDERS = [
  "amazon",
  "myntra",
  "ajio",
  "flipkart",
  "meesho",
  "tatacliq",
  "hm",
  "zara",
];

const VARIATION_TYPES = ["Minimal", "Streetwear", "Bold / Trendy"];

function buildOutfitPrompt({
  height,
  weight,
  style,
  occasion,
  budget,
  previousFits = [],
}) {
  const avoidList = previousFits.length
    ? `Avoid these previous outfits:\n${previousFits.join("\n")}`
    : "Avoid these previous outfits: none";

  return `
Generate 3 COMPLETELY DIFFERENT outfits.

User:
Height: ${height}
Weight: ${weight}
Style: ${style}
Occasion: ${occasion}
Budget: ${budget}

Rules:
- Do NOT repeat common combos like "black tee + jeans"
- Each outfit must be UNIQUE
- Include trendy, minimal, and bold variation
- Make it fresh and different every time
- Outfit 1 must be Minimal
- Outfit 2 must be Streetwear
- Outfit 3 must be Bold / Trendy
${avoidList}
Seed: ${Date.now()}
`;
}

async function generateOutfits({
  openai,
  userInput,
  previousFits = [],
  model = "gpt-4o-mini",
}) {
  const prompt = buildOutfitPrompt({ ...userInput, previousFits });

  const response = await openai.chat.completions.create({
    model,
    temperature: 0.9,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response;
}

function getFallbackOutfits({ occasion, style }) {
  if (occasion === "gym") return ["gym_performance", "gym_minimal", "gym_street"];
  if (style === "streetwear") return ["street_layered", "street_mono", "street_bold"];
  if (style === "minimal") return ["minimal_neutral", "minimal_earth", "minimal_smart"];

  return ["daily_clean", "daily_smart", "daily_trendy"];
}

function buildShoppingLinks(baseLinks = {}) {
  return PROVIDERS.reduce((acc, provider) => {
    acc[provider] = baseLinks[provider] || "";
    return acc;
  }, {});
}

function formatProduct(type, price, links = {}) {
  return {
    type,
    price,
    links: buildShoppingLinks(links),
  };
}

const LINK_BUTTONS = [
  { key: "amazon", label: "Amazon", badge: "🟢 Best Price" },
  { key: "myntra", label: "Myntra", badge: "🔥 Trending" },
  { key: "ajio", label: "Ajio", badge: "⚡ Fast Delivery" },
  { key: "flipkart", label: "Flipkart", badge: "🟢 Best Price" },
  { key: "meesho", label: "Meesho", badge: "🔥 Trending" },
  { key: "hm", label: "H&M", badge: "⚡ Fast Delivery" },
  { key: "zara", label: "Zara", badge: "🔥 Trending" },
  { key: "tatacliq", label: "Tata Cliq", badge: "🟢 Best Price" },
];

const RETRY_ACTIONS = [
  { id: "try-bold", label: "🔄 Try Bold Fit", style: "bold" },
  { id: "try-budget", label: "🔄 Try Budget Fit", style: "budget" },
  { id: "try-premium", label: "🔄 Try Premium Fit", style: "premium" },
];

module.exports = {
  PROVIDERS,
  VARIATION_TYPES,
  LINK_BUTTONS,
  RETRY_ACTIONS,
  buildOutfitPrompt,
  generateOutfits,
  getFallbackOutfits,
  buildShoppingLinks,
  formatProduct,
};
