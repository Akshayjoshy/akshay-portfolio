"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/types/portfolio";
import TechnologyBadge from "./TechnologyBadge";

export default function ProjectDetailsModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) =>
      event.key === "Escape" && onClose();
    addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", handleKeyDown);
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
        aria-label={project.title}
        initial={{ y: 40 }}
        animate={{ y: 0 }}
        exit={{ y: 40 }}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-[var(--line)] bg-[var(--bg2)] p-6 sm:max-w-2xl sm:rounded-2xl sm:p-8"
      >
        <div className="flex justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold">{project.title}</h3>
            <p className="text-[var(--fg2)]">{project.subtitle}</p>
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
        <p className="text-[var(--fg2)]">{project.description}</p>
        <h4 className="mt-6 font-medium">My contribution</h4>
        <p className="text-[var(--fg2)]">{project.contribution}</p>
        <h4 className="mt-6 font-medium">Key features</h4>
        <ul className="list-disc space-y-1 pl-5 text-[var(--fg2)]">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <h4 className="mt-6 font-medium">Architecture</h4>
        <ol className="mono mt-2 text-sm">
          {project.architecture.map((item, index) => (
            <li key={item} className="text-[var(--fg2)]">
              {index > 0 && <div className="text-[var(--mute)]">↓</div>}
              {item}
            </li>
          ))}
        </ol>
        <h4 className="mt-6 font-medium">Technology</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <TechnologyBadge key={technology} technology={technology} />
          ))}
        </div>
        {project.github && (
          <a
            href={project.github}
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
