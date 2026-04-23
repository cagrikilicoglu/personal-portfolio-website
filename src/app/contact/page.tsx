import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for selected projects, collaborations, and commissions.",
};

export default function ContactPage() {
  return (
    <Section className="pt-20 md:pt-28">
      <div className="space-y-10">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">Contact</p>
        <h1 className="max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight text-neutral-950 md:text-6xl">
          Let&apos;s create something thoughtful and visually lasting
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-neutral-500">
          {contactContent.closingLine}
        </p>
        <div className="flex flex-col gap-4 text-lg text-neutral-950 sm:flex-row sm:gap-8">
          <a
            href={`mailto:${contactContent.email}`}
            className="underline underline-offset-4 transition hover:text-neutral-600"
          >
            {contactContent.email}
          </a>
          <Link
            href={contactContent.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition hover:text-neutral-600"
          >
            Instagram
          </Link>
        </div>
      </div>
    </Section>
  );
}
