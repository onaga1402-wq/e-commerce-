"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/scroll";
import { focusRing, outlineLightButtonClass, whiteButtonClass } from "@/lib/styles";

const SLIDES = [
  {
    src: "/hero/produce-1.jpg",
    alt: "Refrigerated grocery shelves filled with lettuce, peppers, cucumbers, and squash",
    offer: "Free delivery on orders over EGP 500.",
  },
  {
    src: "/hero/produce-2.jpg",
    alt: "A market stall piled with tropical fruit, peppers, and root vegetables",
    offer: "Seasonal fruit and vegetables, packed the same day.",
  },
  {
    src: "/hero/produce-3.jpg",
    alt: "Fresh vegetables and fruit arranged around a wooden board",
    offer: "Browse categories and the live product catalog.",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  function show(index: number) {
    setActive((index + SLIDES.length) % SLIDES.length);
  }

  function releasePause(event: React.FocusEvent<HTMLElement>) {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || !event.currentTarget.contains(next)) {
      setPaused(false);
    }
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Promotions"
      className="relative h-72 overflow-hidden bg-fresh sm:h-80"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={releasePause}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          show(active + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          show(active - 1);
        }
      }}
    >
      {SLIDES.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={index === active ? slide.alt : ""}
          fill
          priority={index === 0}
          sizes="100vw"
          className={cn(
            "object-cover motion-safe:transition-opacity motion-safe:duration-500",
            index === active ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={index === active ? undefined : true}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#067536]/88 via-fresh/75 to-fresh/45" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-page items-center px-14 sm:px-16">
        <div className="max-w-xl">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Fresh Products Delivered to your Door
          </h1>
          <p className="mt-2 max-w-lg text-sm text-white/90 sm:text-base">{SLIDES[active].offer}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              className={cn(whiteButtonClass, focusRing)}
              onClick={() => scrollToSection("featured-products")}
            >
              Shop Now
            </button>
            <button
              type="button"
              className={cn(outlineLightButtonClass, focusRing)}
              onClick={() => scrollToSection("categories")}
            >
              Browse Categories
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={cn(
          "absolute top-1/2 left-3 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy hover:bg-white sm:left-5",
          focusRing,
        )}
        aria-label="Previous slide"
        onClick={() => show(active - 1)}
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        className={cn(
          "absolute top-1/2 right-3 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy hover:bg-white sm:right-5",
          focusRing,
        )}
        aria-label="Next slide"
        onClick={() => show(active + 1)}
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show slide ${index + 1} of ${SLIDES.length}`}
            aria-current={index === active ? "true" : undefined}
            className={cn(
              "h-2 rounded-full bg-white/70",
              index === active ? "w-6 bg-white" : "w-2",
              focusRing,
            )}
            onClick={() => show(index)}
          />
        ))}
      </div>
    </section>
  );
}
