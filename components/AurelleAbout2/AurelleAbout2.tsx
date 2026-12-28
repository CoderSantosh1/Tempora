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


import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

function StatCounter({ target, suffix, line1, line2 }: AboutStatItem) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <div ref={ref}>
      <p
        className={`${AURELLE_FONTS.classes.accent} text-2xl sm:text-[1.9rem] leading-tight tracking-[0.03em] text-[var(--primary-bg,#E5C573)] font-semibold whitespace-nowrap`}
      >
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm leading-snug text-[#C4DBD5]">
        <span className="block">{line1}</span>
        <span className="block">{line2}</span>
      </p>
    </div>
  );
}

function AboutSection() {
  const { images, stats, cta } = live.about;

  return (
    <section
      id={live.about.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[var(--hero-bg,#0B0909)] border-t border-[var(--primary-bg,#C9A253)]/30 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-[#2E4540]/70 min-h-0 lg:min-h-[540px] xl:min-h-[600px]">
        {/* Editorial copy column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 bg-[var(--hero-bg,#0B0909)] flex items-center justify-start pl-4 xl:pl-6 pr-4 lg:pr-10 xl:pr-12 py-9 sm:py-12 lg:py-16"
        >
          <div className="w-full max-w-[520px]">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#E5C573)] font-medium">
                {live.about.eyebrow}
              </span>
              <span className="w-14 h-[1.5px] bg-[var(--primary-bg,#C9A253)]" aria-hidden="true" />
            </div>

            <h2
              className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase leading-[1.12] tracking-[0.06em] text-[#FFFFFF]`}
            >
              <span className="block">{live.about.titleLine1}</span>
              <span className="block mt-1">{live.about.titleLine2}</span>
            </h2>

            <p
              className={`mt-6 ${AURELLE_FONTS.classes.accent} italic text-xl sm:text-[1.45rem] leading-snug text-[var(--primary-bg,#E5C573)] font-normal`}
            >
              {live.about.tagline}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-[1.8] text-[#C8D6D2] font-light max-w-[460px]">
              {live.about.description}
            </p>

            <div className="w-full h-px bg-[#2E4540] my-9" />

            {/* Stats counter bar */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
              {stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={
                    idx === 0
                      ? "pr-2 sm:pr-4 border-r border-[#2E4540]"
                      : idx === 1
                        ? "px-1 sm:px-3 border-r border-[#2E4540]"
                        : "pl-1 sm:pl-2"
                  }
                >
                  <StatCounter {...stat} />
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href={cta.href}
                className="group inline-flex items-center gap-3 pb-2 border-b border-[var(--primary-bg,#C9A253)]/75 hover:border-[var(--primary-bg,#E5C573)] text-sm uppercase tracking-[0.16em] text-[#FFFFFF] hover:text-[var(--primary-bg,#E5C573)] font-medium transition-colors cursor-pointer"
              >
                <span>{cta.label}</span>
                <ArrowRight className="w-4 h-4 text-[var(--primary-bg,#E5C573)] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Atelier photo collage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 bg-[var(--hero-bg,#0B0909)] flex items-center justify-center lg:justify-end pl-4 lg:pl-10 xl:pl-12 pr-4 xl:pr-6 py-8 sm:py-12 lg:py-14 overflow-hidden"
        >
          <div className="relative w-full max-w-[620px]">
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[92%]"
            >
              <div className="relative border border-[var(--primary-bg,#C9A253)]/55 overflow-hidden bg-[var(--hero-bg,#0B0909)] shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                  src={getImageSrc(images.sketch.key)}
                  alt={images.sketch.alt}
                  className="w-full aspect-[16/10.4] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            <div className="relative z-10 flex items-start justify-between gap-4 sm:gap-7 -mt-8 sm:-mt-11 pl-3 sm:pl-7">
              <motion.div
                initial={{ opacity: 0, y: 26, x: -12 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[44%] shrink-0"
              >
                <div className="relative border border-[var(--primary-bg,#C9A253)]/55 overflow-hidden bg-[var(--hero-bg,#0B0909)] shadow-[0_20px_48px_rgba(0,0,0,0.8)]">
                  <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                    src={getImageSrc(images.tools.key)}
                    alt={images.tools.alt}
                    className="w-full aspect-[4/3.3] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28, x: 12 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[49%] shrink-0 mt-8 sm:mt-12"
              >
                <div className="relative border border-[var(--primary-bg,#C9A253)]/55 overflow-hidden bg-[var(--hero-bg,#0B0909)] shadow-[0_20px_48px_rgba(0,0,0,0.8)]">
                  <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                    src={getImageSrc(images.ring.key)}
                    alt={images.ring.alt}
                    className="w-full aspect-[4/3.3] object-cover object-center scale-125 transition-transform duration-700 hover:scale-[1.32]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "about",
  "eyebrow": "ABOUT US",
  "titleLine1": "A LEGACY OF",
  "titleLine2": "PRECISION",
  "tagline": "Swiss-crafted mechanical timepieces since 1998.",
  "description": "Every Tempora timepiece is hand-assembled in our Geneva atelier—uniting centuries of horological heritage with modern precision to craft mechanical heirlooms built to endure across generations.",
  "stats": [
    {
      "id": "heritage-years",
      "target": 25,
      "suffix": "+",
      "line1": "Years of",
      "line2": "Heritage"
    },
    {
      "id": "gia-certified",
      "target": 100,
      "suffix": "%",
      "line1": "Swiss",
      "line2": "Certified"
    },
    {
      "id": "bespoke-creations",
      "target": 500,
      "suffix": "+",
      "line1": "Limited",
      "line2": "Editions"
    }
  ],
  "cta": {
    "label": "CONTACT US",
    "href": "#contact"
  },
  "images": {
    "sketch": {
      "key": "assets/images/atelier-sketch.webp",
      "alt": "Tempora watchmaker workbench with loupe, tweezers, and open mechanical movement"
    },
    "tools": {
      "key": "assets/images/atelier-tools.webp",
      "alt": "Master watchmaker calibrating a Swiss mechanical caliber with precision tools"
    },
    "ring": {
      "key": "assets/images/atelier-watch.webp",
      "alt": "Finished rose gold emerald-dial Tempora luxury chronograph on dark obsidian backdrop"
    }
  }
};
export default function AurelleAbout2({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.about = data; const view = <AboutSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(AurelleAbout2 as any).editorFields = ["sectionId","eyebrow","titleLine1","titleLine2","tagline","description","stats","cta","images"];
(AurelleAbout2 as any).defaults = DEFAULTS;
