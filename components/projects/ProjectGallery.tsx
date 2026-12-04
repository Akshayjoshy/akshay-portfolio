"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";
type ProjectScreen = { src: string; label: string };

const Badge = ({ t }: { t: string }) => (
  <span className="mono rounded-md border border-[var(--line)] px-2 py-1 text-xs text-[var(--fg2)]">
    {t}
  </span>
);
const vocaraScreens = [
  {
    src: "/screen-images/vocara/login.png",
    label: "Sign in",
  },
  {
    src: "/screen-images/vocara/register.png",
    label: "Create account",
  },
  {
    src: "/screen-images/vocara/home.png",
    label: "Home",
  },
  {
    src: "/screen-images/vocara/questions.png",
    label: "Question bank",
  },
  {
    src: "/screen-images/vocara/create-questionset.png",
    label: "Create a question set",
  },
  {
    src: "/screen-images/vocara/questionset-details.png",
    label: "Question set details",
  },
  {
    src: "/screen-images/vocara/add-questions.png",
    label: "Add questions",
  },
  {
    src: "/screen-images/vocara/extract-questions.png",
    label: "Extract questions",
  },
  {
    src: "/screen-images/vocara/practice.png",
    label: "Practice sessions",
  },
  {
    src: "/screen-images/vocara/session-result.png",
    label: "Session results",
  },
  {
    src: "/screen-images/vocara/pickquestionset.png",
    label: "Choose a practice set",
  },
  {
    src: "/screen-images/vocara/interviewsession-mode-speak.png",
    label: "Speaking practice",
  },
  {
    src: "/screen-images/vocara/interviewsession-mode-record.png",
    label: "Record an answer",
  },
  {
    src: "/screen-images/vocara/interviewsession-mode-type.png",
    label: "Type an answer",
  },
  {
    src: "/screen-images/vocara/profile.png",
    label: "Profile",
  },
];

const abdiasScreens: ProjectScreen[] = [
  {
    src: "/screen-images/abdias-helthcare/dashboard-customize.png",
    label: "Customize dashboard",
  },
  { src: "/screen-images/abdias-helthcare/dashboard.png", label: "Dashboard" },
  { src: "/screen-images/abdias-helthcare/patients.png", label: "Patients" },
  {
    src: "/screen-images/abdias-helthcare/createpatients-basicinformation.png",
    label: "New patient: basic information",
  },
  {
    src: "/screen-images/abdias-helthcare/createpatients-medicalassessment.png",
    label: "New patient: medical assessment",
  },
  {
    src: "/screen-images/abdias-helthcare/patients-fullscreen.png",
    label: "Patients fullscreen",
  },
  {
    src: "/screen-images/abdias-helthcare/patients-import.png",
    label: "Import patients",
  },
  {
    src: "/screen-images/abdias-helthcare/patients-export.png",
    label: "Export patients",
  },
  {
    src: "/screen-images/abdias-helthcare/daily-updates.png",
    label: "Daily updates",
  },
  {
    src: "/screen-images/abdias-helthcare/create-dailyupdates.png",
    label: "Create daily update",
  },
  { src: "/screen-images/abdias-helthcare/invoicing.png", label: "Invoices" },
  {
    src: "/screen-images/abdias-helthcare/create-invoice.png",
    label: "Create invoice",
  },
  { src: "/screen-images/abdias-helthcare/reports.png", label: "Reports" },
  { src: "/screen-images/abdias-helthcare/employee.png", label: "Employees" },
  {
    src: "/screen-images/abdias-helthcare/create-employees.png",
    label: "Create employee",
  },
  { src: "/screen-images/abdias-helthcare/leads.png", label: "Leads" },
  {
    src: "/screen-images/abdias-helthcare/create-leads.png",
    label: "Create lead",
  },
  {
    src: "/screen-images/abdias-helthcare/manage-roles.png",
    label: "Manage roles",
  },
  {
    src: "/screen-images/abdias-helthcare/medications.png",
    label: "Manage medications",
  },
  {
    src: "/screen-images/abdias-helthcare/create-medicine.png",
    label: "Create medicine",
  },
  {
    src: "/screen-images/abdias-helthcare/manage-equipments.png",
    label: "Manage equipment",
  },
  {
    src: "/screen-images/abdias-helthcare/create-equipments.png",
    label: "Create equipment",
  },
  { src: "/screen-images/abdias-helthcare/profile.png", label: "Profile" },
];

function ProjectScreensPreview({
  title,
  screens,
  isMobile,
  onOpenGallery,
}: {
  title: string;
  screens: ProjectScreen[];
  isMobile: boolean;
  onOpenGallery: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpenGallery}
      aria-label={`Browse all ${screens.length} ${title} screens`}
      className="group relative block w-full text-left"
    >
      <div className="relative grid aspect-[4/3] min-h-[300px] place-items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-gradient-to-br from-violet-500/10 via-[var(--bg2)] to-[var(--bg)]">
        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-4">
          <span className="mono text-xs font-medium tracking-widest text-[var(--fg2)]">
            APP PREVIEW
          </span>
          <span className="rounded-full border border-[var(--line)] bg-[var(--bg2)]/80 px-3 py-1 text-xs text-[var(--fg2)] backdrop-blur transition group-hover:border-[var(--ac)]/50 group-hover:text-[var(--ac2)]">
            Browse all {screens.length} screens
          </span>
        </div>
        {screens.slice(0, 3).map((screen, index) => (
          <figure
            key={screen.src}
            className={`absolute overflow-hidden shadow-xl transition-transform duration-500 group-hover:scale-[1.03] ${
              isMobile
                ? `top-1/2 aspect-[9/20] w-[27%] max-w-32 -translate-y-1/2 rounded-[1.25rem] border-[5px] border-zinc-900 bg-zinc-950 ${
                    index === 0
                      ? "left-[10%] -rotate-[9deg]"
                      : index === 1
                        ? "left-1/2 z-20 w-[34%] max-w-40 -translate-x-1/2 shadow-2xl"
                        : "right-[10%] rotate-[9deg]"
                  }`
                : `aspect-[16/9] w-[58%] rounded-xl border border-[var(--line)] bg-zinc-950 ${
                    index === 0
                      ? "left-[5%] top-[35%] -translate-y-1/2 -rotate-[4deg]"
                      : index === 1
                        ? "left-1/2 top-1/2 z-20 w-[66%] -translate-x-1/2 -translate-y-1/2"
                        : "right-[5%] top-[65%] -translate-y-1/2 rotate-[4deg]"
                  }`
            }`}
          >
            <Image
              src={screen.src}
              alt={`${title} ${screen.label} screen`}
              fill
              sizes={isMobile ? "(max-width: 768px) 27vw, 128px" : "58vw"}
              className="object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-2 pb-2 pt-8 text-center text-[10px] font-medium text-white sm:px-3 sm:pb-3 sm:pt-12 sm:text-xs">
              {screen.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </button>
  );
}

function ScreenGalleryModal({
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
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + screens.length) % screens.length,
        );
      } else if (activeIndex !== null && event.key === "ArrowRight") {
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % screens.length,
        );
      }
    };
    addEventListener("keydown", handleKeyDown);
    return () => {
      removeEventListener("keydown", handleKeyDown);
    };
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

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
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
        aria-label={p.title}
        initial={{ y: 40 }}
        animate={{ y: 0 }}
        exit={{ y: 40 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-[var(--line)] bg-[var(--bg2)] p-6 sm:max-w-2xl sm:rounded-2xl sm:p-8"
      >
        <div className="flex justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold">{p.title}</h3>
            <p className="text-[var(--fg2)]">{p.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/5"
          >
            <X />
          </button>
        </div>
        <h4 className="mt-6 font-medium">Overview</h4>
        <p className="text-[var(--fg2)]">{p.description}</p>
        <h4 className="mt-6 font-medium">My contribution</h4>
        <p className="text-[var(--fg2)]">{p.contribution}</p>
        <h4 className="mt-6 font-medium">Key features</h4>
        <ul className="list-disc space-y-1 pl-5 text-[var(--fg2)]">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <h4 className="mt-6 font-medium">Architecture</h4>
        <ol className="mono mt-2 text-sm">
          {p.architecture.map((a, i) => (
            <li key={a} className="text-[var(--fg2)]">
              {i > 0 && <div className="text-[var(--mute)]">↓</div>}
              {a}
            </li>
          ))}
        </ol>
        <h4 className="mt-6 font-medium">Technology</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {p.technologies.map((t) => (
            <Badge key={t} t={t} />
          ))}
        </div>
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-1 text-[var(--ac2)]"
          >
            View on GitHub <ArrowUpRight size={16} />
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}
export default function ProjectGallery() {
  const [sel, setSel] = useState<Project | null>(null);
  const [galleryProject, setGalleryProject] = useState<
    "vocara" | "abdias" | null
  >(null);
  return (
    <>
      <div className="mt-14 space-y-10">
        {projects.map((p, i) => (
          <article
            key={p.id}
            className={`group grid gap-8 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 transition hover:border-[var(--ac)]/50 sm:p-10 md:grid-cols-2 md:items-center ${i === 0 ? "md:py-14" : ""}`}
          >
            <div className={i % 2 ? "md:order-2" : ""}>
              <p className="mono text-sm text-[var(--mute)]">
                {p.number} · {p.type} · {p.year}
              </p>
              <h3 className="mt-3 text-3xl font-semibold">{p.title}</h3>
              <p className="text-[var(--ac2)]">{p.subtitle}</p>
              <p className="mt-4 text-[var(--fg2)]">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <Badge key={t} t={t} />
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <button
                  onClick={() => setSel(p)}
                  className="inline-flex min-h-11 items-center gap-1 font-medium transition group-hover:text-[var(--ac2)]"
                >
                  View case study <ArrowUpRight size={16} />
                </button>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-[var(--fg2)] hover:text-[var(--fg)]"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
            <div className={i % 2 ? "md:order-1" : ""}>
              {p.id === "vocara" ? (
                <ProjectScreensPreview
                  title={p.title}
                  screens={vocaraScreens}
                  isMobile
                  onOpenGallery={() => setGalleryProject("vocara")}
                />
              ) : p.id === "abdias" ? (
                <ProjectScreensPreview
                  title={p.title}
                  screens={abdiasScreens}
                  isMobile={false}
                  onOpenGallery={() => setGalleryProject("abdias")}
                />
              ) : (
                <div
                  className="grid aspect-[4/3] place-items-center rounded-2xl border border-[var(--line)] bg-[var(--bg2)]"
                  aria-hidden
                >
                  <div className="w-3/4 space-y-2">
                    <div className="h-3 w-1/3 rounded bg-[var(--ac)]/70" />
                    <div className="grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((n) => (
                        <div
                          key={n}
                          className="h-12 rounded-lg border border-[var(--line)] bg-[var(--card)]"
                        />
                      ))}
                    </div>
                    <div className="h-24 rounded-lg border border-(--line) bg-[var(--card)]" />
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {sel && <Modal p={sel} onClose={() => setSel(null)} />}
        {galleryProject === "vocara" && (
          <ScreenGalleryModal
            title="Vocara"
            screens={vocaraScreens}
            isMobile
            onClose={() => setGalleryProject(null)}
          />
        )}
        {galleryProject === "abdias" && (
          <ScreenGalleryModal
            title="Abdias Healthcare"
            screens={abdiasScreens}
            isMobile={false}
            onClose={() => setGalleryProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
