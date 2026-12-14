"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon, CheckIcon, CloseIcon } from "@/components/Icons";
import type { Dictionary } from "@/i18n/get-dictionary";
import { MITFLOWW_URL } from "@/lib/site-config";

interface NotifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  copy: Dictionary["modal"];
}

export function NotifyModal({ isOpen, onClose, copy }: NotifyModalProps) {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setError(copy.invalidEmail);
      return;
    }

    setError(null);
    setSubmittedEmail(trimmed);
  };

  const handleResetAndClose = () => {
    setSubmittedEmail(null);
    setError(null);
    setEmail("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notify-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="animate-slide-in relative w-full max-w-md border border-white/20 bg-[#050506] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.95)] sm:p-9"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label={copy.closeLabel}
          className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center border border-white/15 text-white/60 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </button>

        <p className="text-[10px] tracking-[0.34em] text-white/45 uppercase">
          {copy.eyebrow}
        </p>

        <h2
          id="notify-modal-title"
          className="mt-3 text-xl font-light tracking-[0.2em] text-white uppercase sm:text-2xl"
        >
          {submittedEmail ? copy.titleSubmitted : copy.titleDefault}
        </h2>

        {submittedEmail ? (
          <div className="mt-6 space-y-6">
            <div className="flex items-start gap-3 border border-white/15 bg-white/3 p-4">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-white/50 text-white">
                <CheckIcon className="h-3 w-3" />
              </span>
              <p className="text-xs leading-relaxed tracking-wide text-white/75">
                {copy.confirmedBefore}
                <span className="font-medium text-white">{submittedEmail}</span>
                {copy.confirmedAfter}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={MITFLOWW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 border border-white bg-white px-5 py-3 text-[10px] font-medium tracking-[0.22em] text-black uppercase transition-colors hover:bg-white/90"
              >
                {copy.exploreMitfloww}
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="border border-white/25 px-5 py-3 text-[10px] tracking-[0.24em] text-white/80 uppercase transition-colors hover:border-white hover:text-white cursor-pointer"
              >
                {copy.done}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
            <p className="text-xs leading-relaxed tracking-wide text-white/55">
              {copy.descriptionBefore}
              <a
                href={MITFLOWW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-white/80"
              >
                mitfloww.com
              </a>
              {copy.descriptionAfter}
            </p>

            <div>
              <label htmlFor="notify-email" className="sr-only">
                Email
              </label>
              <input
                ref={inputRef}
                id="notify-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError(null);
                }}
                placeholder={copy.placeholder}
                className="studio-input w-full px-4 py-3 text-xs tracking-[0.14em]"
              />
              {error ? (
                <p className="mt-2 text-[11px] tracking-wide text-white/80">
                  {error}
                </p>
              ) : null}
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 border border-white/50 bg-transparent px-5 py-3 text-[10px] font-medium tracking-[0.24em] text-white uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-black cursor-pointer"
              >
                {copy.submit}
              </button>
              <a
                href={MITFLOWW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-3 text-[10px] tracking-[0.22em] text-white/65 uppercase transition-colors hover:border-white/50 hover:text-white"
              >
                MITFLOWW
                <ArrowUpRightIcon className="h-3 w-3" />
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
