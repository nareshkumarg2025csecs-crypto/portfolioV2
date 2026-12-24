import type { FeaturedShot, ProjectItem } from "@/lib/content";
import { FeaturedFrame } from "@/components/sections/FeaturedFrame";
import { ProjectDrum } from "@/components/sections/ProjectDrum";
import { ProjectIndexList } from "@/components/sections/ProjectIndexList";

interface ProjectsSectionProps {
  featuredShots: FeaturedShot[];
  otherProjects: ProjectItem[];
}

export function ProjectsSection({
  featuredShots,
  otherProjects,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="relative w-full space-y-20 bg-ink px-4 py-20 text-paper outline-none sm:px-8 lg:space-y-28 lg:px-10 lg:py-28"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="h-0.5 w-6 bg-signal" aria-hidden="true" />
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-paper/70">
            04 — Selected Work
          </span>
        </div>
        <h2
          id="projects-heading"
          className="font-display text-[clamp(2.4rem,5.2vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-paper"
        >
          Projects
        </h2>
      </div>

      {/* Full-bleed frame with cross-fading uncropped featured screenshots */}
      <FeaturedFrame shots={featuredShots} />

      {/* Larger 3D cylindrical drum of featured screenshots (CSS 3D, no WebGL) */}
      <ProjectDrum shots={featuredShots} />

      {/* Interactive list of other projects with tilted typographic preview */}
      <ProjectIndexList projects={otherProjects} />
    </section>
  );
}
