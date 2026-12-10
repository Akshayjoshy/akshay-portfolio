"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectScreen } from "./projectScreens";

export default function ScreenGalleryModal({
  title,
  screens,
  isMobile,
  onClose,
}: {
  title: string;
  screens: ProjectScreen[];
  isMobile: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    ref.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (activeIndex !== null) {
          setActiveIndex(null);
        } else {
          onClose();
        }
      } else if (activeIndex !== null && event.key === "ArrowLeft") {
        setActiveIndex(
          (index) =>
            index === null ? null : (index - 1 + screens.length) % screens.length,
        );
      } else if (activeIndex !== null && event.key === "ArrowRight") {
        setActiveIndex(
          (index) => (index === null ? null : (index + 1) % screens.length),
        );
      }
    };
    addEventListener("keydown", handleKeyDown);
    return () => removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, onClose, screens.length]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] grid items-end bg-black/70 sm:place-items-center"
        onClick={onClose}
      >
        <motion.div
          ref={ref}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screens`}
          initial={{ y: 40 }}
          animate={{ y: 0 }}
          exit={{ y: 40 }}
          onClick={(event) => event.stopPropagation()}
          className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-[var(--line)] bg-[var(--bg2)] sm:max-w-6xl sm:rounded-2xl"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--bg2)]/95 p-5 backdrop-blur sm:p-7">
            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">
                {title} screens
              </h2>
              <p className="text-sm text-[var(--fg2)]">
                Browse all {screens.length} screens.
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close screen gallery"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/5"
            >
              <X />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 sm:gap-6 sm:p-7 lg:grid-cols-5">
            {screens.map((screen, index) => (
              <figure
                key={screen.src}
                className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] p-2"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${screen.label} image`}
                  className="block w-full overflow-hidden rounded-lg bg-zinc-950 focus-visible:outline"
                >
                  <span
                    className={`relative block overflow-hidden ${
                      isMobile ? "aspect-[9/20]" : "aspect-[16/9]"
                    }`}
                  >
                    <Image
                      src={screen.src}
                      alt={`${title} ${screen.label} screen`}
                      fill
                      sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 18vw"
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </span>
                </button>
                <figcaption className="flex items-start gap-2 px-1 pb-1 pt-3 text-sm">
                  <span className="mono text-xs text-[var(--mute)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium leading-snug">
                    {screen.label}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </motion.div>
      </motion.div>
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col bg-black/95 p-4 text-white sm:p-6"
            onClick={() => setActiveIndex(null)}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-medium">{screens[activeIndex].label}</p>
                <p className="mono text-xs text-white/60">
                  {title} · {activeIndex + 1} / {screens.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image viewer"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <X />
              </button>
            </div>
            <div
              className="relative flex min-h-0 flex-1 items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={screens[activeIndex].src}
                alt={`${title} ${screens[activeIndex].label} screen`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + screens.length) % screens.length,
                  )
                }
                aria-label="Previous image"
                className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-black/60 hover:bg-black/80 sm:left-4"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % screens.length)
                }
                aria-label="Next image"
                className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-black/60 hover:bg-black/80 sm:right-4"
              >
                <ChevronRight size={28} />
              </button>
            </div>
            <p className="pb-2 text-center text-xs text-white/60">
              Use ← and → to browse, or Escape to close
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
