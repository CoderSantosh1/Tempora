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


import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowUp, ArrowRight } from "lucide-react";

function Navbar() {
  const header = live.header; const scrollToTop = live.scrollToTop;
  const [activeSection, setActiveSection] = useState<string>(
    PAGE_SECTION_ORDER[0] ?? "home"
  );
  const [scrolled, setScrolled] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const leftNavItems = header.navLinks.slice(0, 4);
  const rightNavItems = header.navLinks.slice(4);
  const logoSrc = getImageSrc(header.logoImage || header.image || header.logo);
  const cta = header.contactCta;
  const ctaLabel = typeof cta === "string" ? cta : (cta?.label || cta?.text || "Contact Us");
  const ctaHref = typeof cta === "string" ? "#contact" : (cta?.href || cta?.url || "#contact");

  // Track scroll progress and active section
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowTopBtn(y > 320);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
      );

      if (y < 200) {
        setActiveSection(PAGE_SECTION_ORDER[0] ?? "home");
        return;
      }

      if (docHeight > 0 && y >= docHeight - 60) {
        setActiveSection(
          PAGE_SECTION_ORDER[PAGE_SECTION_ORDER.length - 1] ?? "contact"
        );
        return;
      }

      const triggerPoint = y + window.innerHeight * 0.35;
      let current = PAGE_SECTION_ORDER[0] ?? "home";
      for (const id of PAGE_SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerPoint) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleScrollToTop = () => {
    setActiveSection(PAGE_SECTION_ORDER[0] ?? "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", header.homeHref);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    href: string,
    closeMobile = false
  ) => {
    if (closeMobile) {
      setMobileOpen(false);
    }
    const cleanHref = String(href || "").trim();
    const hashIdx = cleanHref.indexOf("#");
    if (hashIdx === -1) return;
    const hash = cleanHref.slice(hashIdx);
    e.preventDefault();
    setActiveSection(sectionId);

    const targetId = hash.slice(1) || sectionId;
    window.setTimeout(() => {
      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const target =
          document.getElementById(targetId) ||
          document.getElementById(sectionId) ||
          document.querySelector(`[data-section-id="${targetId}"]`);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      try {
        window.history.replaceState(null, "", hash);
      } catch {
        /* ignore */
      }
    }, closeMobile ? 60 : 0);
  };

  const isInEditor =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/editor");

  const bgType = String(header.headerBackgroundType || "").toLowerCase();
  const bgSolid = typeof header.headerBackgroundColor === "string" ? header.headerBackgroundColor.trim() : "";
  const bgGrad = typeof header.headerGradientColor === "string" ? header.headerGradientColor.trim() : "";
  const customTextColor = typeof header.headerTextColor === "string" ? header.headerTextColor.trim() : "";
  const hasCustomBg = Boolean(bgSolid || bgGrad || bgType === "gradient");
  const wingStyle: React.CSSProperties | undefined =
    hasCustomBg || customTextColor
      ? {
          ...(hasCustomBg
            ? {
                background:
                  bgType === "gradient"
                    ? `linear-gradient(90deg, ${bgSolid || "#2E4540"}, ${bgGrad || bgSolid || "#1a2b27"})`
                    : bgSolid || "#2E4540",
              }
            : {}),
          ...(customTextColor ? { color: customTextColor } : {}),
        }
      : undefined;

  const wingSurface =
    (hasCustomBg
      ? "backdrop-blur-md border-[var(--primary-bg,#C9A253)]/40"
      : scrolled
        ? "bg-[#2E4540]/95 backdrop-blur-xl border-[var(--primary-bg,#C9A253)]/50 shadow-[0_12px_32px_rgba(11,9,9,0.5)]"
        : "bg-[#2E4540]/85 backdrop-blur-md border-[var(--primary-bg,#C9A253)]/40") +
    (customTextColor ? " [&_a:not([data-cta])]:!text-inherit" : "");

  return (
    <>
      {/* Top scroll progress bar */}
      <div
        className="fixed top-0 inset-x-0 h-[3px] z-[60] bg-[var(--hero-bg,#0B0909)]/60 pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="w-full h-full origin-left bg-gradient-to-r from-[var(--primary-bg,#C9A253)] via-[var(--primary-bg,#E5C573)] to-[var(--primary-bg,#C9A253)]"
          initial={false}
          animate={{ scaleX: scrollProgress }}
          transition={{ duration: 0.12, ease: "easeOut" }}
        />
      </div>

      <header className={isInEditor ? "relative inset-x-0 z-20 overflow-visible py-3" : "fixed top-0 xl:top-6 inset-x-0 z-50 overflow-visible"}>
        {/* Mobile and tablet bar */}
        <div
          className={`xl:hidden w-full max-w-full h-[54px] sm:h-[60px] px-4 sm:px-6 flex items-center justify-between border-y overflow-hidden transition-all duration-500 ${wingSurface}`}
          style={wingStyle}
        >
          <a
            href={header.homeHref}
            onClick={(e) => handleNavClick(e, "home", header.homeHref)}
            aria-label={header.homeAriaLabel}
            className="inline-flex items-center py-0 focus:outline-none shrink-0"
          >
            <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
              src={logoSrc} data-editor-media-role="logo" data-editor-media-src={logoSrc}
              alt={header.logoAlt}
              className="h-12 sm:h-[52px] w-auto object-contain"
            />
          </a>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={ctaHref}
              onClick={(e) =>
                handleNavClick(e, "contact", ctaHref)
              }
              className="hidden sm:inline-flex items-center gap-2.5 bg-[var(--primary-bg,#C9A253)] hover:bg-[var(--primary-bg,#E5C573)] text-[var(--hero-bg,#0B0909)] px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-[var(--primary-bg,#C9A253)]/55 bg-[var(--hero-bg,#0B0909)]/30 text-[var(--primary-bg,#E5C573)] hover:bg-[var(--primary-bg,#C9A253)] hover:text-[var(--hero-bg,#0B0909)] transition-colors cursor-pointer"
              aria-label={header.openMenuAriaLabel}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop split navigation */}
        <div className="hidden xl:flex relative w-full max-w-[1600px] mx-auto px-0 h-[64px] items-center justify-center overflow-visible">
          <nav
            aria-label={header.leftNavAriaLabel}
            className={`relative z-10 flex flex-1 min-w-0 h-full items-center justify-between gap-3 xl:gap-4 2xl:gap-6 pl-4 xl:pl-6 2xl:pl-10 pr-4 xl:pr-6 2xl:pr-8 border-y overflow-hidden transition-all duration-500 ${wingSurface}`}
            style={wingStyle}
          >
            {leftNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  className={`relative py-1 text-sm uppercase tracking-[0.07em] 2xl:tracking-[0.1em] whitespace-nowrap transition-colors duration-300 ${
                    isActive
                      ? "text-[var(--primary-bg,#E5C573)] font-semibold"
                      : "text-[#FFFFFF]/90 hover:text-[var(--primary-bg,#E5C573)] font-normal"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[var(--primary-bg,#E5C573)] rounded-full origin-center"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Center brand logo */}
          <div className="relative z-30 shrink-0 mx-2 flex items-center justify-center overflow-visible">
            <a
              href={header.homeHref}
              onClick={(e) => handleNavClick(e, "home", header.homeHref)}
              aria-label={header.homeAriaLabel}
              className="group relative flex items-center justify-center px-3 py-1.5 rounded-sm bg-[#0B0909]/75 backdrop-blur-sm border border-[var(--primary-bg,#C9A253)]/35 shadow-[0_10px_28px_rgba(0,0,0,0.6)] focus:outline-none"
            >
              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                src={logoSrc} data-editor-media-role="logo" data-editor-media-src={logoSrc}
                alt={header.logoAlt}
                className="h-[88px] 2xl:h-[94px] w-auto max-w-none object-contain transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </a>
          </div>

          <nav
            aria-label={header.rightNavAriaLabel}
            className={`relative z-10 flex flex-1 min-w-0 h-full items-center justify-between gap-3 xl:gap-4 2xl:gap-6 pl-4 xl:pl-6 2xl:pl-8 pr-4 xl:pr-6 2xl:pr-10 border-y overflow-hidden transition-all duration-500 ${wingSurface}`}
            style={wingStyle}
          >
            {rightNavItems.map((item) => {
              const isActive = activeSection === item.id;
              if (item.id === "contact") {
                return (
                  <a
                    key={item.id}
                    data-cta="true"
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id, item.href)}
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-sm uppercase tracking-[0.14em] whitespace-nowrap font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#FFFFFF] text-[var(--hero-bg,#0B0909)]"
                        : "bg-[var(--primary-bg,#C9A253)] text-[var(--hero-bg,#0B0909)] hover:bg-[var(--primary-bg,#E5C573)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                );
              }
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  className={`relative py-1 text-sm uppercase tracking-[0.07em] 2xl:tracking-[0.1em] whitespace-nowrap transition-colors duration-300 ${
                    isActive
                      ? "text-[var(--primary-bg,#E5C573)] font-semibold"
                      : "text-[#FFFFFF]/90 hover:text-[var(--primary-bg,#E5C573)] font-normal"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[var(--primary-bg,#E5C573)] rounded-full origin-center"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Drawer backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
        className={`xl:hidden fixed inset-0 z-[65] bg-[var(--hero-bg,#0B0909)]/70 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Left slide-in drawer */}
      <aside
        aria-label={header.mobileNavAriaLabel}
        aria-hidden={!mobileOpen}
        className={`xl:hidden fixed inset-y-0 left-0 z-[70] w-[300px] sm:w-[340px] max-w-[85vw] bg-[var(--hero-bg,#0B0909)] border-r border-[var(--primary-bg,#C9A253)]/45 shadow-[24px_0_60px_rgba(0,0,0,0.75)] flex flex-col justify-between transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="min-h-0 flex-1 flex flex-col">
          <div className="bg-[#2E4540] px-4 py-1.5 border-b border-[var(--primary-bg,#C9A253)]/40 flex items-center justify-between shrink-0">
            <a
              href={header.homeHref}
              onClick={(e) => handleNavClick(e, "home", header.homeHref, true)}
              className="inline-flex items-center py-0 focus:outline-none"
            >
              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                src={logoSrc} data-editor-media-role="logo" data-editor-media-src={logoSrc}
                alt={header.logoAlt}
                className="h-12 w-auto object-contain"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={header.closeMenuAriaLabel}
              className="w-8 h-8 rounded-full border border-[var(--primary-bg,#C9A253)]/65 bg-[var(--hero-bg,#0B0909)]/35 text-[var(--primary-bg,#E5C573)] hover:bg-[var(--primary-bg,#C9A253)] hover:text-[var(--hero-bg,#0B0909)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="px-4 py-2 flex flex-col overflow-y-auto">
            {header.navLinks
              .filter((item) => item.id !== "contact")
              .map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) =>
                      handleNavClick(e, item.id, item.href, true)
                    }
                    className={`group flex items-center justify-between py-2 px-1.5 border-b border-[#2E4540]/70 transition-all duration-300 ${
                      isActive
                        ? "text-[var(--primary-bg,#E5C573)] font-semibold"
                        : "text-[#FFFFFF]/90 hover:text-[var(--primary-bg,#E5C573)] hover:pl-2.5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-[var(--primary-bg,#C9A253)]/75 font-medium">
                        0{idx + 1}
                      </span>
                      <span className="text-sm uppercase tracking-[0.14em]">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive
                          ? "text-[var(--primary-bg,#E5C573)] translate-x-0"
                          : "text-[var(--primary-bg,#C9A253)]/60 group-hover:text-[var(--primary-bg,#E5C573)] group-hover:translate-x-1"
                      }`}
                    />
                  </a>
                );
              })}
          </nav>
        </div>

        {/* Drawer contact CTA */}
        <div className="px-4 py-4 bg-[#2E4540]/35 border-t border-[var(--primary-bg,#C9A253)]/30 shrink-0">
          <a
            href={ctaHref}
            onClick={(e) =>
              handleNavClick(e, "contact", ctaHref, true)
            }
            className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-6 bg-[var(--primary-bg,#C9A253)] hover:bg-[var(--primary-bg,#E5C573)] text-[var(--hero-bg,#0B0909)] text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </aside>

      {/* Scroll-to-top button */}
      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label={scrollToTop.ariaLabel}
        className={`fixed bottom-3 right-4 sm:bottom-3.5 sm:right-5 z-50 w-10 h-10 rounded-full border border-[var(--primary-bg,#C9A253)] bg-[#2E4540]/95 text-[var(--primary-bg,#E5C573)] hover:bg-[var(--primary-bg,#C9A253)] hover:text-[var(--hero-bg,#0B0909)] shadow-[0_10px_28px_rgba(0,0,0,0.55)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showTopBtn
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}

const DEFAULTS = {
  "logo": "assets/images/tempora-logo-full.webp",
  "logoAlt": "Tempora Haute Horlogerie",
  "homeHref": "#home",
  "homeAriaLabel": "Tempora Haute Horlogerie Home",
  "leftNavAriaLabel": "Primary Left Navigation",
  "rightNavAriaLabel": "Primary Right Navigation",
  "mobileNavAriaLabel": "Mobile Navigation Drawer",
  "openMenuAriaLabel": "Open navigation menu",
  "closeMenuAriaLabel": "Close navigation menu",
  "contactCta": {
    "label": "Contact Us",
    "href": "#contact"
  },
  "navLinks": [
    {
      "id": "home",
      "label": "Home",
      "href": "#home"
    },
    {
      "id": "about",
      "label": "About Us",
      "href": "#about"
    },
    {
      "id": "new-arrivals",
      "label": "New Arrivals",
      "href": "#new-arrivals"
    },
    {
      "id": "gold-diamond",
      "label": "Craftsmanship",
      "href": "#gold-diamond"
    },
    {
      "id": "collections",
      "label": "Collections",
      "href": "#collections"
    },
    {
      "id": "bridal",
      "label": "Bespoke",
      "href": "#bridal"
    },
    {
      "id": "jewellery",
      "label": "Timepieces",
      "href": "#jewellery"
    },
    {
      "id": "contact",
      "label": "Contact Us",
      "href": "#contact"
    }
  ],
  "logoImage": "assets/images/tempora-logo-full.webp",
  "image": "assets/images/tempora-logo-full.webp",
  "scrollToTop": {
    "ariaLabel": "Scroll back to top"
  }
};
export default function AurelleHeader2({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.header = data; live.scrollToTop = data.scrollToTop; const view = <Navbar />;
  return <MotionProvider>{view}</MotionProvider>;
}
(AurelleHeader2 as any).editorFields = ["logoImage","logoAlt","homeHref","contactCta","navLinks"];
(AurelleHeader2 as any).defaults = DEFAULTS;
