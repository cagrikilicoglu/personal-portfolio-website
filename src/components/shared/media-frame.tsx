"use client";

import Image from "next/image";
import { useState } from "react";
import { isExternalUrl } from "@/lib/utils";

export function MediaFrame({
  src,
  alt,
  priority = false,
  aspect = "aspect-[4/5]",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  aspect?: string;
}) {
  const [hasError, setHasError] = useState(false);
  const external = isExternalUrl(src);

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-neutral-100">
      <div className={`relative w-full ${aspect}`}>
        {hasError ? (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-xs uppercase tracking-[0.15em] text-neutral-400">
              {alt}
            </span>
          </div>
        ) : external ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className="object-cover"
            onError={() => setHasError(true)}
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            onError={() => setHasError(true)}
          />
        )}
      </div>
    </div>
  );
}
