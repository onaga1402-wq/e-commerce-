"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import {
  FREE_SHIPPING_NOTE,
  SUPPORT_EMAIL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
} from "@/lib/store-info";
import { Container } from "./container";
import { Logo } from "./logo";
import { focusRing } from "@/lib/styles";
import Link from "next/link";

const iconButtonClass = cn(
  "relative flex size-10 items-center justify-center rounded-full text-navy hover:bg-mint",
  focusRing,
);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 64rem)");
    const closeIfDesktop = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", closeIfDesktop);
    return () => media.removeEventListener("change", closeIfDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    menuRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function goHome() {
    setMenuOpen(false);
    scrollToTop();
  }

  const links = [
    { label: "Home", current: true, href: "/" },
    { label: "Shop", current: false, href: "/shop" },
    { label: "Categories", current: false, href: "/categories" },
    { label: "SignUp", current: false, href: "/signup" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="border-b border-line bg-zinc-50 text-xs text-copy">
        <Container className="flex h-9 items-center justify-between gap-3">
          <p className="min-w-0 truncate">{FREE_SHIPPING_NOTE}</p>
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <a
              className={cn("hover:text-fresh", focusRing)}
              href={`tel:${SUPPORT_PHONE_TEL}`}
            >
              {SUPPORT_PHONE_DISPLAY}
            </a>
            <a
              className={cn("hover:text-fresh", focusRing)}
              href={`mailto:${SUPPORT_EMAIL}`}
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-3">
        <div className="flex items-center gap-3 lg:gap-5">
          <Link
            href="/"
            type="button"
            className={cn("shrink-0 rounded-lg", focusRing)}
            aria-label="FreshCart home"
            onClick={goHome}
          >
            <Logo />
          </Link>

          <nav
            aria-label="Main"
            className="ml-auto hidden items-center gap-4 lg:flex"
          >
            {links.map((link) => (
              <Link
                href={link.href}
                key={link.label}
                type="button"
                className={cn(
                  "rounded-md px-1 text-sm font-medium text-navy hover:text-fresh",
                  focusRing,
                )}
                aria-current={link.current ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className={cn(iconButtonClass, "ml-auto lg:hidden")}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
          </button>
        </div>

        <nav
          id="mobile-nav"
          ref={menuRef}
          aria-label="Mobile"
          hidden={!menuOpen}
          className="mt-3 border-t border-line pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  className={cn(
                    "w-full rounded-md py-2 text-left text-sm font-medium text-navy hover:text-fresh",
                    focusRing,
                  )}
                  aria-current={link.current ? "page" : undefined}
                  onClick={link.run}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="sm:hidden">
              <a
                className={cn("block py-2 text-sm text-copy", focusRing)}
                href={`tel:${SUPPORT_PHONE_TEL}`}
              >
                {SUPPORT_PHONE_DISPLAY}
              </a>
            </li>
            <li className="sm:hidden">
              <a
                className={cn("block py-2 text-sm text-copy", focusRing)}
                href={`mailto:${SUPPORT_EMAIL}`}
              >
                {SUPPORT_EMAIL}
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
