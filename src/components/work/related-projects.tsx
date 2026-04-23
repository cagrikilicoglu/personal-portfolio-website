import { Project } from "@/lib/types";
import { ProjectCard } from "./project-card";

export function RelatedProjects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  return (
    <aside aria-label="Related work" className="space-y-8 border-t border-black/[0.04] pt-12">
      <h2 className="text-2xl font-medium tracking-tight text-neutral-950">Related Work</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </aside>
  );
}
