import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { MediaFrame } from "@/components/shared/media-frame";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: aboutContent.title,
};

export default function AboutPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-16">
        <MediaFrame
          src="/mock/about-portrait-main.jpg"
          alt="Nafee Kurdi — portrait"
          aspect="aspect-[4/5]"
        />
        <div className="space-y-6 md:py-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
            {aboutContent.eyebrow}
          </p>
          <h1 className="max-w-xl text-4xl font-medium leading-[1.1] tracking-tight text-neutral-950 md:text-5xl">
            {aboutContent.title}
          </h1>
          <div className="max-w-lg space-y-5 text-base leading-[1.8] text-neutral-500">
            {aboutContent.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
