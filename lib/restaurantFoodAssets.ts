/** Theme Upload packs on S3: themes/{key}/assets/... */

const S3_THEMES =
  "https://lestow-uploads.s3.ap-south-1.amazonaws.com/themes";

/**
 * Theme Upload template keys (ZIP pack), not classic `template-*` ids.
 * Known family prefixes + timestamped keys (`…-20261017111559`).
 */
export function isThemeUploadTemplateId(templateId?: string | null): boolean {
  const id = String(templateId || "").trim();
  if (!id) return false;
  if (
    /^(restaurant-food-|wedding-|law-firm-|computer-repairing-|techverzo-|online-courses-|veyora-|veyra-studio-|consultezone-|consultez-|petlimb-|vorixreal-|appliance-repair-|move-nest-|plumbinghomeone-|plumbing-|joyvia-|sarenity-|weblance-|aanya-|mental-health-counsler-|mentalhealthcounsler-|ledger-|ledger1-|talentbridge-|fixaro-|fixaro1-|voltix-|startedge-|hirenz-|taxpro-|taxpro-new|aarogya-|constrix-|mavelle-)/i.test(
      id,
    )
  ) {
    return true;
  }
  // Packer often suffixes YYYYMMDDHHmmss
  if (/-[0-9]{14}$/.test(id)) return true;
  return false;
}

/** Classic shared stock — never mixed into Theme Upload media pickers. */
export const CLASSIC_EDITOR_STOCK_IMAGES = [
  "/bg1.jpg",
  "/bg2.jpg",
  "/blackbay.png",
  "/prod2.jpg",
  "/55.jpg",
  "/categories/realestate/bg1.jpg",
  "/categories/realestate/bg2.jpg",
  "/categories/realestate/BG3.jpg",
  "/categories/business/bg1.jpg",
  "/categories/business/bg2.jpg",
  "/categories/business/blackbay.png",
  "/categories/school/bg11.jpg",
  "/categories/school/bg22.jpg",
  "/categories/school/bg33.png",
] as const;

/** Family prefix for pack keys: computer-repairing-1 ↔ computer-repairing-2026… */
function themeUploadFamilyPrefix(templateId: string) {
  const id = String(templateId || "").trim().toLowerCase();
  if (!id) return "";
  const known = id.match(
    /^(restaurant-food|wedding|law-firm|computer-repairing|techverzo|online-courses|consultezone|consultez|veyora|veyra-studio|petlimb|vorixreal|appliance-repair|move-nest|plumbinghomeone|plumbing|joyvia|sarenity|weblance|aanya|mental-health-counsler|mentalhealthcounsler|ledger|ledger1|talentbridge|fixaro|fixaro1)/i,
  );
  if (known?.[1]) return known[1].toLowerCase();
  // timestamped pack key → strip -YYYYMMDDHHmmss
  return id.replace(/-[0-9]{14}$/, "");
}

function isThemeUploadPackUrl(src: string, templateId: string) {
  const t = src.trim();
  if (!/\/themes\//i.test(t)) return false;
  const packKey =
    (typeof window !== "undefined" &&
      (
        window as Window & { __LESTOW_THEME_ASSET_KEY__?: string }
      ).__LESTOW_THEME_ASSET_KEY__?.trim()) ||
    "";
  const keys = [templateId, packKey, resolveThemeUploadAssetKey()].filter(
    Boolean,
  );
  if (keys.some((k) => t.includes(`themes/${k}/`))) return true;
  const family = themeUploadFamilyPrefix(templateId || packKey);
  if (family && new RegExp(`/themes/${family}[-/]`, "i").test(t)) return true;
  return false;
}

/**
 * Image editor library: Theme Upload → only this pack’s S3 assets (+ user uploads).
 * Classic templates → page media + shared stock (not Theme Upload packs).
 */
const rememberedThemeMediaByTemplate = new Map<string, Set<string>>();

export function buildEditorMediaLibrarySources(options?: {
  initialValue?: string | null;
}): string[] {
  const initial = String(options?.initialValue || "").trim();
  let templateId = "";
  if (typeof window !== "undefined") {
    try {
      templateId =
        new URLSearchParams(window.location.search).get("templateId")?.trim() ||
        "";
      if (!templateId) {
        const pathKey = window.location.pathname.match(
          /\/theme\/([a-z0-9]+(?:-[a-z0-9]+)*)/i,
        );
        if (pathKey?.[1]) templateId = pathKey[1].trim();
      }
    } catch {
      templateId = "";
    }
  }
  const themeUpload = isThemeUploadTemplateId(templateId);

  const fromDom: string[] = [];
  if (typeof document !== "undefined") {
    const nodes = document.querySelectorAll<HTMLElement>(
      '[data-editor-media][data-editor-media-type="image"], [data-site-theme-root] img[src], [data-template-scroll] img[src]',
    );
    nodes.forEach((el) => {
      const src =
        el.dataset.editorMediaSrc ||
        el.getAttribute("src") ||
        el.getAttribute("data-editor-media-src") ||
        "";
      if (src.trim()) fromDom.push(src.trim());
    });
  }

  const classicStock = new Set(
    CLASSIC_EDITOR_STOCK_IMAGES.map((s) => s.toLowerCase()),
  );

  const keep = (src: string) => {
    const t = src.trim();
    if (!t) return false;
    if (t.startsWith("data:image/svg+xml")) return false; // logo placeholders
    const pathOnly = t.split(/[?#]/)[0].toLowerCase();
    if (!themeUpload) {
      // Classic: never list other Theme Upload packs
      if (/\/themes\//i.test(t)) return false;
      return true;
    }
    // Theme Upload: never classic leftovers (etacard, bg1, category stock…)
    if (classicStock.has(pathOnly)) return false;
    if (/\/categories\//i.test(pathOnly)) return false;
    if (/(^|\/)etacard\.png$/i.test(pathOnly)) return false;
    if (/\/themes\//i.test(t)) return isThemeUploadPackUrl(t, templateId);
    // User uploads & template images already on canvas (S3 / external https / blob / raster data URLs)
    if (/^(blob:|data:image\/)/i.test(t)) return true;
    if (/lestow-uploads\.s3/i.test(t) && !/\/themes\//i.test(t)) return true;
    if (/\/uploads\//i.test(t)) return true;
    if (/^https?:\/\//i.test(t)) return true;
    // Reject public-root junk (/etacard.png, /foo.webp from other templates)
    return false;
  };

  const stock = themeUpload ? [] : [...CLASSIC_EDITOR_STOCK_IMAGES];
  const initialOk =
    initial &&
    (!themeUpload ||
      isThemeUploadPackUrl(initial, templateId) ||
      /^(blob:|data:image\/)/i.test(initial) ||
      (/lestow-uploads\.s3/i.test(initial) && !/\/themes\//i.test(initial)) ||
      /\/uploads\//i.test(initial) ||
      (/^https?:\/\//i.test(initial) && !/\/themes\//i.test(initial)));

  const cacheKey = templateId || "__default__";
  let remembered = rememberedThemeMediaByTemplate.get(cacheKey);
  if (!remembered) {
    remembered = new Set<string>();
    rememberedThemeMediaByTemplate.set(cacheKey, remembered);
  }
  const validFromDom = fromDom.filter(keep);
  if (initialOk) remembered.add(initial);
  validFromDom.forEach((src) => remembered!.add(src));

  return Array.from(
    new Set(
      [
        initialOk ? initial : "",
        ...validFromDom,
        ...Array.from(remembered).filter(keep),
        ...stock,
      ].filter(Boolean),
    ),
  );
}

/** Nav-style breadcrumb titles when theme.json labels are short. */
export function themeUploadBreadcrumbTitle(pageId: string, label?: string) {
  const id = String(pageId || "").trim().toLowerCase();
  const pretty: Record<string, string> = {
    about: "About Us",
    services: "Our Services",
    "services-id-detail": "Service Details",
    blog: "Our Blog",
    blogs: "Our Blog",
    "blog-id-detail": "Blog Details",
    gallery: "Our Gallery",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact Us",
    book: "Book a Repair",
    enquiry: "Enquiry",
    "thank-you": "Thank You",
  };
  if (pretty[id]) return pretty[id];
  const trimmed = String(label || "").trim();
  if (trimmed) return trimmed;
  if (!id) return "Page";
  return id
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function themeUploadBreadcrumbFields(
  pageId: string,
  label?: string,
): { title: string; currentLabel: string; homeLabel: string; paths: Array<{ label: string; url?: string }> } {
  const title = themeUploadBreadcrumbTitle(pageId, label);
  return {
    title,
    currentLabel: title,
    homeLabel: "Home",
    paths: [{ label: "Home", url: "/" }, { label: title }],
  };
}

/** Any Theme Upload key from URL / query (wedding-…, restaurant-food-…). */
export function resolveThemeUploadAssetKey(): string {
  if (typeof window !== "undefined") {
    const w = window as Window & { __LESTOW_THEME_ASSET_KEY__?: string };
    if (w.__LESTOW_THEME_ASSET_KEY__?.trim()) {
      return w.__LESTOW_THEME_ASSET_KEY__.trim();
    }
    try {
      const pathKey = window.location.pathname.match(
        /\/theme\/([a-z0-9]+(?:-[a-z0-9]+)*)/i,
      );
      if (pathKey?.[1]) return pathKey[1];
      const q = new URLSearchParams(window.location.search).get("templateId");
      if (q && /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(q.trim())) return q.trim();
    } catch {
      /* ignore */
    }
  }
  return (
    process.env.NEXT_PUBLIC_RESTAURANT_THEME_KEY?.trim() || "restaurant-food-1"
  );
}

/** @deprecated use resolveThemeUploadAssetKey */
export function resolveRestaurantFoodThemeKey(): string {
  return resolveThemeUploadAssetKey();
}

export function restaurantFoodAssetBase(themeKey?: string) {
  const key = (themeKey || resolveThemeUploadAssetKey()).trim();
  return `${S3_THEMES}/${key}/assets`;
}

/** Alias — Theme Upload (any category) asset base */
export const themeUploadAssetBase = restaurantFoodAssetBase;

/** @deprecated use restaurantFoodAssetBase() — kept for older imports */
export const RESTAURANT_FOOD_ASSET_BASE = restaurantFoodAssetBase(
  "restaurant-food-1",
);

/** Pack URLs sometimes keep `http://localhost:4000/uploads/themes/...` — map to S3. */
export function rewriteLocalThemeUploadUrl(url: string): string {
  const t = String(url || "").trim();
  if (!t) return t;
  if (/localhost(?::\d+)?\/uploads\/themes\//i.test(t)) {
    return t.replace(
      /https?:\/\/localhost(?::\d+)?\/uploads\/themes\//i,
      `${S3_THEMES}/`,
    );
  }
  if (/127\.0\.0\.1(?::\d+)?\/uploads\/themes\//i.test(t)) {
    return t.replace(
      /https?:\/\/127\.0\.0\.1(?::\d+)?\/uploads\/themes\//i,
      `${S3_THEMES}/`,
    );
  }
  return t;
}

/** Map package paths like `/banner/hero.webp` → public S3 URL for active theme key. */
export function restaurantFoodAsset(path: string | undefined | null) {
  const raw = String(path || "").trim();
  if (!raw) return "";
  if (/^(data:|blob:)/i.test(raw)) return raw;
  if (/^https?:/i.test(raw)) return rewriteLocalThemeUploadUrl(raw);
  const cleaned = raw.replace(/^\.\//, "").replace(/^\/+/, "");
  const segments = cleaned.split("/").map((part) => encodeURIComponent(part));
  return `${restaurantFoodAssetBase()}/${segments.join("/")}`;
}

/** Alias for Theme Upload (wedding / restaurant / …) */
export const themeUploadAsset = restaurantFoodAsset;

/** True when preview/editor URL has a Theme Upload template key. */
export function isThemeUploadAssetContext(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as Window & { __LESTOW_THEME_ASSET_KEY__?: string };
  if (w.__LESTOW_THEME_ASSET_KEY__?.trim()) return true;
  try {
    const q = new URLSearchParams(window.location.search).get("templateId");
    if (q && isThemeUploadTemplateId(q)) return true;
    const pathKey = window.location.pathname.match(
      /\/theme\/([a-z0-9]+(?:-[a-z0-9]+)*)/i,
    );
    if (pathKey?.[1] && isThemeUploadTemplateId(pathKey[1])) return true;
  } catch {
    /* ignore */
  }
  return false;
}

/** @deprecated use isThemeUploadAssetContext */
export function isRestaurantFoodThemeContext(): boolean {
  return isThemeUploadAssetContext();
}

/**
 * Editor thumbnails: Theme Upload relative paths (`/gallery/1.webp`) → S3;
 * leave absolute / data URLs and other categories unchanged.
 */
export function resolveEditorMediaSrc(path: string | undefined | null) {
  const raw = String(path || "").trim();
  if (!raw) return "";
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  if (isThemeUploadAssetContext()) return themeUploadAsset(raw);
  return raw.startsWith("/") ? raw : `/${raw}`;
}

/** Deep-rewrite relative media strings inside section `data` for Theme Upload. */
export function mapThemeUploadAssetsInData<T>(data: T): T {
  const encodeAbs = (url: string) => {
    try {
      const u = new URL(url);
      u.pathname = u.pathname
        .split("/")
        .map((seg) => {
          if (!seg) return seg;
          try {
            return encodeURIComponent(decodeURIComponent(seg));
          } catch {
            return encodeURIComponent(seg);
          }
        })
        .join("/");
      return u.toString();
    } catch {
      return url.replace(/ /g, "%20");
    }
  };

  const walk = (value: unknown): unknown => {
    if (typeof value === "string") {
      const t = value.trim();
      if (!t) return value;
      if (/^(data:|blob:|#|mailto:|tel:)/i.test(t)) return value;
      if (/^https?:/i.test(t)) {
        // Pack URLs often keep raw spaces (`main logo/…`) which S3 rejects
        let encoded =
          /\s/.test(t) || /\/themes\//i.test(t) ? encodeAbs(t) : t;
        // Theme packs often ship localhost:4000/uploads/themes/... — rewrite to S3.
        encoded = rewriteLocalThemeUploadUrl(encoded);
        // Teach asset base from pack S3 key (e.g. computer-repairing-2026… vs …-1).
        // Never hijack a different theme family (law-firm-1 must not become lexora-*).
        if (typeof window !== "undefined" && /\/themes\//i.test(encoded)) {
          const m = encoded.match(/\/themes\/([^/]+)\//i);
          const packKey = m?.[1] ? decodeURIComponent(m[1]) : "";
          if (packKey) {
            const w = window as Window & { __LESTOW_THEME_ASSET_KEY__?: string };
            const current = w.__LESTOW_THEME_ASSET_KEY__?.trim() || "";
            if (!current) {
              w.__LESTOW_THEME_ASSET_KEY__ = packKey;
            } else if (/-[0-9]{14}$/.test(packKey)) {
              const familyOf = (k: string) =>
                k
                  .toLowerCase()
                  .replace(/-[0-9]{14}$/, "")
                  .replace(/-\d+$/, "");
              const curFam = familyOf(current);
              const packFam = familyOf(packKey);
              if (curFam && packFam && curFam === packFam) {
                w.__LESTOW_THEME_ASSET_KEY__ = packKey;
              }
            }
          }
        }
        return encoded;
      }
      if (/\.(webp|png|jpe?g|jfif|gif|svg|mp4|webm|avif)(\?|$)/i.test(t)) {
        return themeUploadAsset(t);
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
