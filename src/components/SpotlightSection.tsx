"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROPERTIES } from "@/data/propangel";
import {
  MagneticButton,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function SpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const palace = PROPERTIES[0];

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.22 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
        {/* Sticky Portrait Image Frame */}
        <div className="lg:col-span-6">
          <div className="relative h-[64vh] overflow-hidden rounded-[28px] bg-[#D9D2C6] lg:sticky lg:top-[12vh] lg:h-[76vh]">
            <Image
              ref={imgRef}
              src="/images/palace-gold.jpg"
              alt="The Palace Gold, luxury residential tower at twilight"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 flex flex-col rounded-[18px] border border-white/25 bg-black/35 px-5 py-3.5 text-[#FBFAF7] backdrop-blur-md">
              <small className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-white/80">
                Starting
              </small>
              <b className="font-display text-3xl font-normal tracking-[-0.03em]">
                ₹1.15 Cr*
              </b>
            </div>
          </div>
        </div>

        {/* Right Editorial Overview & Facts */}
        <div className="flex flex-col justify-center gap-7 lg:col-span-6 lg:py-16">
          <RiseReveal>
            <p className="font-display text-lg italic text-[#6F6A62] sm:text-xl">
              Now introducing · The Palace Gold
            </p>
          </RiseReveal>

          <SplitLinesReveal
            text="Homes above the skyline"
            as="h2"
            className="font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#141311]"
          />

          <RiseReveal delay={0.08} className="space-y-4">
            <p className="text-[18px] leading-relaxed text-[#2B2926]">
              {palace.overview[0]}
            </p>
            <p className="text-[16px] leading-relaxed text-[#6F6A62]">
              {palace.overview[1]}
            </p>
          </RiseReveal>

          <dl className="mt-2 grid grid-cols-1 gap-6 border-t border-[#141311]/15 pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#6F6A62]">
                Residences
              </dt>
              <dd className="font-display mt-1 text-xl text-[#141311]">
                2, 3 &amp; 4 Bed
              </dd>
            </div>
            <div>
              <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#6F6A62]">
                Starting
              </dt>
              <dd className="font-display mt-1 text-xl text-[#141311]">
                ₹1.15 Cr*
              </dd>
            </div>
            <div>
              <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#6F6A62]">
                Address
              </dt>
              <dd className="font-display mt-1 text-xl text-[#141311]">
                WEH, Mira Road (E)
              </dd>
            </div>
          </dl>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <MagneticButton
              to={`/projects/${palace.slug}`}
              variant="dark"
              size="md"
            >
              View residences
            </MagneticButton>
            <MagneticButton href={palace.enquireUrl} variant="ghost" size="md">
              Enquire
            </MagneticButton>
          </div>

          <p className="text-xs text-[#6F6A62]">{palace.note}</p>
        </div>
      </div>
    </section>
  );
}
