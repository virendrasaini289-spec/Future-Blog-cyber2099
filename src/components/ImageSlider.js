"use client";

import { useEffect, useRef, useState } from "react";
import BlogImage from "./BlogImage";

export default function ImageSlider({ images = [], alt }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (images.length < 2) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 4500);
    return () => clearInterval(timerRef.current);
  }, [images.length]);

  if (images.length === 0) {
    return <BlogImage className="w-full h-72 md:h-[420px] rounded-2xl" />;
  }

  return (
    <div className="glow-border rounded-2xl overflow-hidden relative">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img) => (
          <div key={img.id} className="min-w-full">
            <BlogImage src={img.url} alt={alt} className="w-full h-72 md:h-[420px] object-cover" />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            aria-label="Previous image"
            onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-[var(--color-cyan)] hover:bg-[var(--color-cyan)] hover:text-black transition-colors"
          >
            ‹
          </button>
          <button
            aria-label="Next image"
            onClick={() => setIndex((i) => (i + 1) % images.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-[var(--color-cyan)] hover:bg-[var(--color-cyan)] hover:text-black transition-colors"
          >
            ›
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((img, i) => (
              <button
                key={img.id}
                aria-label={`Go to image ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full ${i === index ? "bg-[var(--color-cyan)]" : "bg-white/30"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
