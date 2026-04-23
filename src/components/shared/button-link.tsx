import Link from "next/link";
import { ReactNode } from "react";

export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-full border border-neutral-900 px-5 py-2.5 text-sm text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
    >
      {children}
    </Link>
  );
}
