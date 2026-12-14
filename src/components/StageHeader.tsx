"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/Icons";
import { LOCALE_OPTIONS, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { MITFLOWW_URL, type SlideId } from "@/lib/site-config";

interface StageHeaderProps {
  locale: Locale;
  copy: Dictionary["nav"];
  activeSlide: SlideId;
  onSelectSlide: (slide: SlideId) => void;
  onSelectLocale: (locale: Locale) => void;
  onOpenNotify: () => void;
}

export function StageHeader({
  locale,
  copy,
  activeSlide,
  onSelectSlide,
  onSelectLocale,
  onOpenNotify,
}: StageHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

  const handleNavigateSlide = (slide: SlideId) => {
    onSelectSlide(slide);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="relative z-30 flex shrink-0 items-center justify-between px-5 pt-5 sm:px-10 sm:pt-7 md:px-12 md:pt-8">
        {/* Top-left parent company wordmark */}
        <button
          type="button"
          onClick={() => handleNavigateSlide("coming-soon")}
          className="group flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none"
        >
          <span className="text-[11px] font-medium tracking-[0.42em] text-white/95 uppercase transition-opacity group-hover:opacity-75 sm:text-xs">
            HAZELOGIC
          </span>
        </button>

        {/* Top-right minimal navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          <button
            type="button"
            onClick={() => handleNavigateSlide("coming-soon")}
            className={`text-[10px] tracking-[0.22em] uppercase transition-colors cursor-pointer ${
              activeSlide === "coming-soon"
                ? "text-white"
                : "text-white/50 hover:text-white"
            }`}
          >
            {copy.home}
          </button>

          <button
            type="button"
            onClick={() => handleNavigateSlide("about")}
            className={`text-[10px] tracking-[0.22em] uppercase transition-colors cursor-pointer ${
              activeSlide === "about"
                ? "text-white"
                : "text-white/50 hover:text-white"
            }`}
          >
            {copy.about}
          </button>

          {/* Product navigates directly to mitfloww.com */}
          <a
            href={MITFLOWW_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={copy.productTitle}
            className="group inline-flex items-center gap-1 text-[10px] tracking-[0.22em] text-white/60 uppercase transition-colors hover:text-white"
          >
            {copy.product}
            <ArrowUpRightIcon className="h-2.5 w-2.5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </a>

          <button
            type="button"
            onClick={() => handleNavigateSlide("roadmap")}
            className={`text-[10px] tracking-[0.22em] uppercase transition-colors cursor-pointer ${
              activeSlide === "roadmap"
                ? "text-white"
                : "text-white/50 hover:text-white"
            }`}
          >
            {copy.suite}
          </button>

          <button
            type="button"
            onClick={onOpenNotify}
            className="text-[10px] tracking-[0.22em] text-white/50 uppercase transition-colors hover:text-white cursor-pointer"
          >
            {copy.notify}
          </button>

          <a
            href={MITFLOWW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/35 px-4 py-1.5 text-[10px] font-medium tracking-[0.24em] text-white/90 uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            {copy.mitfloww}
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>
        </nav>

        {/* Mobile navigation controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <a
            href={MITFLOWW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border border-white/35 px-3 py-1 text-[9px] tracking-[0.2em] text-white uppercase"
          >
            {copy.product}
            <ArrowUpRightIcon className="h-2.5 w-2.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={mobileMenuOpen}
            className="flex h-8 w-8 items-center justify-center border border-white/20 text-white/85 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile full-stage drawer */}
      {mobileMenuOpen ? (
        <div className="animate-slide-in absolute inset-0 z-40 flex flex-col justify-between bg-[#030304]/96 px-7 pt-20 pb-8 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-5">
            <button
              type="button"
              onClick={() => handleNavigateSlide("coming-soon")}
              className="text-left text-xs tracking-[0.28em] text-white uppercase cursor-pointer"
            >
              {copy.home}
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSlide("about")}
              className="text-left text-xs tracking-[0.28em] text-white/75 uppercase cursor-pointer"
            >
              {copy.aboutFull}
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSlide("mitfloww")}
              className="text-left text-xs tracking-[0.28em] text-white/75 uppercase cursor-pointer"
            >
              {copy.mitflowwWorkspace}
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSlide("roadmap")}
              className="text-left text-xs tracking-[0.28em] text-white/75 uppercase cursor-pointer"
            >
              {copy.suiteFull}
            </button>
            <a
              href={MITFLOWW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-left text-xs tracking-[0.28em] text-white uppercase"
            >
              {copy.visitMitfloww}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenNotify();
              }}
              className="mt-1 w-fit border border-white/40 px-6 py-2.5 text-[10px] tracking-[0.26em] text-white uppercase cursor-pointer"
            >
              {copy.notifyMe}
            </button>

            {/* Quick locale pills inside mobile drawer */}
            <div className="mt-3 flex flex-wrap gap-2">
              {LOCALE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectLocale(option.code);
                  }}
                  className={`border px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    locale === option.code
                      ? "border-white bg-white text-black"
                      : "border-white/20 text-white/65 hover:border-white/50 hover:text-white"
                  }`}
                >
                  {option.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[9px] tracking-[0.22em] text-white/40 uppercase">
            {copy.mobileFooter}
          </p>
        </div>
      ) : null}
    </>
  );
}
