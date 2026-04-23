import Link from "next/link";
import { contactContent } from "@/content/contact";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/[0.04] py-10">
      <Container>
        <div className="flex flex-col gap-4 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Nafee Kurdi</p>
          <div className="flex gap-6">
            <a
              href={`mailto:${contactContent.email}`}
              aria-label="Send email"
              className="transition hover:text-neutral-950"
            >
              Email
            </a>
            <Link
              href={contactContent.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="transition hover:text-neutral-950"
            >
              Instagram
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
