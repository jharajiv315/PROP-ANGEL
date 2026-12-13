"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, whatsappUrl } from "@/data/propangel";
import {
  DottedRule,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ApproachSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<((v: number) => void) | null>(null);
  const quickYRef = useRef<((v: number) => void) | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useIsomorphicLayoutEffect(() => {
    const floater = floatRef.current;
    const list = listRef.current;
    if (!list) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (floater && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.set(floater, { xPercent: -50, yPercent: -50, scale: 0.7, opacity: 0 });
        quickXRef.current = gsap.quickTo(floater, "x", {
          duration: 0.5,
          ease: "power3.out",
        });
        quickYRef.current = gsap.quickTo(floater, "y", {
          duration: 0.5,
          ease: "power3.out",
        });
      }

      if (!prefersReduced) {
        const rows = gsap.utils.toArray<HTMLElement>("[data-service-row]", list);
        const rules = gsap.utils.toArray<HTMLElement>("[data-service-rule]", list);

        gsap.set(rows, { opacity: 0, y: 24, filter: "blur(2px)" });
        gsap.set(rules, { scaleX: 0 });

        ScrollTrigger.batch(rows, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            const batchRules = batch
              .map((r) => r.querySelector("[data-service-rule]"))
              .filter(Boolean);

            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.08,
              clearProps: "transform,opacity,filter",
            });

            gsap.to(batchRules, {
              scaleX: 1,
              duration: 0.95,
              ease: "power3.inOut",
              stagger: 0.08,
              clearProps: "transform",
            });
          },
        });
      }
    }, list);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list || !quickXRef.current || !quickYRef.current) return;
    const rect = list.getBoundingClientRect();
    quickXRef.current(e.clientX - rect.left);
    quickYRef.current(e.clientY - rect.top);
  };

  const handleEnterItem = (idx: number) => {
    setHoveredIdx(idx);
    if (floatRef.current) {
      gsap.to(floatRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  const handleLeaveList = () => {
    setHoveredIdx(null);
    if (floatRef.current) {
      gsap.to(floatRef.current, {
        scale: 0.7,
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 md:mb-20 lg:flex-row lg:items-end">
        <div>
          <RiseReveal>
            <p className="font-display mb-4 text-lg italic text-[#6F6A62] sm:text-xl">
              What we offer
            </p>
          </RiseReveal>
          <SplitLinesReveal
            text="Services designed for results"
            as="h2"
            className="font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#141311]"
          />
        </div>
        <RiseReveal delay={0.1}>
          <p className="max-w-sm text-[16px] leading-relaxed text-[#2B2926]">
            Minimal, efficient, and client-focused support from first site visit
            to property registration.
          </p>
        </RiseReveal>
      </div>

      <DottedRule />

      <div
        ref={listRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleLeaveList}
        className="relative"
      >
        {/* GSAP quickTo cursor-following preview card (desktop pointer hover) */}
        <div
          ref={floatRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-20 hidden h-64 w-52 overflow-hidden rounded-[18px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] will-change-transform lg:block"
        >
          {SERVICES.map((srv, idx) => (
            <Image
              key={srv.title}
              src={srv.image}
              alt=""
              fill
              sizes="220px"
              className={`object-cover transition-opacity duration-300 ${
                hoveredIdx === idx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        {SERVICES.map((srv, idx) => (
          <a
            key={srv.title}
            data-service-row
            href={whatsappUrl(
              `Hi PropAngel, I need assistance with: ${srv.title}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => handleEnterItem(idx)}
            className="group relative grid grid-cols-[44px_1fr_46px] items-center gap-4 py-8 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] hover:bg-[#FBFAF7]/45 md:grid-cols-[72px_1.2fr_1fr_48px] md:gap-6 md:py-11"
          >
            <span className="font-mono-meta text-xs text-[#6F6A62] transition-colors duration-[var(--duration-fast)] group-hover:text-[#9E733B]">
              {srv.num}
            </span>
            <h3 className="font-display text-[clamp(1.75rem,4vw,4rem)] font-light leading-none tracking-[-0.045em] text-[#141311] transition-transform duration-[var(--duration-medium)] ease-[var(--ease-smooth-out)] group-hover:translate-x-3.5">
              {srv.title}
            </h3>
            <p className="col-span-2 col-start-2 text-sm leading-relaxed text-[#6F6A62] md:col-span-1 md:col-start-auto">
              {srv.text}
            </p>
            <span className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border border-[#141311]/25 text-[#141311] transition-[transform,background-color,color,border-color] duration-[var(--duration-medium)] ease-[var(--ease-smooth-out)] group-hover:rotate-45 group-hover:border-[#9E733B] group-hover:bg-[#141311] group-hover:text-[#EFEAE2] md:col-start-auto">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </span>
            <span
              data-service-rule
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#141311]/15 transition-colors duration-[var(--duration-fast)] group-hover:bg-[#9E733B]/45"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
