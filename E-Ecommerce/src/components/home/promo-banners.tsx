"use client";

import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/scroll";
import { Container } from "@/components/layout/container";
import { focusRing } from "@/lib/styles";

export function PromoBanners() {
  return (
    <section aria-label="Promotional offers">
      <Container className="grid grid-cols-1 gap-4 pb-2 md:grid-cols-2">
        <PromoBanner
          eyebrow="Weekend deal"
          title="Fresh Organic Fruits"
          offer="40% OFF"
          detail="Crisp seasonal fruit, packed for the week."
          action="Shop Now"
          className="bg-gradient-to-r from-[#14b85a] to-[#0a8f42]"
          onClick={() => scrollToSection("featured-products")}
        />
        <PromoBanner
          eyebrow="Fresh pick"
          title="Exotic Vegetables"
          offer="25% OFF"
          detail="Colorful produce for the next market run."
          action="Explore Now"
          className="bg-gradient-to-r from-[#ffb088] to-[#ff6d8a]"
          onClick={() => scrollToSection("categories")}
        />
      </Container>
    </section>
  );
}

function PromoBanner({
  eyebrow,
  title,
  offer,
  detail,
  action,
  className,
  onClick,
}: {
  eyebrow: string;
  title: string;
  offer: string;
  detail: string;
  action: string;
  className: string;
  onClick: () => void;
}) {
  return (
    <article className={cn("relative min-h-44 overflow-hidden rounded-xl p-6 text-white", className)}>
      <span className="pointer-events-none absolute -top-10 -right-8 size-32 rounded-full bg-white/15" />
      <span className="pointer-events-none absolute -bottom-12 right-16 size-24 rounded-full bg-white/10" />
      <p className="text-xs font-semibold tracking-wide uppercase">{eyebrow}</p>
      <h3 className="mt-2 text-xl font-semibold">{title}</h3>
      <p className="mt-1 text-2xl font-bold">{offer}</p>
      <p className="mt-1 max-w-xs text-sm text-white/90">{detail}</p>
      <button
        type="button"
        className={cn(
          "mt-4 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-navy hover:bg-mint",
          focusRing,
        )}
        onClick={onClick}
      >
        {action}
      </button>
    </article>
  );
}
