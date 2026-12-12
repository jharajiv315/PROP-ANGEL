"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/data/propangel";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function BrandMark({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`font-display inline-flex items-center gap-2.5 uppercase leading-none select-none ${
        light ? "text-[#FBFAF7]" : "text-[#141311]"
      } ${className}`}
    >
      <span className="text-[18px] font-semibold tracking-[0.07em]">Prop</span>
      <span
        aria-hidden="true"
        className="h-5 w-[1.2px] rotate-[24deg] bg-current opacity-80"
      />
      <span className="text-[18px] font-light tracking-[0.16em]">Angel</span>
    </span>
  );
}

export function Navbar({
  variant = "sticky",
  navRef,
}: {
  variant?: "hero-light" | "sticky";
  navRef?: React.RefObject<HTMLElement | null>;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 180 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHeroLight = variant === "hero-light";

  return (
    <>
      <header
        ref={navRef as React.RefObject<HTMLElement>}
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,border-color] duration-500 ${
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled || !isHeroLight
            ? "border-b border-[#141311]/10 bg-[#EFEAE2]/88 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 md:px-12 md:py-5">
          <Link href="/" aria-label="PropAngel home" className="relative z-10">
            <BrandMark />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-9 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href !== "/#services" &&
                (pathname === item.href ||
                  (item.href === "/projects" &&
                    pathname.startsWith("/projects/")));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`pa-nav-link py-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#141311]/78 transition-opacity hover:text-[#141311] ${
                    isActive ? "is-active text-[#141311]" : ""
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="pa-nav-link__rule rule-dotted"
                  />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-[#141311]/15 bg-[#FBFAF7]/85 text-[#141311] md:hidden"
          >
            <span
              className={`h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#EFEAE2] px-6 pb-10 pt-24 text-[#141311] md:hidden"
          >
            <nav className="flex flex-col border-t border-[#141311]/12">
              {NAV_ITEMS.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display flex items-baseline gap-4 border-b border-[#141311]/12 py-4 text-4xl font-light tracking-[-0.04em]"
                >
                  <span className="font-mono-meta text-xs text-[#6F6A62]">
                    0{i + 1}
                  </span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-2 text-sm text-[#6F6A62]">
              <a
                href={BRAND.phoneHref}
                className="text-lg font-medium text-[#141311]"
              >
                {BRAND.phoneDisplay}
              </a>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <span className="font-mono-meta text-xs uppercase tracking-wider">
                MahaRERA · {BRAND.rera}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
