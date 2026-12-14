"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ChevronDownIcon,
  GithubIcon,
  GlobeIcon,
  MailIcon,
  OrbitalMarkIcon,
} from "@/components/Icons";
import { NotifyModal } from "@/components/NotifyModal";
import { StageHeader } from "@/components/StageHeader";
import { StageSlides } from "@/components/StageSlides";
import {
  LOCALE_COOKIE_NAME,
  LOCALE_OPTIONS,
  type Locale,
} from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import {
  HAZELOGIC_GITHUB_URL,
  isSlideId,
  MITFLOWW_URL,
  SLIDE_IDS,
  type SlideId,
} from "@/lib/site-config";

interface ComingSoonStageProps {
  locale: Locale;
  dict: Dictionary;
}

const SLIDE_HASH_EVENT = "hazelogic:slidechange";

function subscribeSlideHash(callback: () => void): () => void {
  window.addEventListener("hashchange", callback);
  window.addEventListener(SLIDE_HASH_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(SLIDE_HASH_EVENT, callback);
  };
}

function getSlideFromHash(): SlideId {
  const hashValue = window.location.hash.replace("#", "");
  return hashValue && isSlideId(hashValue) ? hashValue : "coming-soon";
}

function getServerSlide(): SlideId {
  return "coming-soon";
}

export function ComingSoonStage({ locale, dict }: ComingSoonStageProps) {
  const router = useRouter();
  const activeSlide = useSyncExternalStore(
    subscribeSlideHash,
    getSlideFromHash,
    getServerSlide
  );
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [pointer, setPointer] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const localeRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);

  const selectSlide = useCallback((nextSlide: SlideId) => {
    if (typeof window !== "undefined") {
      const nextHash = nextSlide === "coming-soon" ? "" : `#${nextSlide}`;
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${nextHash}`
      );
      window.dispatchEvent(new Event(SLIDE_HASH_EVENT));
    }
  }, []);

  const handleSelectLocale = useCallback(
    (nextLocale: Locale) => {
      setLocaleOpen(false);
      if (nextLocale === locale) return;

      document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
      const hash = activeSlide === "coming-soon" ? "" : `#${activeSlide}`;
      router.push(`/${nextLocale}${hash}`);
    },
    [activeSlide, locale, router]
  );

  const cycleNextSlide = useCallback(() => {
    const idx = SLIDE_IDS.indexOf(activeSlide);
    const nextIdx = (idx + 1) % SLIDE_IDS.length;
    selectSlide(SLIDE_IDS[nextIdx]);
  }, [activeSlide, selectSlide]);

  const cyclePrevSlide = useCallback(() => {
    const idx = SLIDE_IDS.indexOf(activeSlide);
    const prevIdx = (idx - 1 + SLIDE_IDS.length) % SLIDE_IDS.length;
    selectSlide(SLIDE_IDS[prevIdx]);
  }, [activeSlide, selectSlide]);

  useEffect(() => {
    if (!localeOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        localeRef.current &&
        !localeRef.current.contains(event.target as Node)
      ) {
        setLocaleOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLocaleOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [localeOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (notifyOpen) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        cycleNextSlide();
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        cyclePrevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cycleNextSlide, cyclePrevSlide, notifyOpen]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: normX, y: normY });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (notifyOpen) return;
    if (Math.abs(event.deltaY) < 28) return;

    const now = Date.now();
    if (now - wheelLockRef.current < 650) return;
    wheelLockRef.current = now;

    if (event.deltaY > 0) {
      cycleNextSlide();
    } else {
      cyclePrevSlide();
    }
  };

  const activeIndex = SLIDE_IDS.indexOf(activeSlide);
  const nextSlideLabel = dict.slides[SLIDE_IDS[(activeIndex + 1) % SLIDE_IDS.length]];
  const activeLocaleOption =
    LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];

  return (
    <main
      className="relative flex h-dvh w-full items-center justify-center overflow-hidden p-0 sm:p-6 md:p-8"
      style={{
        background:
          "radial-gradient(ellipse at 50% 35%, #1c1c20 0%, #101013 50%, #070708 100%)",
      }}
    >
      {/* Absolute studio floor shadow below the desktop showcase card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-1/2 hidden h-7 w-3/5 max-w-195 -translate-x-1/2 rounded-full bg-black/90 blur-2xl sm:block"
      />

      {/* Matte-black rounded stage strictly locked inside viewport */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onWheel={handleWheel}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#030304] sm:h-[min(88dvh,780px)] sm:w-[min(94vw,1320px)] sm:rounded-[26px] sm:border sm:border-white/6.5 sm:shadow-[0_40px_110px_rgba(0,0,0,0.94)]"
      >
        {/* Subtle cursor-following spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(620px circle at ${(pointer.x * 0.5 + 0.5) * 100}% ${(pointer.y * 0.5 + 0.5) * 100}%, rgba(255,255,255,0.035), transparent 60%)`,
          }}
        />

        {/* Top navigation bar */}
        <StageHeader
          locale={locale}
          copy={dict.nav}
          activeSlide={activeSlide}
          onSelectSlide={selectSlide}
          onSelectLocale={handleSelectLocale}
          onOpenNotify={() => setNotifyOpen(true)}
        />

        {/* Middle-left circular eclipse emblem button */}
        <div className="pointer-events-auto absolute top-1/2 left-5 z-20 hidden -translate-y-1/2 sm:left-8 md:block lg:left-10">
          <button
            type="button"
            onClick={cycleNextSlide}
            title={`${dict.chrome.nextSectionPrefix}: ${nextSlideLabel}`}
            aria-label={`${dict.chrome.nextSectionPrefix}: ${nextSlideLabel}`}
            className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-white/75 bg-black/60 text-white shadow-[0_0_24px_rgba(255,255,255,0.12)] transition-all duration-300 hover:scale-105 hover:border-white hover:shadow-[0_0_28px_rgba(255,255,255,0.28)] cursor-pointer"
          >
            <span className="absolute -inset-1.25 rounded-full border border-white/15 transition-transform duration-500 group-hover:scale-110 group-hover:border-white/30" />
            <OrbitalMarkIcon className="h-4 w-4 transition-transform duration-700 group-hover:rotate-90" />
          </button>
        </div>

        {/* Middle-right vertical dot navigation */}
        <nav
          aria-label="Section indicators"
          className="absolute top-1/2 right-5 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 sm:right-8 sm:flex lg:right-10"
        >
          {SLIDE_IDS.map((slideId) => {
            const isActive = slideId === activeSlide;
            const label = dict.slides[slideId];
            return (
              <button
                key={slideId}
                type="button"
                onClick={() => selectSlide(slideId)}
                aria-label={label}
                aria-current={isActive ? "step" : undefined}
                title={label}
                className="group relative flex h-4 w-4 items-center justify-center cursor-pointer"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-1.5 w-1.5 scale-110 bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"
                      : "h-1 w-1 bg-white/30 group-hover:scale-125 group-hover:bg-white/75"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Central active slide stage */}
        <StageSlides
          locale={locale}
          dict={dict}
          activeSlide={activeSlide}
          pointerX={pointer.x}
          pointerY={pointer.y}
          onSelectSlide={selectSlide}
          onOpenNotify={() => setNotifyOpen(true)}
        />

        {/* Bottom chrome row */}
        <footer className="relative z-20 flex shrink-0 items-end justify-between px-5 pb-5 sm:px-10 sm:pb-7 md:px-12 md:pb-8">
          {/* Bottom-left vertical icon stack */}
          <div className="flex flex-row items-center gap-4 sm:flex-col sm:gap-3.5">
            <a
              href={MITFLOWW_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.chrome.websiteLabel}
              title={dict.chrome.websiteLabel}
              className="text-white/60 transition-colors hover:text-white"
            >
              <GlobeIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={HAZELOGIC_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.chrome.githubLabel}
              title={dict.chrome.githubLabel}
              className="text-white/60 transition-colors hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setNotifyOpen(true)}
              aria-label={dict.chrome.notifyLabel}
              title={dict.chrome.notifyLabel}
              className="text-white/60 transition-colors hover:text-white cursor-pointer"
            >
              <MailIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile dot indicator row */}
          <div className="flex items-center gap-2.5 sm:hidden">
            {SLIDE_IDS.map((slideId) => {
              const isActive = slideId === activeSlide;
              return (
                <button
                  key={slideId}
                  type="button"
                  onClick={() => selectSlide(slideId)}
                  aria-label={dict.slides[slideId]}
                  className={`rounded-full transition-all ${
                    isActive
                      ? "h-1.5 w-4 bg-white"
                      : "h-1.5 w-1.5 bg-white/30"
                  }`}
                />
              );
            })}
          </div>

          {/* Subtle center-bottom active section title on desktop */}
          <div className="hidden items-center text-[9px] tracking-[0.28em] text-white/30 uppercase sm:flex">
            <span>{dict.slides[activeSlide]}</span>
          </div>

          {/* Bottom-right i18n language switcher */}
          <div ref={localeRef} className="relative">
            <button
              type="button"
              onClick={() => setLocaleOpen((prev) => !prev)}
              aria-expanded={localeOpen}
              aria-haspopup="listbox"
              aria-label={dict.chrome.regionLabel}
              className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.26em] text-white/75 uppercase transition-colors hover:text-white cursor-pointer"
            >
              {activeLocaleOption.shortLabel}
              <ChevronDownIcon
                className={`h-2.5 w-2.5 transition-transform duration-200 ${
                  localeOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {localeOpen ? (
              <div
                role="listbox"
                aria-label={dict.chrome.regionLabel}
                className="animate-slide-in absolute right-0 bottom-7 z-30 min-w-43 border border-white/15 bg-[#070709] py-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.9)]"
              >
                {LOCALE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    role="option"
                    aria-selected={locale === option.code}
                    onClick={() => handleSelectLocale(option.code)}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-[10px] tracking-[0.18em] transition-colors cursor-pointer ${
                      locale === option.code
                        ? "bg-white/10 text-white"
                        : "text-white/55 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="uppercase">{option.shortLabel}</span>
                    <span className="text-[10px] tracking-normal text-white/50">
                      {option.nativeName}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </footer>
      </div>

      <NotifyModal
        isOpen={notifyOpen}
        onClose={() => setNotifyOpen(false)}
        copy={dict.modal}
      />
    </main>
  );
}
