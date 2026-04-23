import Link from "next/link";
import { MediaFrame } from "@/components/shared/media-frame";
import { Project } from "@/lib/types";
import { formatCategory } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block space-y-4">
      <div className="overflow-hidden rounded-[28px] bg-neutral-100 shadow-sm transition-shadow duration-500 group-hover:shadow-lg">
        <div className="transition duration-700 ease-out group-hover:scale-[1.03]">
          <MediaFrame src={project.thumbnailUrl} alt={project.title} />
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="text-xl font-medium tracking-tight text-neutral-950">{project.title}</h3>
        <p className="text-sm capitalize text-neutral-500">{formatCategory(project.category)}</p>
      </div>
    </Link>
  );
}
