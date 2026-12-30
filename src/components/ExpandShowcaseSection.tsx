"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArchitecturalDraftRule,
  RiseReveal,
  SplitCharsReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ExpandShowcaseSection() {
  const wrapRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const wrap = wrapRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!wrap || !frame || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(14% 16% 14% 16% round 32px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top 85%",
            end: "top top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        img,
        { scale: 1.26 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      if (word1Ref.current) {
        gsap.to(word1Ref.current, {
          y: () => -0.14 * window.innerHeight * 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      if (word2Ref.current) {
        gsap.to(word2Ref.current, {
          y: () => -0.04 * window.innerHeight * 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="relative h-[102svh] w-full overflow-x-clip md:h-[115vh]">
      <div
        ref={frameRef}
        className="sticky top-0 h-[88svh] min-h-[540px] w-full overflow-hidden bg-[#141311] md:h-[100vh]"
      >
        <Image
          ref={imgRef}
          src="/images/editorial/showcase-interior.jpg"
          alt="KALPATARU Srishti Namaah sunlit living and dining interior overlooking Mira Road"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-center will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/70"
        />

        <div className="absolute inset-x-5 bottom-10 z-10 mx-auto flex max-w-[1440px] flex-col justify-between gap-5 text-[#FBFAF7] sm:inset-x-8 md:bottom-[12vh] md:flex-row md:items-end md:gap-6 md:px-4">
          <h2 className="font-display text-[clamp(2.9rem,14vw,13rem)] font-extralight leading-[0.86] tracking-[-0.06em]">
            <span ref={word1Ref} className="block will-change-transform">
              <SplitCharsReveal text="mira road" delay={0.05} stagger={0.03} />
            </span>
            <span
              ref={word2Ref}
              className="block pl-[0.35em] will-change-transform sm:pl-[0.55em]"
            >
              <SplitCharsReveal text="mumbai" delay={0.18} stagger={0.03} />
            </span>
          </h2>
          <RiseReveal delay={0.14} className="max-w-[300px] space-y-3">
            <ArchitecturalDraftRule light />
            <p className="text-[15px] leading-relaxed text-[#FBFAF7]/85">
              Residential towers and commercial addresses verified for title
              clarity, connectivity, and long-term value.
            </p>
          </RiseReveal>
        </div>
      </div>
    </section>
  );
}
