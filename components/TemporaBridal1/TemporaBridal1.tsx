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
function getVideoSrc(key: any) { return getImageSrc(key); }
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


import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function BridalSection() {
  const [zoomState, setZoomState] = useState<{
    active: boolean;
    nx: number;
    ny: number;
  }>({ active: false, nx: 0.5, ny: 0.5 });

  const zoomScale = live.bridal.zoomScale;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setZoomState({ active: true, nx, ny });
  };

  const handleMouseLeave = () => {
    setZoomState({ active: false, nx: 0.5, ny: 0.5 });
  };

  const panX = zoomState.active
    ? `${(0.5 - zoomState.nx) * (zoomScale - 1) * 100}%`
    : "0%";
  const panY = zoomState.active
    ? `${(0.5 - zoomState.ny) * (zoomScale - 1) * 100}%`
    : "0%";

  return (
    <section
      id={live.bridal.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[var(--hero-bg,#0B0909)] border-t border-[#2E4540] overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[340px] sm:min-h-[400px] md:min-h-[440px] lg:min-h-[480px] xl:min-h-[520px]">
        {/* Bridal zoom visual */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative min-w-0 lg:col-span-8 min-h-[240px] sm:min-h-[320px] lg:min-h-full overflow-hidden bg-[var(--hero-bg,#0B0909)] cursor-zoom-in"
        >
          <motion.img
            src={getImageSrc(live.bridal.image)}
            data-editor-media
            data-editor-media-type="image"
            data-editor-media-overlay="show"
            data-editor-media-src={getImageSrc(live.bridal.image)}
            alt={live.bridal.imageAlt}
            initial={false}
            animate={{
              scale: zoomState.active ? zoomScale : 1,
              x: panX,
              y: panY,
            }}
            transition={
              zoomState.active
                ? { duration: 0.14, ease: "easeOut" }
                : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-0 w-full h-full object-cover object-center origin-center will-change-transform"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[var(--hero-bg,#0B0909)]/20 via-transparent to-[var(--hero-bg,#0B0909)]/40 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--hero-bg,#0B0909)]/55 to-transparent pointer-events-none" />
        </motion.div>

        {/* Bridal info panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 lg:col-span-4 bg-[var(--hero-bg,#0B0909)] border-t lg:border-t-0 lg:border-l border-[var(--primary-bg,#C9A253)]/40 px-4 xl:px-6 py-7 sm:py-10 lg:py-12 flex flex-col items-center justify-center text-center"
        >
          <h2
            className={`${TEMPORA_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.1em] text-[#FFFFFF] leading-none`}
          >
            {live.bridal.title}
          </h2>

          <span
            className="w-12 h-[1.5px] bg-[var(--primary-bg,#C9A253)] my-4 sm:my-5"
            aria-hidden="true"
          />

          <p
            className={`${TEMPORA_FONTS.classes.accent} italic text-lg sm:text-[1.25rem] tracking-[0.03em] text-[#D7E6E2]`}
          >
            {live.bridal.tagline}
          </p>

          <a
            href={live.bridal.cta.href}
            className="group mt-7 sm:mt-8 inline-flex items-center gap-3 px-6 py-3 border border-[var(--primary-bg,#C9A253)]/80 bg-[#2E4540] hover:bg-[var(--primary-bg,#C9A253)] text-[var(--primary-bg,#E5C573)] hover:text-[var(--hero-bg,#0B0909)] text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer"
          >
            <span>{live.bridal.cta.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "bridal",
  "title": "BESPOKE",
  "tagline": "Grand Complications & Custom Dials",
  "zoomScale": 2.4,
  "image": "assets/images/bespoke-complication.webp",
  "imageAlt": "Tempora bespoke mechanical chronograph macro dial and bezel craftsmanship",
  "cta": {
    "label": "BOOK APPOINTMENT",
    "href": "#contact"
  }
};
export default function TemporaBridal1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.bridal = data; const view = <BridalSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(TemporaBridal1 as any).editorFields = ["sectionId","title","tagline","zoomScale","image","imageAlt","cta"];
(TemporaBridal1 as any).defaults = DEFAULTS;
