import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import type { ProjectScreenGallery } from "./projectScreens";
import ProjectScreensPreview from "./ProjectScreensPreview";
import TechnologyBadge from "./TechnologyBadge";

export default function ProjectCard({
  project,
  index,
  screenGallery,
  onOpenDetails,
  onOpenGallery,
}: {
  project: Project;
  index: number;
  screenGallery: ProjectScreenGallery | undefined;
  onOpenDetails: () => void;
  onOpenGallery: (gallery: ProjectScreenGallery) => void;
}) {
  return (
    <article
      className={`group grid overflow-hidden gap-8 rounded-3xl border border-(--line) bg-(--card) p-6 transition hover:border-(--ac)/50 sm:p-10 md:grid-cols-2 md:items-center ${index === 0 ? "md:py-14" : ""}`}
    >
      <div className={`min-w-0 ${index % 2 ? "md:order-2" : ""}`}>
        <p className="mono text-sm text-(--mute)">
          {project.number} · {project.type} · {project.year}
        </p>
        <h3 className="mt-3 break-words text-2xl font-semibold sm:text-3xl">
          {project.title}
        </h3>
        <p className="text-(--ac2)">{project.subtitle}</p>
        <p className="mt-4 text-(--fg2)">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <TechnologyBadge key={technology} technology={technology} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <button
            onClick={onOpenDetails}
            className="inline-flex min-h-11 items-center gap-1 font-medium transition group-hover:text-(--ac2)"
          >
            View case study <ArrowUpRight size={16} />
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-(--fg2) hover:text-(--fg)"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
      <div className={`min-w-0 ${index % 2 ? "md:order-1" : ""}`}>
        {screenGallery ? (
          <ProjectScreensPreview
            gallery={screenGallery}
            onOpenGallery={() => onOpenGallery(screenGallery)}
          />
        ) : (
          <div
            className="grid aspect-4/3 place-items-center rounded-2xl border border-(--line) bg-(--bg2)"
            aria-hidden
          >
            <div className="w-3/4 space-y-2">
              <div className="h-3 w-1/3 rounded bg-(--ac)/70" />
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((number) => (
                  <div
                    key={number}
                    className="h-12 rounded-lg border border-(--line) bg-(--card)"
                  />
                ))}
              </div>
              <div className="h-24 rounded-lg border border-(--line) bg-(--card)" />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
