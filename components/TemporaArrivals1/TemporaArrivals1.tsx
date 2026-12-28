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


import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

function NewArrivalsSection() {
  const [perView, setPerView] = useState(4);
  const [paused, setPaused] = useState(false);
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>("mouse");

  const handleCardClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    cardKey: string
  ) => {
    e.preventDefault();
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!canHover || lastPointerTypeRef.current !== "mouse") {
      setRevealedKey((prev) => (prev === cardKey ? null : cardKey));
      return;
    }

    document
      .getElementById(live.contact.sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${live.contact.sectionId}`);
  };

  const items = live.arrivals.items;

  const total = items.length;
  const canSlide = total > perView;

  const [slideIndex, setSlideIndex] = useState(() => (canSlide ? total : 0));
  const [instantReset, setInstantReset] = useState(false);

  // Sync visible cards with viewport width
  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth >= 1024) setPerView(4);
      else if (window.innerWidth >= 640) setPerView(2);
      else setPerView(1);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  useEffect(() => {
    setInstantReset(true);
    setSlideIndex(canSlide ? total : 0);
  }, [canSlide, total]);

  useEffect(() => {
    if (!instantReset) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setInstantReset(false));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [instantReset]);

  const handleNext = useCallback(() => {
    if (!canSlide) return;
    setRevealedKey(null);
    setInstantReset(false);
    setSlideIndex((prev) => {
      const maxSafe = total * 3 - perView;
      return prev < maxSafe ? prev + 1 : prev;
    });
  }, [canSlide, total, perView]);

  const handlePrev = useCallback(() => {
    if (!canSlide) return;
    setRevealedKey(null);
    setInstantReset(false);
    setSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, [canSlide]);

  // Auto-advance carousel when idle
  useEffect(() => {
    if (paused || revealedKey !== null || !canSlide) return;
    const timer = setInterval(handleNext, live.arrivals.autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, revealedKey, canSlide, handleNext]);

  const trackItems = canSlide ? [...items, ...items, ...items] : items;
  const stepPercent = 100 / perView;

  return (
    <section
      id={live.arrivals.sectionId}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#2E4540] border-t border-[var(--primary-bg,#C9A253)]/40 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-10 lg:pt-12 pb-10 sm:pb-12 lg:pb-14">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center text-center mb-7 sm:mb-9"
        >
          <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#E5C573)] font-medium">
            {live.arrivals.eyebrow}
          </p>
          <h2
            className={`${TEMPORA_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.1em] text-[#FFFFFF] leading-tight`}
          >
            {live.arrivals.title}
          </h2>

          <div
            className="mt-3 flex flex-col items-center gap-1.5"
            aria-hidden="true"
          >
            <span className="w-20 h-[1.5px] bg-[var(--primary-bg,#E5C573)]" />
            <span className="w-10 h-px bg-[var(--hero-bg,#0B0909)]/45" />
          </div>

          {canSlide && (
            <div className="mt-6 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={live.arrivals.controls.prevAriaLabel}
                className="w-9 h-9 flex items-center justify-center border border-[var(--primary-bg,#C9A253)]/65 bg-[var(--hero-bg,#0B0909)] text-[var(--primary-bg,#E5C573)] hover:bg-[var(--primary-bg,#C9A253)] hover:border-[var(--primary-bg,#C9A253)] hover:text-[var(--hero-bg,#0B0909)] transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={live.arrivals.controls.nextAriaLabel}
                className="w-9 h-9 flex items-center justify-center border border-[var(--primary-bg,#C9A253)]/65 bg-[var(--hero-bg,#0B0909)] text-[var(--primary-bg,#E5C573)] hover:bg-[var(--primary-bg,#C9A253)] hover:border-[var(--primary-bg,#C9A253)] hover:text-[var(--hero-bg,#0B0909)] transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>

        {/* Infinite carousel track */}
        <div className="w-full overflow-hidden">
          <div className="-mx-2.5 lg:-mx-3">
            <motion.div
              className="flex"
              initial={false}
              animate={{ x: `-${slideIndex * stepPercent}%` }}
              transition={
                instantReset
                  ? { duration: 0 }
                  : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
              }
              onAnimationComplete={() => {
                if (!canSlide) return;
                if (slideIndex >= total * 2) {
                  setInstantReset(true);
                  setSlideIndex((prev) => prev - total);
                } else if (slideIndex < total) {
                  setInstantReset(true);
                  setSlideIndex((prev) => prev + total);
                }
              }}
            >
              {trackItems.map((piece, idx) => {
                const cardKey = `${piece.id}-${idx}`;
                const isRevealed = revealedKey === cardKey;
                return (
                  <div
                    key={cardKey}
                    className="shrink-0 w-full sm:w-1/2 lg:w-1/4 px-2.5 lg:px-3 min-w-0"
                  >
                    <article
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          setRevealedKey(cardKey);
                        }
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") {
                          setRevealedKey((prev) =>
                            prev === cardKey ? null : prev
                          );
                        }
                      }}
                      onPointerDown={(e) => {
                        lastPointerTypeRef.current = e.pointerType;
                      }}
                      className="select-none"
                    >
                      <a
                        href={`#${live.contact.sectionId}`}
                        onClick={(e) => handleCardClick(e, cardKey)}
                        aria-label={`Contact us about ${piece.name}`}
                        className="w-full flex flex-col items-center cursor-pointer"
                      >
                        <div
                          className={`relative w-full aspect-[4/4.1] sm:aspect-[4/4.3] lg:aspect-[4/4.5] overflow-hidden bg-[var(--hero-bg,#0B0909)] border shadow-[0_18px_42px_rgba(11,9,9,0.45)] transition-all duration-500 ${
                            isRevealed
                              ? "border-[var(--primary-bg,#E5C573)]"
                              : "border-[var(--primary-bg,#C9A253)]/40 hover:border-[var(--primary-bg,#E5C573)]/80"
                          }`}
                        >
                          <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                            src={getImageSrc(piece.image)}
                            alt={`${piece.name} — ${piece.subtitle}`}
                            className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                              isRevealed
                                ? "-translate-x-8 scale-105"
                                : "translate-x-0 scale-100"
                            }`}
                          />
                          <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                            src={getImageSrc(piece.hoverImage)}
                            alt={`${piece.name} ${live.arrivals.hoverAltSuffix}`}
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isRevealed ? "translate-x-0" : "translate-x-full"
                            }`}
                          />
                        </div>

                        <div className="mt-3 sm:mt-4 w-full text-center px-1">
                          <h3
                            className={`${TEMPORA_FONTS.classes.accent} text-[20px] sm:text-[22px] font-medium tracking-[0.02em] transition-colors line-clamp-1 ${
                              isRevealed ? "text-[var(--primary-bg,#E5C573)]" : "text-[#FFFFFF]"
                            }`}
                          >
                            {piece.name}
                          </h3>
                          <p className="mt-0.5 text-sm uppercase tracking-[0.08em] text-[var(--primary-bg,#E5C573)]/90 font-normal line-clamp-1">
                            {piece.metal}
                          </p>
                        </div>
                      </a>
                    </article>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "new-arrivals",
  "eyebrow": "LATEST TIMEPIECES",
  "title": "NEW ARRIVALS",
  "autoPlayMs": 2800,
  "controls": {
    "prevAriaLabel": "Previous timepiece",
    "nextAriaLabel": "Next timepiece"
  },
  "hoverAltSuffix": "worn on wrist",
  "items": [
    {
      "id": "emerald-chronographe",
      "name": "Tempora Emerald Chrono",
      "subtitle": "18K Rose Gold Sunburst Emerald Dial Chronograph",
      "metal": "18K Rose Gold",
      "image": "assets/images/new-arrival-emerald.webp",
      "hoverImage": "assets/images/hover-emerald.webp"
    },
    {
      "id": "nocturne-automatique",
      "name": "Calibre Nocturne Auto",
      "subtitle": "Integrated Steel Deep Blue Automatic Watch",
      "metal": "Brushed Stainless Steel",
      "image": "assets/images/new-arrival-nocturne.webp",
      "hoverImage": "assets/images/hover-nocturne.webp"
    },
    {
      "id": "sovereign-aurum-rose",
      "name": "Sovereign Aurum Rose",
      "subtitle": "Sculpted 18K Rose Gold Integrated Bracelet",
      "metal": "18K Rose Gold",
      "image": "assets/images/new-arrival-rose.webp",
      "hoverImage": "assets/images/hover-rose.webp"
    },
    {
      "id": "meridian-diver-300m",
      "name": "Meridian Diver 300M",
      "subtitle": "Ceramic Bezel Automatic Professional Diver",
      "metal": "316L Marine Steel",
      "image": "assets/images/new-arrival-diver.webp",
      "hoverImage": "assets/images/hover-diver.webp"
    },
    {
      "id": "geneve-heritage-gold",
      "name": "Genève Heritage Gold",
      "subtitle": "Diamond-Set 18K Yellow Gold Dress Classic",
      "metal": "18K Yellow Gold",
      "image": "assets/images/new-arrival-heritage.webp",
      "hoverImage": "assets/images/hover-heritage.webp"
    },
    {
      "id": "atelier-obsidian-chrono",
      "name": "Atelier Obsidian Chrono",
      "subtitle": "Multi-Register Tachymeter Mechanical Chronograph",
      "metal": "Titanium & Steel",
      "image": "assets/images/new-arrival-obsidian.webp",
      "hoverImage": "assets/images/hover-obsidian.webp"
    },
    {
      "id": "imperiale-perpetual",
      "name": "Imperiale Perpetual",
      "subtitle": "Dark Dial Complications Edition Automatic",
      "metal": "Forged Carbon & Steel",
      "image": "assets/images/new-arrival-perpetual.webp",
      "hoverImage": "assets/images/hover-perpetual.webp"
    }
  ]
};
export default function TemporaArrivals1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.arrivals = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <NewArrivalsSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(TemporaArrivals1 as any).editorFields = ["sectionId","eyebrow","title","autoPlayMs","controls","hoverAltSuffix","items"];
(TemporaArrivals1 as any).defaults = DEFAULTS;
