/**
 * Local Vite preview shim for `lib/restaurantFoodAssets`.
 * Maps relative pack asset paths (e.g. "images/hero-watch.webp" or "assets/images/hero-watch.webp")
 * directly to `/assets/...` served from this folder's `assets/` directory.
 * The real `lib/restaurantFoodAssets.ts` remains untouched for Lestow Theme Upload.
 */
export function mapThemeUploadAssetsInData<T>(data: T): T {
  const walk = (value: unknown): unknown => {
    if (typeof value === "string") {
      const t = value.trim();
      if (!t || /^(https?:|data:|blob:|#|mailto:|tel:)/i.test(t)) return value;
      if (/\.(webp|png|jpe?g|jfif|gif|svg|mp4|webm|avif)(\?|$)/i.test(t)) {
        const cleaned = t
          .replace(/^\.\//, "")
          .replace(/^\/+/, "")
          .replace(/^assets\//i, "");
        return `/assets/${cleaned}`;
      }
      return value;
    }
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        out[k] = walk(v);
      }
      return out;
    }
    return value;
  };
  return walk(data) as T;
}
