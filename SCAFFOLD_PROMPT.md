Set up a premium portfolio website inside this existing Next.js project.

Important:
- Create the files directly in this existing project
- Create any missing folders and files automatically
- Preserve clean modular architecture
- Make sure imports work correctly
- Make sure the app runs without breaking
- If any config is missing, add the minimum required config for a standard Next.js + Tailwind setup
- If Next.js image optimization requires remote image domains, update the config accordingly
- After finishing, list:
  1. all created or updated files
  2. any commands I should run
  3. anything that still needs manual setup

Use this exact structure and implementation:

# Nafee Kurdi Portfolio — Initial Next.js Scaffold

## File Tree

src/
  app/
    globals.css
    layout.tsx
    page.tsx
    about/
      page.tsx
    contact/
      page.tsx
    photography/
      page.tsx
    work/
      pagtsx
      [slug]/
        page.tsx
  components/
    layout/
      container.tsx
      section.tsx
      site-footer.tsx
      site-header.tsx
    home/
      about-snippet.tsx
      contact-cta.tsx
      discipline-split.tsx
      hero.tsx
      selected-work.tsx
    shared/
      button-link.tsx
      media-frame.tsx
      section-heading.tsx
    work/
      project-card.tsx
      related-projects.tsx
  content/
    about.ts
    contact.ts
    photography.ts
    projects.ts
    site.ts
  lib/
    types.ts
    utils.ts

## src/lib/types.ts
export type ProjectCategory =
  | "commercial"
  | "social"
  | "real-estate"
  | "wedding"
  | "portrait-led"
  | "event"
  | "music";

export type MediaType = "video" | "image";

export type Project = {
  title: string;
  slug: string;
  category: ProjectCategory;
  year: string;
  client?: string;
  services: string[];
  featured: boolean;
  shortDescription: string;
  fullDescription?: string;
  heroMediaType: MediaType;
  heroMediaUrl: string;
  thumbnailUrl: string;
  gallery?: string[];
  credits?: string[];
};

export type PhotoCategory = "portrait" | "wedding" | "headshot" | "travel";

export type PhotoSeries = {
  title: string;
  slug: string;
  category: PhotoCategory;
  coverImageUrl: string;
  images: string[];
  description?: string;
  featured?: boolean;
};

## src/content/site.ts
export const siteConfig = {
  name: "Nafee Kurdi",
  title: "Nafee Kurdi — Visual Producer",
  description: "Elegant, emotional visuals across film and photography.",
  navigation: [
    { label: "Work", href: "/work" },
    { label: "Photography", href: "/photography" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

## src/content/about.ts
export const aboutContent = {
  eyebrow: "About",
  title: "Elegant, emotional visual work shaped by clarity, intimacy, and restraint.",
  body: [
    "Nafee Kurdi is a visual producer working across motion and photography, creating refined work for brands, spaces, and people.",
    "The approachs both cinematic and minimal, with a focus on atmosphere, detail, and a sense of human presence.",
    "From social media campaigns and real estate visuals to portraits and wedding imagery, each project is treated with care, taste, and precision.",
  ],
};

## src/content/contact.ts
export const contactContent = {
  email: "hello@nafeekurdi.com",
  instagram: "https://instagram.com/nafeekurdi",
  closingLine: "Available for selected projects, collaborations, and commissions.",
};

## src/content/projects.ts
import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    title: "Quiet Forms",
    slug: "quiet-forms",
    category: "social",
    year: "2026",
    client: "Placeholder Brand",
    services: ["Creative Direction", "Editing", "Color"],
    featured: true,
    shortDescription: "A clean, intimate social campaign built around rhythm, texture, and restraint.",
    fullDescription:
      "A placeholder project used to define the visual language of the portfolio. The final version will be replaced with a real featured project.",
    heroMediaType: "image",
    heroMediaUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    ],
    credits: ["Direction", "Editing", "Post-production"],
  },
  {
    title: "Still Arrival",
    slug: "still-arrival",
    category: "real-estate",
    year: "2026",
    client: "Placeholder Residence",
    services: ["Videography", "Editing"],
    featured: true,
    shortDescription: "A calm real estate piece focused on space, light, and polished movement.",
    heroMediaType: "image",
    heroMediaUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    title: "Afterlight",
    slug: "afterlight",
    category: "wedding",
    year: "2026",
    services: ["Filmmaking", "Editing", "Color"],
    featured: true,
    shortDescription: "A soft, emotionally-led wedding film with a quiet editorial tone.",
    heroMediaType: "image",
    heroMediaUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    title: "Pulse Lines",
    slug: "pulse-lines",
    category: "music",
    year: "2026",
    client: "Festival Placeholder",
    services: ["Editing", "Campaign Cutdowns"],
    featured: true,
    shortDescription: "A music-led visual built around energy, movement, and atmosphere.",
    heroMediaType: "image",
    heroMediaUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1600&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

## src/content/photography.ts
import { PhotoSeries } from "@/lib/types";

export const photoSeries: PhotoSeries[] = [
  {
    title: "Portrait Studies",
    slug: "portrait-studies",
    category: "portrait",
    coverImageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Quiet, intimate portraits with a clean editorial frame.",
    featured: true,
  },
  {
    title: "Ceremony Light",
    slug: "ceremony-light",
    category: "wedding",
    coverImageUrl: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
    images: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80",
    ],
    description: "Wedding imagery centered on softness, gesture, and atmosphere.",
    featured: true,
  },
];

## src/lib/utils.ts
import { projects } from "@/content/projects";

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 2) {
  return projects.filter((project) => project.slug !== currentSlug).slice(0, limit);
}

export function formatCategory(category: string) {
  return category.replace(/-/g, " ");
}

## src/components/layout/container.tsx
import { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-7xl px-6 md:px-10">{children}</div>;
}

## src/components/layout/section.tsx
import { ReactNode } from "react";
import { Container } from "./container";

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

## src/components/layout/site-header.tsx
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Container } from "./container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-sm font-medium tracking-[0.18em] uppercase text-neutral-900">
            {siteConfig.name}
          </Link>

          <nav className="hidden gap-8 md:flex">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-neutral-600 transition hover:text-neutral-950"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  );
}

## src/components/layout/site-footer.tsx
import Link from "next/link";
import { contactContent } from "@/content/contact";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 py-10">
      <Container>
        <div className="flex flex-col gap-4 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Nafee Kurdi</p>
          <div className="flex gap-6">
            <a href={`mailto:${contactContent.email}`} className="hover:text-neutral-950">
              Email
            </a>
            <Link href={contactContent.instagram} target="_blank" className="hover:text-neutral-950">
              Instagram
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

## src/components/shared/button-link.tsx
import Link from "next/link";
import { ReactNode } from "react";

export function ButtonLink({ href, children }: { href: string; hildren: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-full border border-neutral-900 px-5 py-2.5 text-sm text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
    >
      {children}
    </Link>
  );
}

## src/components/shared/section-heading.tsx
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p> : null}
      <h2 className="text-3xl font-medium tracking-tight text-neutral-950 md:text-5xl">{title}</h2>
      {description ? <p className="text-base leading-7 text-neutral-600">{description}</p> : null}
    </div>
  );
}

## src/components/shared/media-frame.tsx
import Image from "next/image";

export function MediaFrame({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-neutral-100">
      <div className="relative aspect-[4/5] w-full">
        <Image src={src} alt={alt} fill priority={priority} className="object-cover" />
      </div>
    </div>
  );
}

## src/components/home/hero.tsx
import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/layout/section";

export function Hero() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Visual Producer</p>
          <h1 className="max-w-4xl text-5xl font-medium tracking-tight text-neutral-950 md:text-7xl md:leading-[1.02]">
            Creating elegant, emotional visuals for brands, spaces, and people.
          </h1>
          <p className="max-w-xl text-base leading-7 text-neutral-600 md:text-lg">
            A refined portfolio across motion and photography, shaped by intimacy, clarity, and restraint.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <ButtonLink href="/work">View Work</ButtonLink>
            <ButtonLink href="/contact">Contact</ButtonLink>
          </div>
        </div>

        <div className="rounded-[32px] bg-neutral-100 p-6 md:p-8">
          <p className="text-sm leading-7 text-neutral-600">
            Premium minimal direction with a cinematic edge. Built to feel personal, modern, and quietly bold.
          </p>
        </div>
      </div>
    </Section>
  );
}

## src/components/work/project-card.tsx
import Link from "next/link";
import { MediaFrame } from "@/components/shared/media-frame";
import { Project } from "@/lib/types";
import { formatCategory } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block space-y-4">
      <div className="transition duration-500 group-hover:-translate-y-1">
        <MediaFrame src={project.thumbnailUrl} alt={project.title} />
      </div>
      <div className="space-y-1">
        <h3 className="text-xl font-medium tracking-tight text-neutral-950">{project.title}</h3>
        <p className="text-sm capitalize text-neutral-500">{formatCategory(project.category)}</p>
      </div>
    </Link>
  );
}

## src/components/home/selected-work.tsx
import { featuredProjects } from "@/content/projects";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/work/project-card";

export function SelectedWork() {
  return (
    <Section>
      <div className="space-y-12">
        <SectionHeading
          eyebrow="Selected Work"
          title="A curated body of motion-led work."
          description="A selection of films and visual projects spanning social campaigns, real estate, weddings, and music-led edits."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}

## src/components/home/discipline-split.tsx
import Link from "next/link";
import { Section } from "@/components/layout/section";

export function DisciplineSplit() {
  return (
    <Section>
      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href="/work"
          className="rounded-[32px] border border-black/5 bg-neutral-50 p-8 transition hover:bg-neutral-100"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Motion</p>
          <h3 className="mt-4 text-3xl font-medium tracking-tight text-neutral-950">Film, campaigns, edits, and selected visual work.</h3>
        </Link>

        <Link
          href="/photography"
          className="rounded-[32px] border border-black/5 bg-neutral-50 p-8 transition hover:bg-neutral-100"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Photography</p>
          <h3 className="mt-4 text-3xl font-medium tracking-tight text-neutral-950">Portraits, weddings, and still imagery with an intimate editorial tone.</h3>
        </Link>
      </div>
    </Section>
  );
}

## src/components/home/about-snippet.tsx
import Link from "next/link";
import { aboutContent } from "@/content/about";
import { Section } from "@/components/layout/section";

export function AboutSnippet() {
  return (
    <Section>
      <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">About</p>
        <div className="space-y-6">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-950 md:text-5xl">
            {aboutContent.title}
          </h2>
          <p className="max-w-2xl text-base leading-7 text-neutral-600">{aboutContent.body[0]}</p>
          <Link href="/about" className="text-sm text-neutral-950 underline underline-offset-4">
            Read more
          </Link>
        </div>
      </div>
    </Section>
  );
}

## src/components/home/contact-cta.tsx
import { Section } from "@/components/layout/section";
import { contactContent } from "@/content/contact";

export function ContactCta() {
  return (
    <Section>
      <div className="rounded-[32px] border border-black/5 bg-neutral-50 p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Contact</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-medium tracking-tight text-neutral-950 md:text-5xl">
          {contactContent.closingLine}
        </h2>
        <a
          href={`mailto:${contactContent.email}`}
          className="mt-8 inline-block text-base text-neutral-950 underline underline-offset-4"
        >
          {contactContent.email}
        </a>
      </div>
    </Section>
  );
}

## src/components/work/related-projects.tsx
import { Project } from "@/lib/types";
import { ProjectCard } from "./project-card";

export function RelatedProjects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  return (
    <section className="space-y-8 border-t border-black/5 pt-12">
      <h2 className="text-2xl font-medium tracking-tight text-neutral-950">Related Work</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

## src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-[#f8f7f4] text-neutral-950 antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

## src/app/page.tsx
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { DisciplineSplit } from "@/components/home/discipline-split";
import { AboutSnippet } from "@/components/home/about-snippet";
import { ContactCta } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <DisciplineSplit />
      <AboutSnippet />
      <ContactCta />
    </>
  );
}

## src/app/work/page.tsx
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/work/project-card";

export default function WorkPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="space-y-12">
        <SectionHeading
          eyebrow="Work"
          title="Selected motion and visual projects."
          description="A curated portfolio spanning social campaigns, real estate, weddings, and music-led edits."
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

## src/app/work/[slug]/page.tsx
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/section";
import { MediaFrame } from "@/components/shared/media-frame";
import { getProjectBySlug, getRelatedProjects, formatCategory } from "@/lib/utils";
import { RelatedProjects } from "@/components/work/related-projects";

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

  return (
    <Section className="pt-20 md:pt-28">
      <div className="space-y-12">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">{formatCategory(project.category)}</p>
          <h1 className="text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">{project.title}</h1>
          <p className="max-w-2xl text-base leading-7 text-neutral-600">{project.shortDescription}</p>
        </div>

        <MediaFrame src={project.heroMediaUrl} alt={project.title} priority />

        <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div className="space-y-3 text-sm text-neutral-500">
            <p>Year: {project.year}</p>
            {project.client ? <p>Client: {project.client}</p> : null}
            <p>Services: {project.services.join(" · ")}</p>
          </div>

          <div className="space-y-6">
            {project.fullDescription ? (
              < className="max-w-2xl text-base leading-7 text-neutral-600">{project.fullDescription}</p>
            ) : null}

            {project.gallery?.length ? (
              <div className="grid gap-6 md:grid-cols-2">
                {project.gallery.map((image) => (
                  <MediaFrame key={image} src={image} alt={project.title} />
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <RelatedProjects projects={related} />
      </div>
    </Section>
  );
}

## src/app/photography/page.tsx
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { photoSeries } from "@/content/photography";
import { MediaFrame } from "@/components/shared/media-frame";

export default function PhotographyPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="space-y-12">
        <SectionHeading
          eyebrow="Photography"
          title="Still imagery with an intimate editorial tone."
          description="Portraits, weddings, and selected still work presented in a calmer, more spacious rhythm."
        />

        <div className="grid gap-10">
          {photoSeries.map((series) => (
            <div key={series.slug} className="space-y-5">
              <div className="space-y-2">
                <h2 className="text-2xl font-medium tracking-tight text-neutral-950 md:text-3xl">{series.title}</h2>
                {series.description ? <p className="text-neutral-600">{series.description}</p> : null}
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {series.images.map((image) => (
                  <MediaFrame key={image} src={image} alt={series.title} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

## src/app/about/page.tsx
import { Section } from "@/components/layout/section";
import { aboutContent } from "@/content/about";

export default function AboutPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="grid gap-10 md:grid-cols-[0.6fr_1.4fr]">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">{aboutContent.eyebrow}</p>
        <div className="space-y-6">
          <h1 className="max-w-4xl text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
            {aboutContent.title}
          </h1>
          <div className="max-w-2xl space-y-5 text-base leading-7 text-neutral-600">
            {aboutContent.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

## src/app/contact/page.tsx
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { contactContent } from "@/content/contact";

export default function ContactPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="space-y-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Contact</p>
        <h1 className="max-w-4xl text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
          Let’s create something thoughtful, polished, and visually lasting.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-neutral-600">{contactContent.closingLine}</p>
        <div className="flex flex-col gap-3 text-lg text-neutral-950">
          <a href={`mailto:${contactContent.email}`} className="underline underline-offset-4">
            {contactContent.email}
          </a>
          <Link href={contactContent.instagram} target="_blank" className="underline underline-offset-4">
            Instagram
          </Link>
        </div>
      </div>
    </Section>
  );
}

## src/app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
}

html {
  scroll-behavior: smooth;
}

body {
  text-rendering: optimizeLegibility;
}

a {
  text-decoration: none;
}
