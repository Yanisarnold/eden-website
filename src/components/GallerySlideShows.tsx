"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type GallerySlide = { src: string; alt: string };

export function GallerySlideshow({
  slides,
  interval = 5000,
}: {
  slides: GallerySlide[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      interval,
    );
    return () => clearInterval(id);
  }, [slides.length, interval, index]); // index: restarts the timer after a dot click

  return (
    <div>
      <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[16/7]">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={i === index ? slide.alt : ""}
            aria-hidden={i !== index}
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className={`object-cover object-center transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </figure>

      {slides.length > 1 && (
        <div className="mt-4 flex justify-center gap-2.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
              aria-current={i === index}
              className={`h-3 w-3 rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A37A27] ${
                i === index
                  ? "scale-110 bg-[#35451F]"
                  : "bg-[#35451F]/25 hover:bg-[#35451F]/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
