import Link from "next/link";
import { aboutContent } from "@/content/about";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

export function AboutSnippet() {
  return (
    <section className="pt-6 pb-16 md:pt-8 md:pb-24">
      <Container>
        <Reveal>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
              About
            </p>
            <div className="mt-6 max-w-2xl space-y-6">
              <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-medium leading-[1.15] tracking-tight text-neutral-950">
                {aboutContent.title}
              </h2>
              <p className="max-w-xl text-base leading-[1.8] text-neutral-500">
                {aboutContent.body[0]}
              </p>
              <Link
                href="/about"
                className="inline-block text-sm text-neutral-950 underline underline-offset-4 transition hover:text-neutral-600"
              >
                Read more
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
