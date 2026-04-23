import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

const cardClass =
  "group block rounded-3xl border border-black/[0.05] bg-neutral-100 p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)] md:p-8";

export function DisciplineSplit() {
  return (
    <section className="py-4 md:py-6">
      <Container>
        <Reveal>
          <div className="flex items-baseline justify-between border-t border-black/[0.06] pb-5 pt-6 md:pb-6 md:pt-8">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
              Explore
            </p>
            <Link
              href="/work"
              className="text-sm text-neutral-400 transition duration-300 hover:text-neutral-950"
            >
              View all work &rarr;
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <Reveal>
            <Link href="/work" className={cardClass}>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
                Motion
              </p>
              <h3 className="mt-3 max-w-sm text-xl font-medium leading-snug tracking-tight text-neutral-950 md:text-2xl">
                Film, campaigns, edits, and selected visual work
              </h3>
              <p className="mt-4 text-sm text-neutral-500 transition duration-300 group-hover:text-neutral-900">
                Explore work &rarr;
              </p>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <Link href="/photography" className={cardClass}>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
                Photography
              </p>
              <h3 className="mt-3 max-w-sm text-xl font-medium leading-snug tracking-tight text-neutral-950 md:text-2xl">
                Portraits and still imagery with an intimate editorial tone
              </h3>
              <p className="mt-4 text-sm text-neutral-500 transition duration-300 group-hover:text-neutral-900">
                Explore photography &rarr;
              </p>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
