import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/work/project-card";

export const metadata: Metadata = {
  title: "Work",
  description: "A curated portfolio of motion and visual projects across commercial, event, and creative work.",
};

export default function WorkPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="space-y-14">
        <SectionHeading
          eyebrow="Work"
          title="Selected motion and visual projects"
          description="A curated portfolio across commercial, event, and creative work."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}
