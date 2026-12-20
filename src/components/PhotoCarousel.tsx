"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Photo = { src: string; alt: string };

export function PhotoCarousel({
  photos,
  eager = false,
  children,
}: {
  photos: Photo[];
  eager?: boolean;
  children?: React.ReactNode; // overlays: badges etc.
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const n = photos.length;

  const go = (x: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: ((x + n) % n) * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (el) setI(Math.round(el.scrollLeft / el.clientWidth));
  };

  const arrow =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-charcoal shadow-md transition hover:scale-105";

  return (
    <div className="relative h-70 overflow-hidden bg-stone-light m:h-44">
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, k) => (
          <div
            key={p.src}
            className="relative h-full w-full flex-none snap-start [scroll-snap-stop:always]"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              loading={eager && k === 0 ? "eager" : "lazy"}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>.

      {children}

      {n > 1 && (
        <>
          <button
            onClick={() => go(i - 1)}
            aria-label="Previous photo"
            className={`${arrow} left-3`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            onClick={() => go(i + 1)}
            aria-label="Next photo"
            className={`${arrow} right-3`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
            {photos.map((p, k) => (
              <button
                key={p.src}
                onClick={() => go(k)}
                aria-label={`Photo ${k + 1}`}
                className={`h-[7px] rounded-full transition-all ${k === i ? "w-5 bg-white" : "w-[7px] bg-white/60"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
