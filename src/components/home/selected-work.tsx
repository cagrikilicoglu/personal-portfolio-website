import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { Container } from "@/components/layout/container";
import { MediaFrame } from "@/components/shared/media-frame";
import { ProjectCard } from "@/components/work/project-card";
import { Reveal } from "@/components/shared/reveal";
import { formatCategory } from "@/lib/utils";

export function SelectedWork() {
  const [lead, ...supporting] = featuredProjects;

  return (
    <section className="pt-20 pb-8 md:pt-28 md:pb-10">
      <Container>
        <div className="space-y-12 md:space-y-14">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
                Selected Work
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-neutral-950 md:text-5xl">
                A curated body of visual work
              </h2>
            </div>
          </Reveal>

          {lead && (
            <Reveal>
              <Link href={`/work/${lead.slug}`} className="group block">
                <div className="overflow-hidden rounded-[28px] shadow-sm transition-shadow duration-700 group-hover:shadow-xl">
                  <div className="transition duration-700 ease-out group-hover:scale-[1.02]">
                    <MediaFrame
                      src={lead.thumbnailUrl}
                      alt={lead.title}
                      aspect="aspect-[16/10]"
                      priority
                    />
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-2 md:mt-6 md:flex-row md:items-baseline md:justify-between">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-medium tracking-tight text-neutral-950 md:text-3xl">
                      {lead.title}
                    </h3>
                    <p className="max-w-lg text-sm leading-relaxed text-neutral-500">
                      {lead.shortDescription}
                    </p>
                  </div>
                  <p className="text-sm capitalize text-neutral-400">
                    {formatCategory(lead.category)}
                  </p>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="grid gap-8 md:grid-cols-3">
            {supporting.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.1}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
