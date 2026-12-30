"use client";

import React from "react";
import Image from "next/image";
import { CORRIDORS, DEFAULT_WHATSAPP_MSG, whatsappUrl } from "@/data/propangel";
import {
  MagneticButton,
  ParallaxFrame,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

export function ClosingCtaSection() {
  return (
    <>
      {/* Corridors Marquee */}
      <div className="pa-marquee py-4 md:py-6">
        <div className="pa-marquee__track">
          {[0, 1].map((grp) => (
            <div key={grp} className="flex" aria-hidden={grp === 1}>
              {[...CORRIDORS, ...CORRIDORS, ...CORRIDORS, ...CORRIDORS].map(
                (corridor, i) => (
                  <span
                    key={`${grp}-${i}`}
                    className="font-display inline-flex items-center gap-6 pr-6 text-[clamp(1.65rem,4.4vw,4.2rem)] font-light tracking-[-0.04em] text-[#141311] md:gap-10 md:pr-10"
                  >
                    {corridor}
                    <span
                      aria-hidden="true"
                      className="h-4 w-[1.2px] rotate-[24deg] bg-[#9E733B] opacity-70"
                    />
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Full-Bleed Architectural Parallax Band */}
      <section className="relative flex h-[72svh] min-h-[460px] items-end overflow-hidden bg-[#141311] text-[#FBFAF7] md:h-[90vh] md:min-h-[540px]">
        <ParallaxFrame
          drift={10}
          reveal="none"
          className="absolute inset-0 h-full w-full"
        >
          <Image
            data-parallax-media
            src="/images/editorial/closing-banner.jpg"
            alt="JP Infra Endgame illuminated residential tower along Mira Road palm avenue at dusk"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-center will-change-transform"
            style={{ transform: "scale(1.18)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/25 to-black/78"
          />
        </ParallaxFrame>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-7 px-5 pb-12 sm:px-8 md:gap-8 md:pb-[10vh] lg:flex-row lg:items-end lg:px-12">
          <SplitLinesReveal
            text="Verified addresses across Mira Road and Mumbai."
            as="h2"
            className="font-display min-w-0 max-w-[14ch] text-[clamp(2.4rem,6vw,6.2rem)] font-extralight leading-[0.95] tracking-[-0.05em] text-[#FBFAF7]"
          />
          <MagneticButton
            href={whatsappUrl(DEFAULT_WHATSAPP_MSG)}
            variant="light"
            size="lg"
            className="self-start shrink-0 lg:self-end"
          >
            Book a site visit
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
