"use client";

import { useState } from "react";
import { EclipseSculpture } from "@/components/EclipseSculpture";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { MITFLOWW_URL, type SlideId } from "@/lib/site-config";

interface StageSlidesProps {
  locale: Locale;
  dict: Dictionary;
  activeSlide: SlideId;
  pointerX: number;
  pointerY: number;
  onSelectSlide: (slide: SlideId) => void;
  onOpenNotify: () => void;
}

export function StageSlides({
  locale,
  dict,
  activeSlide,
  pointerX,
  pointerY,
  onSelectSlide,
  onOpenNotify,
}: StageSlidesProps) {
  const [inlineEmail, setInlineEmail] = useState("");
  const [inlineSaved, setInlineSaved] = useState<string | null>(null);
  const [inlineError, setInlineError] = useState<string | null>(null);

  const handleInlineSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inlineEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setInlineError(dict.access.invalidEmail);
      return;
    }
    setInlineError(null);
    setInlineSaved(trimmed);
  };

  if (activeSlide === "coming-soon") {
    const words = dict.hero.headline.split(" ");
    const isIndicScript = locale === "hi" || locale === "ml";
    const isJapanese = locale === "ja";

    const headlineClassName = isIndicScript
      ? "relative flex items-center justify-center gap-x-3 whitespace-nowrap text-[clamp(1.35rem,4.2vw,3rem)] font-light tracking-normal text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:gap-x-4"
      : isJapanese
        ? "relative flex items-center justify-center whitespace-nowrap text-[clamp(1.55rem,4.4vw,3.15rem)] font-light tracking-[0.28em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:tracking-[0.42em]"
        : "relative flex items-center justify-center gap-x-4 whitespace-nowrap text-[clamp(1.02rem,3.4vw,2.95rem)] font-light tracking-[0.24em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:gap-x-8 sm:tracking-[0.44em]";

    return (
      <section
        key="coming-soon"
        aria-label={dict.slides["coming-soon"]}
        className="animate-slide-in relative flex min-h-0 flex-1 flex-col items-center justify-center px-5 text-center sm:px-10"
      >
        <div className="relative flex w-full max-w-4xl flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            <EclipseSculpture pointerX={pointerX} pointerY={pointerY} />

            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
              <h1 className={headlineClassName}>
                {isIndicScript
                  ? words.map((word, wordIdx) => (
                      <span
                        key={`${word}-${wordIdx}`}
                        className="animate-letter-rise inline-block"
                        style={{ animationDelay: `${wordIdx * 90}ms` }}
                      >
                        {word}
                      </span>
                    ))
                  : words.map((word, wordIdx) => (
                      <span key={`${word}-${wordIdx}`} className="inline-flex">
                        {Array.from(word).map((char, charIdx) => {
                          const delayMs = (wordIdx * 7 + charIdx) * 42;
                          return (
                            <span
                              key={`${word}-${charIdx}`}
                              className="animate-letter-rise inline-block"
                              style={{ animationDelay: `${delayMs}ms` }}
                            >
                              {char}
                            </span>
                          );
                        })}
                      </span>
                    ))}
              </h1>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div className="animate-sheen-sweep h-full w-24 bg-linear-to-r from-transparent via-white/15 to-transparent" />
              </div>
            </div>
          </div>

          <p
            className={`mt-1 text-[9px] text-white/45 sm:mt-2 sm:text-[10px] ${
              isIndicScript
                ? "tracking-wide"
                : "tracking-[0.24em] uppercase sm:tracking-[0.32em]"
            }`}
          >
            {dict.hero.parentPrefix}{" "}
            <a
              href={MITFLOWW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              {dict.hero.parentProduct}
            </a>
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8 sm:gap-6">
            <button
              type="button"
              onClick={onOpenNotify}
              className="min-w-30 border border-white/35 bg-transparent px-7 py-2.5 text-[10px] font-medium tracking-[0.24em] text-white/90 uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-black cursor-pointer sm:min-w-33.5 sm:px-8 sm:py-3"
            >
              {dict.hero.notifyCta}
            </button>
            <button
              type="button"
              onClick={() => onSelectSlide("about")}
              className="min-w-30 border border-white/35 bg-transparent px-7 py-2.5 text-[10px] font-medium tracking-[0.24em] text-white/90 uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-black cursor-pointer sm:min-w-33.5 sm:px-8 sm:py-3"
            >
              {dict.hero.learnCta}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (activeSlide === "about") {
    return (
      <section
        key="about"
        aria-label={dict.slides.about}
        className="animate-slide-in relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-4 sm:px-14"
      >
        <div className="mx-auto w-full max-w-2xl text-center">
          <p className="text-[9px] tracking-[0.32em] text-white/45 uppercase sm:text-[10px]">
            {dict.about.eyebrow}
          </p>
          <h2 className="mt-3 text-xl font-light tracking-[0.28em] text-white uppercase sm:text-4xl">
            {dict.about.title}
          </h2>
          <div className="mx-auto mt-5 h-px w-14 bg-white/25" />
          <p className="mt-5 text-xs leading-6 tracking-[0.03em] text-white/65 sm:text-sm sm:leading-8">
            {dict.about.bodyBefore}
            <a
              href={MITFLOWW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-white/35 underline-offset-4 transition-colors hover:decoration-white"
            >
              {dict.about.bodyLink}
            </a>
            {dict.about.bodyAfter}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8 sm:gap-4">
            <button
              type="button"
              onClick={() => onSelectSlide("mitfloww")}
              className="border border-white/40 px-6 py-2.5 text-[10px] font-medium tracking-[0.24em] text-white uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-black cursor-pointer sm:px-7 sm:py-3"
            >
              {dict.about.exploreSuite}
            </button>
            <a
              href={MITFLOWW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white bg-white px-6 py-2.5 text-[10px] font-medium tracking-[0.24em] text-black uppercase transition-colors hover:bg-white/90 sm:px-7 sm:py-3"
            >
              {dict.about.visitDomain}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (activeSlide === "mitfloww") {
    return (
      <section
        key="mitfloww"
        aria-label={dict.slides.mitfloww}
        className="animate-slide-in relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-5 py-3 sm:px-14"
      >
        <div className="mx-auto w-full max-w-4xl">
          <div className="text-center">
            <p className="text-[9px] tracking-[0.32em] text-white/45 uppercase sm:text-[10px]">
              {dict.mitfloww.eyebrow}
            </p>
            <h2 className="mt-2.5 text-lg font-light tracking-[0.26em] text-white uppercase sm:text-3xl">
              {dict.mitfloww.title}
            </h2>
            <p className="mt-2 text-[10px] tracking-[0.16em] text-white/55 uppercase sm:text-[11px]">
              {dict.mitfloww.subtitle}
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-4">
            {dict.mitfloww.highlights.map((item) => (
              <div
                key={item.tag}
                className="group border border-white/12 bg-white/2 p-4 text-left transition-all duration-300 hover:border-white/35 hover:bg-white/4 sm:p-5"
              >
                <span className="text-[9px] tracking-[0.26em] text-white/40 uppercase">
                  {item.tag}
                </span>
                <h3 className="mt-2 text-xs font-medium tracking-[0.12em] text-white uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 text-[11px] leading-relaxed tracking-wide text-white/55">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-7 sm:gap-4">
            <a
              href={MITFLOWW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white bg-white px-6 py-2.5 text-[10px] font-medium tracking-[0.22em] text-black uppercase transition-colors hover:bg-white/90 sm:px-8 sm:py-3"
            >
              {dict.mitfloww.primaryCta}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onSelectSlide("roadmap")}
              className="border border-white/30 px-6 py-2.5 text-[10px] tracking-[0.22em] text-white/80 uppercase transition-colors hover:border-white hover:text-white cursor-pointer sm:px-7 sm:py-3"
            >
              {dict.mitfloww.secondaryCta}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (activeSlide === "roadmap") {
    return (
      <section
        key="roadmap"
        aria-label={dict.slides.roadmap}
        className="animate-slide-in relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-5 py-3 sm:px-14"
      >
        <div className="mx-auto w-full max-w-3xl">
          <div className="text-center">
            <p className="text-[9px] tracking-[0.32em] text-white/45 uppercase sm:text-[10px]">
              {dict.suite.eyebrow}
            </p>
            <h2 className="mt-2.5 text-lg font-light tracking-[0.26em] text-white uppercase sm:text-3xl">
              {dict.suite.title}
            </h2>
          </div>

          <div className="mt-5 border border-white/12 sm:mt-7">
            {dict.suite.items.map((product) => {
              const statusKey = product.statusKey as keyof Dictionary["suite"]["statuses"];
              const statusLabel = dict.suite.statuses[statusKey];
              const isLive = statusKey === "live";

              return (
                <div
                  key={product.name}
                  className="flex flex-col justify-between gap-2.5 border-b border-white/10 bg-white/1.5 px-4 py-3.5 transition-colors last:border-b-0 hover:bg-white/3.5 sm:flex-row sm:items-center sm:px-6 sm:py-4"
                >
                  <div className="space-y-1 text-left">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xs font-medium tracking-[0.16em] text-white uppercase">
                        {product.name}
                      </h3>
                      <span className="text-[9px] tracking-[0.2em] text-white/35 uppercase">
                        {product.category}
                      </span>
                    </div>
                    <p className="max-w-lg text-[11px] leading-relaxed text-white/55">
                      {product.summary}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {isLive ? (
                      <a
                        href={MITFLOWW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-white/60 px-3 py-1 text-[9px] tracking-[0.2em] text-white uppercase transition-colors hover:bg-white hover:text-black"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {statusLabel}
                        <ArrowUpRightIcon className="h-2.5 w-2.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1 text-[9px] tracking-[0.2em] text-white/55 uppercase">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            statusKey === "inProgress"
                              ? "bg-white/65"
                              : "border border-white/45"
                          }`}
                        />
                        {statusLabel}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      key="access"
      aria-label={dict.slides.access}
      className="animate-slide-in relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-4 sm:px-14"
    >
      <div className="mx-auto w-full max-w-md text-center">
        <p className="text-[9px] tracking-[0.32em] text-white/45 uppercase sm:text-[10px]">
          {dict.access.eyebrow}
        </p>
        <h2 className="mt-3 text-xl font-light tracking-[0.24em] text-white uppercase sm:text-3xl">
          {dict.access.title}
        </h2>
        <p className="mt-4 text-xs leading-relaxed tracking-wide text-white/55">
          {dict.access.descriptionBefore}
          <a
            href={MITFLOWW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
          >
            mitfloww.com
          </a>
          {dict.access.descriptionAfter}
        </p>

        {inlineSaved ? (
          <div className="mt-6 flex items-center justify-center gap-2.5 border border-white/25 bg-white/3 px-5 py-4 text-xs tracking-wide text-white/85">
            <CheckIcon className="h-4 w-4 shrink-0 text-white" />
            <span>
              {dict.access.registeredPrefix}
              <strong className="font-medium">{inlineSaved}</strong>
              {dict.access.registeredSuffix}
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleInlineSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            noValidate
          >
            <label htmlFor="stage-email" className="sr-only">
              Email
            </label>
            <input
              id="stage-email"
              type="email"
              value={inlineEmail}
              onChange={(event) => {
                setInlineEmail(event.target.value);
                if (inlineError) setInlineError(null);
              }}
              placeholder={dict.access.placeholder}
              className="studio-input flex-1 px-4 py-3 text-xs tracking-[0.14em]"
            />
            <button
              type="submit"
              className="border border-white/50 px-6 py-3 text-[10px] font-medium tracking-[0.24em] text-white uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-black cursor-pointer"
            >
              {dict.access.submit}
            </button>
          </form>
        )}

        {inlineError ? (
          <p className="mt-2 text-[11px] text-white/75">{inlineError}</p>
        ) : null}

        <div className="mt-6">
          <a
            href={MITFLOWW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.24em] text-white/65 uppercase transition-colors hover:text-white"
          >
            {dict.access.openDomain}
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
