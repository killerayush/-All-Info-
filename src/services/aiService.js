import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

function safeJsonParse(payload) {
  try {
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

export async function generateOutfits(userInput, previousFits = []) {
  const seed = Date.now();

  const prompt = `
Generate 3 COMPLETELY DIFFERENT outfits for a user.

User:
Height: ${userInput.height}
Weight: ${userInput.weight}
Style: ${userInput.style}
Occasion: ${userInput.occasion}
Budget: ${userInput.budget}
Location: India

Rules:
- Outfit 1: Minimal
- Outfit 2: Streetwear
- Outfit 3: Bold/Trendy
- DO NOT repeat common combos like black tee + jeans
- Avoid these previous outfits: ${previousFits.join(",") || "none"}
- Each outfit must be unique
- Include item breakdown with price and platforms

Return JSON format:
{
  "outfits": [
    {
      "name": "",
      "items": [
        {
          "type": "",
          "price": "",
          "links": {
            "amazon": "",
            "myntra": "",
            "ajio": "",
            "flipkart": "",
            "meesho": "",
            "tatacliq": "",
            "hm": "",
            "zara": ""
          }
        }
      ],
      "totalPrice": "",
      "tip": ""
    }
  ]
}

Seed: ${seed}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.9,
  });

  const content = response?.choices?.[0]?.message?.content ?? "";
  const parsed = safeJsonParse(content);

  if (!parsed || !Array.isArray(parsed.outfits)) {
    throw new Error("Invalid outfit JSON returned from model");
  }

  return parsed;
}
