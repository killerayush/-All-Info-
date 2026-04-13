# VYXEN Backend (Production Foundation)

## Included modules

- `src/services/aiService.js`
  - Uses `gpt-4o-mini` with `temperature: 0.9`.
  - Enforces outfit diversity (Minimal, Streetwear, Bold/Trendy).
  - Injects `Seed: Date.now()` and avoids previous outfit names.
  - Parses JSON response and validates shape.

- `src/services/cacheService.js`
  - Firestore-based cache read/write.
  - Added `getRecentOutfitNames` for anti-repeat memory.

- `src/services/fallbackService.js`
  - Dynamic fallback by `occasion` and `style`.

- `src/utils/hash.js`
  - MD5 hash helper for cache keys.

- `src/pages/api/generate.js`
  - Next.js API route:
    - checks TTL cache
    - loads recent outfit names
    - generates AI outfits
    - saves cache
    - returns smart fallback on failure

- `src/components/ItemLinks.jsx`
  - Horizontal multi-link UI renderer.

- `src/components/RetryStyleButtons.jsx`
  - UI actions for Bold/Budget/Premium regeneration.
