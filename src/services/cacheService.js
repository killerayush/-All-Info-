import { db } from "./firebase";

const CACHE_COLLECTION = "cache";

export async function getCachedOutfit(inputHash) {
  if (!db) return null;

  const doc = await db.collection(CACHE_COLLECTION).doc(inputHash).get();
  if (!doc.exists) return null;

  return doc.data();
}

export async function saveCache(inputHash, data) {
  if (!db) return;

  await db.collection(CACHE_COLLECTION).doc(inputHash).set({
    ...data,
    createdAt: Date.now(),
  });
}

export async function getRecentOutfitNames(inputHash, limit = 5) {
  if (!db) return [];

  const doc = await db.collection(CACHE_COLLECTION).doc(inputHash).get();
  if (!doc.exists) return [];

  const outfits = doc.data()?.data?.outfits || [];
  return outfits.map((fit) => fit.name).filter(Boolean).slice(0, limit);
}
