"use client";

import { useRef, useState } from "react";
import { isExternalUrl } from "@/lib/utils";
import type { VideoOrientation } from "@/lib/types";

function PlayIcon() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-lg"
      aria-hidden="true"
    >
      <circle cx="28" cy="28" r="28" fill="white" fillOpacity="0.95" />
      <path d="M23 18L41 28L23 38V18Z" fill="#171717" />
    </svg>
  );
}

function Overlay({
  onPlay,
  label,
}: {
  onPlay: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onPlay}
      className="group absolute inset-0 z-10 flex flex-col items-center justify-center gap-4"
      aria-label={label}
    >
      <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/30" />
      <div className="relative transition duration-500 group-hover:scale-110">
        <PlayIcon />
      </div>
      <span className="relative text-xs font-medium uppercase tracking-[0.2em] text-white/90">
        Play Film
      </span>
    </button>
  );
}

function ExternalVideo({
  videoUrl,
  posterUrl,
  title,
  orientation,
  maxWidth,
}: {
  videoUrl: string;
  posterUrl: string;
  title: string;
  orientation: VideoOrientation;
  maxWidth: string;
}) {
  const isPortrait = orientation === "portrait";
  const aspectClass = isPortrait ? "aspect-[9/16]" : "aspect-[16/9]";

  return (
    <div className={isPortrait ? `mx-auto ${maxWidth}` : ""}>
      <a
        href={videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-[28px] bg-neutral-100"
        aria-label={`Watch ${title} — opens in new tab`}
      >
        <div className={`relative w-full ${aspectClass}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="transition duration-500 group-hover:scale-110">
              <PlayIcon />
            </div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/90">
              Watch Film
            </span>
          </div>
        </div>
      </a>
    </div>
  );
}

function InlineVideo({
  videoUrl,
  posterUrl,
  title,
  orientation,
  maxWidth,
}: {
  videoUrl: string;
  posterUrl: string;
  title: string;
  orientation: VideoOrientation;
  maxWidth: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handlePlay() {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
    } catch {
      // Browser blocked play — overlay stays visible, user can retry
    }
  }

  const isPortrait = orientation === "portrait";
  const aspectClass = isPortrait ? "aspect-[9/16]" : "aspect-[16/9]";
  const wrapperClass = isPortrait ? `mx-auto ${maxWidth}` : "";

  if (hasError) {
    return (
      <div className={wrapperClass}>
        <div className="relative overflow-hidden rounded-[28px] bg-neutral-100">
          <div className={`relative w-full ${aspectClass}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={posterUrl}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <div className="relative overflow-hidden rounded-[28px] bg-neutral-950">
        <div className={`relative w-full ${aspectClass}`}>
          <video
            ref={videoRef}
            src={videoUrl}
            poster={posterUrl}
            controls={hasStarted}
            playsInline
            preload="metadata"
            onPlay={() => setHasStarted(true)}
            onError={() => setHasError(true)}
            className={`absolute inset-0 h-full w-full ${hasStarted ? "object-contain" : "object-cover"}`}
          />

          {!hasStarted && (
            <Overlay
              onPlay={handlePlay}
              label={`Play ${title}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectVideo({
  videoUrl,
  posterUrl,
  title,
  orientation = "landscape",
  maxWidth = "max-w-xl",
}: {
  videoUrl: string;
  posterUrl: string;
  title: string;
  orientation?: VideoOrientation;
  maxWidth?: string;
}) {
  if (isExternalUrl(videoUrl)) {
    return (
      <ExternalVideo
        videoUrl={videoUrl}
        posterUrl={posterUrl}
        title={title}
        orientation={orientation}
        maxWidth={maxWidth}
      />
    );
  }

  return (
    <InlineVideo
      videoUrl={videoUrl}
      posterUrl={posterUrl}
      title={title}
      orientation={orientation}
      maxWidth={maxWidth}
    />
  );
}
