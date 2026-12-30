"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  BRAND,
  CORRIDORS,
  DEFAULT_WHATSAPP_MSG,
  whatsappUrl,
} from "@/data/propangel";
import { BrandMark } from "@/components/Navbar";
import {
  ArchitecturalDraftRule,
  MagneticButton,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FOOTER_CELLS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "JP Infra Endgame", href: "/projects/jp-infra-endgame" },
  { label: "SUNTECK Sky Park", href: "/projects/sunteck" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const footer = footerRef.current;
    const word = wordRef.current;
    if (!footer || !word) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = word.querySelectorAll("[data-footer-char]");
    const cells = footer.querySelectorAll(".footer-cell");
    const ctx = gsap.context(() => {
      if (cells.length) {
        gsap.fromTo(
          cells,
          { opacity: 0, y: 16, filter: "blur(2px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.7,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform,opacity,filter",
            scrollTrigger: {
              trigger: cells[0],
              start: "top 96%",
              once: true,
            },
          }
        );
      }

      if (chars.length) {
        gsap.fromTo(
          chars,
          { yPercent: 100 },
          {
            yPercent: 0,
            duration: 0.72,
            ease: "expo.out",
            stagger: 0.02,
            clearProps: "transform",
            scrollTrigger: {
              trigger: word,
              start: "top 98%",
              once: true,
            },
          }
        );
      }
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full overflow-hidden bg-[#121110] pt-14 text-[#EFEAE2] md:pt-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Conversion CTA Block */}
        <div className="pb-10 md:pb-20">
          <RiseReveal>
            <p className="mb-4 text-sm text-[#EFEAE2]/72">
              Ready to take the next step in Mumbai real estate?
            </p>
          </RiseReveal>
          <SplitLinesReveal
            text="Let’s find the address you’ll call home."
            as="h2"
            className="font-display max-w-[14ch] text-[clamp(2.35rem,5.8vw,5.4rem)] font-light leading-[0.98] tracking-[-0.045em] text-[#EFEAE2]"
          />
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <MagneticButton
              href={whatsappUrl(DEFAULT_WHATSAPP_MSG)}
              variant="light"
              size="lg"
            >
              Chat on WhatsApp
            </MagneticButton>
            <a
              href={BRAND.phoneHref}
              className="font-display inline-flex min-h-[44px] items-center border-b border-white/25 text-xl tracking-[-0.02em] text-[#EFEAE2] transition-colors hover:border-[#E5C69B] hover:text-[#E5C69B] sm:text-2xl"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Interactive Zunar Dashed-Grid Quick Navigation */}
        <nav aria-label="Footer navigation" className="pb-10 md:pb-14">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {FOOTER_CELLS.map((cell) => (
              <li key={cell.href} className="footer-cell">
                <Link
                  href={cell.href}
                  className="footer-cell__link font-mono-meta text-xs uppercase tracking-[0.14em]"
                >
                  <span className="footer-cell__label">{cell.label}</span>
                </Link>
                <ArrowUpRight
                  className="footer-cell__arrow h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </nav>

        <ArchitecturalDraftRule light />

        {/* Clean 4-Column Structured Information Grid */}
        <div className="grid gap-8 py-9 sm:grid-cols-2 md:gap-10 md:py-12 lg:grid-cols-[0.9fr_1.3fr_1fr_1fr]">
          <div className="flex flex-col justify-between gap-4">
            <Link
              href="/"
              aria-label="PropAngel home"
              className="inline-flex min-h-[44px] items-center"
            >
              <BrandMark light />
            </Link>
            <p className="text-[13px] leading-relaxed text-[#EFEAE2]/72">
              {BRAND.legalLine}
              <span className="font-mono-meta mt-2 block text-[11px] uppercase tracking-[0.08em] text-[#E5C69B]">
                MahaRERA · {BRAND.rera}
              </span>
            </p>
          </div>

          <div>
            <h3 className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.16em] text-[#EFEAE2]/68">
              Office
            </h3>
            <a
              href={BRAND.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-[15px] leading-relaxed text-[#EFEAE2]/90 transition-colors hover:text-[#E5C69B]"
            >
              {BRAND.address}
            </a>
          </div>

          <div>
            <h3 className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.16em] text-[#EFEAE2]/68">
              Connect
            </h3>
            <ul className="flex flex-col gap-1.5">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex min-h-[36px] items-center text-[15px] text-[#EFEAE2]/90 transition-colors hover:text-[#E5C69B]"
                >
                  {BRAND.email}
                </a>
              </li>
              {BRAND.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[15px] text-[#EFEAE2]/90 transition-colors hover:text-[#E5C69B]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.16em] text-[#EFEAE2]/68">
              We cover
            </h3>
            <p className="text-[15px] leading-relaxed text-[#EFEAE2]/90">
              {CORRIDORS.join(" · ")}
            </p>
          </div>
        </div>

        {/* Massive Scroll-Revealed PROPANGEL Wordmark */}
        <div
          ref={wordRef}
          aria-hidden="true"
          className="font-display flex justify-center overflow-hidden pb-6 pt-8 text-[clamp(3rem,13.5vw,12.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#EFEAE2] select-none"
        >
          {"PROPANGEL".split("").map((char, idx) => (
            <span key={idx} data-footer-char className="inline-block">
              {char}
            </span>
          ))}
        </div>

        {/* Legal Strip */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/14 py-7 text-[12px] leading-relaxed text-[#EFEAE2]/68 md:flex-row md:items-center">
          <span>
            © {new Date().getFullYear()} {BRAND.name} · MahaRERA Reg. No.{" "}
            {BRAND.rera}
          </span>
          <span className="max-w-xl md:text-right">
            Images are for representation only. Project details, prices and
            availability are subject to change. Please verify with the
            respective MahaRERA registration before purchase.
          </span>
        </div>

        {/* Studio Attribution */}
        <div className="flex items-center justify-center pb-8 pt-1">
          <div className="group inline-flex items-center gap-2 text-[12.5px] tracking-[0.01em] text-[#EFEAE2]/60">
            <span>Designed by</span>
            <span className="inline-flex items-center gap-1.5 font-semibold tracking-[-0.01em] text-[#FFFFFF]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="h-[18px] w-[18px] shrink-0 transition-transform duration-500 ease-[var(--ease-smooth-out)] group-hover:rotate-12"
              >
                <path
                  fill="currentColor"
                  d="M88 50C88 66.37 77.517 80.9 61.982 86.061C46.448 91.223 29.353 85.856 19.557 72.742C9.76 59.627 9.462 41.713 18.819 28.281C28.175 14.848 45.082 8.917 60.779 13.561C62.898 14.188 64.107 16.413 63.48 18.531C62.854 20.65 60.628 21.859 58.51 21.232C46.117 17.566 32.77 22.249 25.383 32.853C17.997 43.458 18.231 57.601 25.966 67.954C33.7 78.308 47.196 82.545 59.46 78.47C71.724 74.394 80 62.923 80 50C80 47.791 81.791 46 84 46C86.209 46 88 47.791 88 50ZM84 29.1C84 32.69 81.09 35.6 77.5 35.6C73.91 35.6 71 32.69 71 29.1C71 25.51 73.91 22.6 77.5 22.6C81.09 22.6 84 25.51 84 29.1Z"
                />
              </svg>
              <span>Voyager</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
