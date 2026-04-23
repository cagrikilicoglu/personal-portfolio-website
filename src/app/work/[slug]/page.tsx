import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/section";
import { MediaFrame } from "@/components/shared/media-frame";
import { getProjectBySlug, getRelatedProjects, formatCategory } from "@/lib/utils";
import { RelatedProjects } from "@/components/work/related-projects";
import { ProjectVideo } from "@/components/work/project-video";
import { projects } from "@/content/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Nafee Kurdi`,
      description: project.shortDescription,
      images: [{ url: project.heroMediaUrl }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug);
  const isPortrait = project.videoOrientation === "portrait";

  return (
    <Section className="pt-20 md:pt-28">
      <div className={isPortrait ? "space-y-10" : "space-y-14"}>
        <div className="space-y-5">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
            {formatCategory(project.category)}
          </p>
          <h1 className="text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-neutral-500">
            {project.shortDescription}
          </p>
        </div>

        {isPortrait && project.videoUrl ? (
          <div className="rounded-[32px] border border-black/[0.04] bg-neutral-50 py-8 md:py-12">
            <ProjectVideo
              videoUrl={project.videoUrl}
              posterUrl={project.heroMediaUrl}
              title={project.title}
              orientation={project.videoOrientation}
              maxWidth="max-w-2xl"
            />
          </div>
        ) : project.videoUrl ? (
          <ProjectVideo
            videoUrl={project.videoUrl}
            posterUrl={project.heroMediaUrl}
            title={project.title}
            orientation={project.videoOrientation}
          />
        ) : (
          <MediaFrame src={project.heroMediaUrl} alt={project.title} priority />
        )}

        <div className={isPortrait ? "mx-auto max-w-3xl" : ""}>
          <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <div className="space-y-5 text-sm">
              <div>
                <p className="text-neutral-400">Year</p>
                <p className="mt-1 text-neutral-700">{project.year}</p>
              </div>
              {project.client ? (
                <div>
                  <p className="text-neutral-400">Client</p>
                  <p className="mt-1 text-neutral-700">{project.client}</p>
                </div>
              ) : null}
              <div>
                <p className="text-neutral-400">Services</p>
                <p className="mt-1 text-neutral-700">{project.services.join(" · ")}</p>
              </div>
            </div>

            <div className="space-y-8">
              {project.fullDescription ? (
                <p className="max-w-2xl text-base leading-relaxed text-neutral-500">
                  {project.fullDescription}
                </p>
              ) : null}

              {project.gallery?.length ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {project.gallery.map((image) => (
                    <MediaFrame key={image} src={image} alt={`${project.title} — gallery`} />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <RelatedProjects projects={related} />
      </div>
    </Section>
  );
}
