import Image from "next/image";
import type { ProjectScreenGallery } from "./projectScreens";

export default function ProjectScreensPreview({
  gallery,
  onOpenGallery,
}: {
  gallery: ProjectScreenGallery;
  onOpenGallery: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpenGallery}
      aria-label={`Browse all ${gallery.screens.length} ${gallery.title} screens`}
      className="group relative block w-full min-w-0 max-w-full text-left"
    >
      <div className="relative grid aspect-[4/3] min-h-[240px] w-full min-w-0 max-w-full place-items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-gradient-to-br from-violet-500/10 via-[var(--bg2)] to-[var(--bg)] sm:min-h-[300px]">
        <div className="absolute inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
          <span className="mono text-xs font-medium tracking-widest text-[var(--fg2)]">
            APP PREVIEW
          </span>
          <span className="max-w-full rounded-full border border-[var(--line)] bg-[var(--bg2)]/80 px-2 py-1 text-center text-[10px] text-[var(--fg2)] backdrop-blur transition group-hover:border-[var(--ac)]/50 group-hover:text-[var(--ac2)] sm:px-3 sm:text-xs">
            Browse all {gallery.screens.length} screens
          </span>
        </div>
        {gallery.screens.slice(0, 3).map((screen, index) => (
          <figure
            key={screen.src}
            className={`absolute overflow-hidden shadow-xl transition-transform duration-500 group-hover:scale-[1.03] ${
              gallery.isMobile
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
              alt={`${gallery.title} ${screen.label} screen`}
              fill
              sizes={gallery.isMobile ? "(max-width: 768px) 27vw, 128px" : "58vw"}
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
