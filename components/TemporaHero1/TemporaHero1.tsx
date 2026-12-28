'use client';
const live: any = {};
const TEMPORA_FONTS = {"stylesheet":"https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap","classes":{"heading":"font-['Cinzel',Georgia,serif]","accent":"font-['EB_Garamond',Georgia,serif]","body":"font-['Jost',system-ui,sans-serif]"}};
const PAGE_SECTION_ORDER = ["home","about","new-arrivals","gold-diamond","collections","bridal","jewellery","contact"];
type SocialIconKey = "instagram" | "facebook" | "youtube" | "twitter";
type AboutStatItem = { id?: string; target: number; suffix?: string; line1: string; line2: string };
function getImageSrc(key: any) {
  if (typeof key !== "string" || !key) return "";
  if (/^(https?:|blob:|data:)/i.test(key) || key.startsWith("assets/")) return key;
  if (key.startsWith("/images/") || key.startsWith("/videos/")) return "assets" + key;
  return (live.images && live.images[key]) || (live.videos && live.videos[key]) || key;
}
const DEFAULT_HERO_IMAGE = "assets/images/hero-watch.webp";
function getVideoSrc(key: any) {
  if (typeof key !== "string" || !key.trim()) return "";
  const t = key.trim();
  if (/hero-ring\.mp4/i.test(t)) return "";
  return getImageSrc(t);
}
function ensureTemporaTheme() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("tempora-fonts")) {
    const link = document.createElement("link");
    link.id = "tempora-fonts";
    link.rel = "stylesheet";
    link.href = TEMPORA_FONTS.stylesheet;
    document.head.appendChild(link);
  }
  if (document.getElementById("tempora-theme")) return;
  const style = document.createElement("style");
  style.id = "tempora-theme";
  style.textContent = "[data-site-theme-root]{font-family:var(--font-body,Jost,system-ui,sans-serif);color:var(--foreground,#EDF3F1);background:var(--hero-bg,#0B0909)}[data-site-theme-root] h1,[data-site-theme-root] h2,[data-site-theme-root] h3,[data-site-theme-root] h4,[data-site-theme-root] h5,[data-site-theme-root] h6{font-family:var(--font-heading,'Cinzel',Georgia,serif)}";
  document.head.appendChild(style);
}
import { mapThemeUploadAssetsInData } from "../../../lib/restaurantFoodAssets";
function normalizePackMedia(value: any): any {
  if (typeof value === "string") {
    const t = value.trim();
    if (/^assets\//i.test(t) && /\.(webp|png|jpe?g|gif|svg|avif|mp4|webm)(\?|$)/i.test(t)) return t.replace(/^assets\//i, "");
    return value;
  }
  if (Array.isArray(value)) return value.map(normalizePackMedia);
  if (value && typeof value === "object") {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) out[k] = normalizePackMedia(v);
    return out;
  }
  return value;
}
function mergePackContent(incoming: any, defaults: any) {
  const base = { ...defaults };
  const srcIn = incoming && typeof incoming === "object" ? incoming : {};
  for (const [k, v] of Object.entries(srcIn)) {
    if (v == null || v === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
      base[k] = { ...base[k], ...v };
    } else {
      base[k] = v;
    }
  }
  return mapThemeUploadAssetsInData(normalizePackMedia(base));
}
function boot(content: any, defaults: any) {
  ensureTemporaTheme();
  live.images = {"logo": "assets/images/tempora-logo-full.webp", "heroWatch": "assets/images/hero-watch.webp", "atelierSketch": "assets/images/atelier-sketch.webp", "atelierTools": "assets/images/atelier-tools.webp", "atelierRing": "assets/images/atelier-watch.webp", "newArrivalChain": "assets/images/new-arrival-emerald.webp", "hoverChain": "assets/images/hover-emerald.webp", "newArrivalRing": "assets/images/new-arrival-nocturne.webp", "hoverRing": "assets/images/hover-nocturne.webp", "newArrivalEarringsSunburst": "assets/images/new-arrival-rose.webp", "hoverEarringsSunburst": "assets/images/hover-rose.webp", "newArrivalCuff": "assets/images/new-arrival-diver.webp", "hoverCuff": "assets/images/hover-diver.webp", "newArrivalBaguetteBand": "assets/images/new-arrival-heritage.webp", "hoverBaguetteBand": "assets/images/hover-heritage.webp", "newArrivalHoops": "assets/images/new-arrival-obsidian.webp", "hoverHoops": "assets/images/hover-obsidian.webp", "newArrivalBraidedBracelet": "assets/images/new-arrival-perpetual.webp", "hoverBraidedBracelet": "assets/images/hover-perpetual.webp", "jewelleryRings": "assets/images/cat-chronographs.webp", "jewelleryRingsHover": "assets/images/cat-chronographs-hover.webp", "jewelleryNecklaces": "assets/images/cat-automatic.webp", "jewelleryNecklacesHover": "assets/images/cat-automatic-hover.webp", "jewelleryEarrings": "assets/images/cat-diver.webp", "jewelleryEarringsHover": "assets/images/cat-diver-hover.webp", "jewelleryBracelets": "assets/images/cat-dress.webp", "jewelleryBraceletsHover": "assets/images/cat-dress-hover.webp", "collectionRoyalHeritage": "assets/images/collection-heritage.webp", "collectionNocturne": "assets/images/collection-nocturne.webp", "collectionSculpturalGold": "assets/images/collection-sculptural.webp", "bridalEmeraldSuite": "assets/images/bespoke-complication.webp", "goldDiamondDiamonds": "assets/images/craft-movements.webp", "goldDiamond22k": "assets/images/craft-gold-cases.webp", "boutiqueMarble": "assets/images/boutique-marble.webp"};
  live.videos = {};
  return mergePackContent(content, defaults);
}


import React from "react";
import { LayoutGroup, MotionConfig } from "framer-motion";

interface MotionProviderProps {
  children: React.ReactNode;
}

function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>{children}</LayoutGroup>
    </MotionConfig>
  );
}


import { motion } from "framer-motion";

function HeroSection() {
  const videoSrc = getVideoSrc(live.hero.video);
  const heroImgSrc = getImageSrc(live.hero.heroImage || live.hero.poster || live.images?.heroWatch || DEFAULT_HERO_IMAGE);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoSrc) return;
    el.muted = true;
    el.defaultMuted = true;
    try {
      el.load();
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {}
  }, [videoSrc]);

  return (
    <section
      id={live.hero.sectionId}
      aria-label={live.hero.ariaLabel}
      className="relative w-full scroll-mt-0 h-[54dvh] sm:h-[66dvh] md:h-[76dvh] lg:h-dvh min-h-[320px] sm:min-h-[420px] lg:min-h-[600px] max-h-[560px] sm:max-h-[680px] lg:max-h-[900px] pt-[54px] sm:pt-[60px] xl:pt-20 bg-[#000000] overflow-hidden flex items-center justify-center"
    >
      {/* Hero watch showcase stage */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[1600px] mx-auto h-full flex items-center justify-center overflow-hidden"
      >
        <motion.div
          className="w-full h-full flex items-center justify-center will-change-transform"
          animate={{
            scale: [1.06, 1.18, 1.12, 1.22, 1.08, 1.15, 1.06],
            x: ["-3%", "2%", "-2%", "3%", "-1%", "2%", "-3%"],
            y: ["1%", "-2%", "2%", "-1%", "1%", "-2%", "1%"],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.16, 0.34, 0.52, 0.7, 0.86, 1],
          }}
        >
          {videoSrc ? (
            <video
              ref={videoRef}
              key={videoSrc}
              src={videoSrc}
              poster={heroImgSrc || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              data-editor-media
              data-editor-media-type="video"
              data-editor-media-overlay="show"
              data-editor-media-src={videoSrc}
              className="w-full h-full object-cover object-center brightness-105 contrast-110 saturate-105"
            >
              <source src={videoSrc} data-editor-media data-editor-media-type="video" data-editor-media-overlay="show" data-editor-media-src={videoSrc} type={live.hero.videoType || "video/mp4"} />
            </video>
          ) : (
            <img
              src={heroImgSrc}
              alt={live.hero.heroImageAlt || live.hero.ariaLabel}
              data-editor-media
              data-editor-media-type="image"
              data-editor-media-overlay="show"
              data-editor-media-src={heroImgSrc}
              className="w-full h-full object-cover object-center brightness-105 contrast-108 saturate-105"
            />
          )}
        </motion.div>
        {/* Subtle dark vignette for luxury depth */}
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(11,9,9,0.68)_100%)]"
          aria-hidden="true"
        />
      </motion.div>

      {/* Bottom gold divider */}
      <div
        className="absolute inset-x-0 bottom-0 h-[2px] z-[2] pointer-events-none bg-gradient-to-r from-transparent via-[var(--primary-bg,#C9A253)]/85 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "home",
  "ariaLabel": "Tempora Haute Horlogerie Showcase",
  "heroImage": "assets/images/hero-watch.webp",
  "heroImageAlt": "Tempora 18K rose gold emerald-dial mechanical chronograph showcase",
  "video": "",
  "videoType": "video/mp4"
};
export default function TemporaHero1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.hero = data; const view = <HeroSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(TemporaHero1 as any).editorFields = ["sectionId","ariaLabel","heroImage","heroImageAlt","video","videoType"];
(TemporaHero1 as any).defaults = DEFAULTS;
