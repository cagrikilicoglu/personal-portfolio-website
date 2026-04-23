import { Container } from "@/components/layout/container";
import { contactContent } from "@/content/contact";
import { Reveal } from "@/components/shared/reveal";

export function ContactCta() {
  return (
    <section className="pb-16 pt-6 md:pb-24 md:pt-8">
      <Container>
        <Reveal>
          <div className="rounded-[36px] bg-neutral-950 px-8 py-14 md:px-14 md:py-20">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
              Contact
            </p>
            <h2 className="mt-6 max-w-3xl text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-tight text-white">
              Let&apos;s create something thoughtful
              <br className="hidden md:inline" /> and visually lasting
            </h2>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <a
                href={`mailto:${contactContent.email}`}
                className="text-base text-white underline underline-offset-4 transition hover:text-neutral-300"
              >
                {contactContent.email}
              </a>
              <a
                href={contactContent.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-neutral-400 underline underline-offset-4 transition hover:text-white"
              >
                Instagram
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
