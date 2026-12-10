"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";
import ProjectCard from "./ProjectCard";
import ProjectDetailsModal from "./ProjectDetailsModal";
import ScreenGalleryModal from "./ScreenGalleryModal";
import { projectScreenGalleries } from "./projectScreens";

export default function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeGallery, setActiveGallery] = useState<
    (typeof projectScreenGalleries)[keyof typeof projectScreenGalleries] | null
  >(null);

  return (
    <>
      <div className="mt-14 space-y-10">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            screenGallery={projectScreenGalleries[project.id]}
            onOpenDetails={() => setSelectedProject(project)}
            onOpenGallery={setActiveGallery}
          />
        ))}
      </div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
        {activeGallery && (
          <ScreenGalleryModal
            title={activeGallery.title}
            screens={activeGallery.screens}
            isMobile={activeGallery.isMobile}
            onClose={() => setActiveGallery(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
