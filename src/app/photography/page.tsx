import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { photoSeries } from "@/content/photography";
import { MediaFrame } from "@/components/shared/media-frame";

export const metadata: Metadata = {
  title: "Photography",
  description: "Selected portrait work presented with space, stillness, and an editorial eye.",
};

export default function PhotographyPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="space-y-14">
        <SectionHeading
          eyebrow="Photography"
          title="Still imagery with an intimate editorial tone"
          description="Selected portrait work presented with space, stillness, and an editorial eye."
        />

        <div className="grid gap-14">
          {photoSeries.map((series) => (
            <div key={series.slug} className="space-y-5">
              <div className="space-y-2">
                <h2 className="text-2xl font-medium tracking-tight text-neutral-950 md:text-3xl">
                  {series.title}
                </h2>
                {series.description ? (
                  <p className="text-neutral-500">{series.description}</p>
                ) : null}
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {series.images.map((image) => (
                  <MediaFrame key={image} src={image} alt={`${series.title} — portrait`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
