'use client';
const live: any = {};
const AURELLE_FONTS = {"stylesheet":"https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap","classes":{"heading":"font-['Cinzel',Georgia,serif]","accent":"font-['EB_Garamond',Georgia,serif]","body":"font-['Jost',system-ui,sans-serif]"}};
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
function ensureAurelleTheme() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("aurelle-fonts")) {
    const link = document.createElement("link");
    link.id = "aurelle-fonts";
    link.rel = "stylesheet";
    link.href = AURELLE_FONTS.stylesheet;
    document.head.appendChild(link);
  }
  if (document.getElementById("aurelle-theme")) return;
  const style = document.createElement("style");
  style.id = "aurelle-theme";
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
  ensureAurelleTheme();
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


import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function JewellerySection() {
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>("mouse");

  return (
    <section
      id={live.jewellery.sectionId}
      className="w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#2E4540] border-t border-[var(--primary-bg,#C9A253)]/40 overflow-hidden"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1600px] mx-auto pt-8 sm:pt-11 pb-6 sm:pb-8 px-6 text-center flex flex-col items-center"
      >
        <p className="mb-2.5 text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#E5C573)] font-medium">
          {live.jewellery.eyebrow}
        </p>
        <h2
          className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.12em] text-[#FFFFFF] leading-tight`}
        >
          {live.jewellery.title}
        </h2>
        <div
          className="mt-3.5 flex flex-col items-center gap-1.5"
          aria-hidden="true"
        >
          <span className="w-20 h-[1.5px] bg-[var(--primary-bg,#E5C573)]" />
          <span className="w-10 h-px bg-[var(--hero-bg,#0B0909)]/45" />
        </div>
      </motion.div>

      {/* Category gallery */}
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--primary-bg,#C9A253)]/25 border-t border-[var(--primary-bg,#C9A253)]/30">
        {live.jewellery.panels.map((panel, idx) => {
          const isRevealed = activePanel === panel.id;
          return (
            <motion.div
              key={panel.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  setActivePanel(panel.id);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") {
                  setActivePanel((prev) => (prev === panel.id ? null : prev));
                }
              }}
              onPointerDown={(e) => {
                lastPointerTypeRef.current = e.pointerType;
              }}
              onClick={() => {
                const canHover = window.matchMedia(
                  "(hover: hover) and (pointer: fine)"
                ).matches;
                if (!canHover || lastPointerTypeRef.current !== "mouse") {
                  setActivePanel((prev) =>
                    prev === panel.id ? null : panel.id
                  );
                }
              }}
              className="relative min-w-0 h-[250px] sm:h-[310px] md:h-[350px] lg:h-[390px] xl:h-[430px] overflow-hidden bg-[var(--hero-bg,#0B0909)] cursor-pointer select-none"
            >
              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                src={getImageSrc(panel.image)}
                alt={panel.alt}
                className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                  isRevealed
                    ? "-translate-y-6 scale-105"
                    : "translate-y-0 scale-100"
                }`}
              />

              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                src={getImageSrc(panel.hoverImage)}
                alt={panel.hoverAlt}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isRevealed ? "translate-y-0" : "translate-y-full"
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[var(--hero-bg,#0B0909)]/92 via-[var(--hero-bg,#0B0909)]/22 to-transparent pointer-events-none z-10" />

              <div className="absolute bottom-2.5 sm:bottom-3.5 left-4 right-4 xl:left-6 xl:right-6 z-20">
                <div className="flex items-center gap-3">
                  <h3
                    className={`${AURELLE_FONTS.classes.heading} text-2xl sm:text-[1.8rem] font-normal tracking-[0.02em] transition-colors duration-300 ${
                      isRevealed ? "text-[var(--primary-bg,#E5C573)]" : "text-[#FFFFFF]"
                    }`}
                  >
                    {panel.title}
                  </h3>
                  <a
                    href={`#${live.contact.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      document
                        .getElementById(live.contact.sectionId)
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      window.history.replaceState(
                        null,
                        "",
                        `#${live.contact.sectionId}`
                      );
                    }}
                    aria-label={`Contact us about ${panel.title}`}
                    className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      isRevealed
                        ? "border-[var(--primary-bg,#E5C573)] bg-[var(--primary-bg,#C9A253)] text-[var(--hero-bg,#0B0909)] hover:bg-[var(--primary-bg,#E5C573)] translate-x-0.5"
                        : "border-[var(--primary-bg,#C9A253)]/70 bg-[var(--hero-bg,#0B0909)]/45 text-[var(--primary-bg,#E5C573)] hover:bg-[var(--primary-bg,#C9A253)] hover:border-[var(--primary-bg,#C9A253)] hover:text-[var(--hero-bg,#0B0909)]"
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
                {isRevealed ? (
                  <motion.div
                    layoutId="jewellery-active-bar"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="mt-1 h-[1.5px] w-14 bg-[var(--primary-bg,#E5C573)]"
                  />
                ) : (
                  <div className="mt-1 h-[1.5px] w-0 bg-[var(--primary-bg,#E5C573)]" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "jewellery",
  "eyebrow": "FINE CATEGORIES",
  "title": "TIMEPIECES",
  "panels": [
    {
      "id": "chronographs",
      "title": "Chronographs",
      "image": "assets/images/cat-chronographs.webp",
      "hoverImage": "assets/images/cat-chronographs-hover.webp",
      "alt": "Tempora luxury mechanical chronographs collection",
      "hoverAlt": "Tempora precision tachymeter chronograph closeup"
    },
    {
      "id": "automatic",
      "title": "Automatic",
      "image": "assets/images/cat-automatic.webp",
      "hoverImage": "assets/images/cat-automatic-hover.webp",
      "alt": "Tempora classic automatic leather-strap watches",
      "hoverAlt": "Master watchmaker calibrating automatic watch caliber"
    },
    {
      "id": "diver",
      "title": "Diver",
      "image": "assets/images/cat-diver.webp",
      "hoverImage": "assets/images/cat-diver-hover.webp",
      "alt": "Tempora professional marine steel diver watches",
      "hoverAlt": "Tempora diver timepiece presented in emerald collector box"
    },
    {
      "id": "dress",
      "title": "Dress Watches",
      "image": "assets/images/cat-dress.webp",
      "hoverImage": "assets/images/cat-dress-hover.webp",
      "alt": "Tempora ultra-thin gold bezel black dial dress watches",
      "hoverAlt": "Tempora boutique display showcasing dress timepieces"
    }
  ]
};
export default function AurelleJewellery2({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.jewellery = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <JewellerySection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(AurelleJewellery2 as any).editorFields = ["sectionId","eyebrow","title","panels"];
(AurelleJewellery2 as any).defaults = DEFAULTS;
