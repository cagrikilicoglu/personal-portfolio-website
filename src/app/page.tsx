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
