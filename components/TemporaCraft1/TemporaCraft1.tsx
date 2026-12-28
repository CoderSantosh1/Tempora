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

function CraftsmanshipSection() {
  const [activeSide, setActiveSide] = useState<"diamonds" | "gold">(
    live.craft.cards[0]?.id ?? "diamonds"
  );

  const scrollToContact = () => {
    document
      .getElementById(live.contact.sectionId)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id={live.craft.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[var(--hero-bg,#0B0909)] border-t border-[#2E4540] overflow-hidden"
    >
      {/* Split craftsmanship showcase */}
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#2E4540]/75">
        {live.craft.cards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setActiveSide(card.id)}
            onClick={scrollToContact}
            className="group relative min-w-0 min-h-[260px] sm:min-h-[340px] md:min-h-[380px] lg:min-h-[430px] xl:min-h-[470px] overflow-hidden bg-[var(--hero-bg,#0B0909)] cursor-pointer"
          >
            {activeSide === card.id && (
              <motion.div
                layoutId="craftsmanship-active-accent"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="absolute inset-x-0 top-0 h-[2px] bg-[var(--primary-bg,#E5C573)] z-20 pointer-events-none"
                aria-hidden="true"
              />
            )}

            <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
              src={getImageSrc(card.image)}
              alt={card.alt}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--hero-bg,#0B0909)] via-[var(--hero-bg,#0B0909)]/60 to-transparent pointer-events-none" />

            <div className="absolute bottom-3 sm:bottom-5 lg:bottom-6 left-4 xl:left-6 z-10">
              <p className="text-sm uppercase tracking-[0.16em] text-[var(--primary-bg,#E5C573)]">
                {card.eyebrow}
              </p>
              <h2
                className={`mt-1 sm:mt-2 ${TEMPORA_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.06em] text-[#FFFFFF] leading-none`}
              >
                {card.title}
              </h2>
              <a
                href={card.ctaHref}
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="mt-2 sm:mt-3.5 inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-[var(--primary-bg,#E5C573)] group-hover:text-[#FFFFFF] transition-colors"
              >
                <span>{card.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "gold-diamond",
  "cards": [
    {
      "id": "diamonds",
      "eyebrow": "01 / CALIBRE",
      "title": "MOVEMENTS",
      "image": "assets/images/craft-movements.webp",
      "alt": "Master watchmaker inspecting intricate Swiss mechanical watch gears",
      "ctaLabel": "Contact Us",
      "ctaHref": "#contact"
    },
    {
      "id": "gold",
      "eyebrow": "02 / METALLURGY",
      "title": "18K GOLD CASES",
      "image": "assets/images/craft-gold-cases.webp",
      "alt": "Hand-finished 18K rose gold integrated watch case and bracelet",
      "ctaLabel": "Contact Us",
      "ctaHref": "#contact"
    }
  ]
};
export default function TemporaCraft1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.craft = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <CraftsmanshipSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(TemporaCraft1 as any).editorFields = ["sectionId","cards"];
(TemporaCraft1 as any).defaults = DEFAULTS;
