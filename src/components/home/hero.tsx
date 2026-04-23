"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

function fade(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  };
}

function HeroImage({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs uppercase tracking-[0.15em] text-neutral-400">
          {alt}
        </span>
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={alt}
      className="absolute inset-0 h-full w-full object-cover object-[center_30%] md:object-center"
      onError={() => setHasError(true)}
    />
  );
}

export function Hero() {
  return (
    <section className="relative md:min-h-[calc(100svh-4rem)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-10 pt-12 md:min-h-[calc(100svh-4rem)] md:flex-row md:items-stretch md:gap-12 md:px-10 md:pb-10 md:pt-10">
        {/* Copy */}
        <div className="flex shrink-0 flex-col justify-center md:w-[46%] md:py-8">
          <div className="space-y-7">
            <motion.p
              {...fade(0)}
              className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500"
            >
              Visual Producer
            </motion.p>

            <motion.h1
              {...fade(0.1)}
              className="text-[clamp(2.75rem,5.8vw,5.25rem)] font-medium leading-[1.04] tracking-tight text-neutral-950"
            >
              Elegant, emotional
              <br className="hidden md:inline" /> visuals for brands,
              <br className="hidden md:inline" /> spaces, and people.
            </motion.h1>

            <motion.p
              {...fade(0.2)}
              className="max-w-md text-base leading-relaxed text-neutral-500 md:text-[1.0625rem] md:leading-relaxed"
            >
              A refined portfolio across motion and photography,
              shaped by intimacy, clarity, and restraint.
            </motion.p>

            <motion.div
              {...fade(0.3)}
              className="flex items-center gap-5 pt-1"
            >
              <Link
                href="/work"
                className="inline-flex items-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                View Work
              </Link>
              <Link
                href="/contact"
                className="text-sm text-neutral-600 underline underline-offset-4 transition hover:text-neutral-950"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Media */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.15 }}
          className="relative aspect-[3/4] md:aspect-auto md:min-h-0 md:flex-1"
        >
          <div className="relative h-full overflow-hidden rounded-[32px] bg-neutral-100">
            <HeroImage src="/mock/hero-main.jpg" alt="Featured visual work" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
