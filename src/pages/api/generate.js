import { generateOutfits } from "../../services/aiService";
import {
  getCachedOutfit,
  getRecentOutfitNames,
  saveCache,
} from "../../services/cacheService";
import { getFallback } from "../../services/fallbackService";
import { generateHash } from "../../utils/hash";

const CACHE_TTL_MS = 60_000;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const userInput = req.body || {};
  const hash = generateHash(userInput);

  const cached = await getCachedOutfit(hash);
  if (cached && Date.now() - cached.createdAt < CACHE_TTL_MS) {
    return res.json({ source: "cache", data: cached.data });
  }

  try {
    const previousFits = await getRecentOutfitNames(hash);
    const outfits = await generateOutfits(userInput, previousFits);

    await saveCache(hash, { data: outfits });

    return res.json({ source: "ai", data: outfits });
  } catch (error) {
    console.error("generate route failed", error);
    const fallback = getFallback(userInput);

    return res.json({ source: "fallback", data: fallback });
  }
}
