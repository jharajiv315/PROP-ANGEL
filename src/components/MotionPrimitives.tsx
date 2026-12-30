"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Zunar-faithful masked line-by-line typography reveal.
 * Measures real visual lines, animates yPercent 108 -> 0, and reverts DOM cleanly on complete
 * so window resizes never clip text into stale line wrappers.
 */
export function SplitLinesReveal({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.07,
  duration = 1.05,
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "blockquote" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const originalText = text;
    const words = originalText.split(/\s+/).filter(Boolean);
    if (!words.length) return;

    el.innerHTML = words
      .map(
        (w, i) =>
          `<span class="inline-block" data-word-idx="${i}">${w}</span>${
            i < words.length - 1 ? " " : ""
          }`
      )
      .join("");

    const wordEls = Array.from(el.querySelectorAll("[data-word-idx]"));
    const lines: string[][] = [];
    let currentTop = -Infinity;

    wordEls.forEach((wEl) => {
      const top = (wEl as HTMLElement).offsetTop;
      if (Math.abs(top - currentTop) > 4) {
        lines.push([wEl.textContent || ""]);
        currentTop = top;
      } else {
        lines[lines.length - 1].push(wEl.textContent || "");
      }
    });

    el.innerHTML = lines
      .map(
        (lineWords) =>
          `<span class="split-mask"><span class="split-line">${lineWords.join(
            " "
          )}</span></span>`
      )
      .join("");

    const lineNodes = el.querySelectorAll(".split-line");
    if (!lineNodes.length) return;
    const ctx = gsap.context(() => {
      gsap.set(lineNodes, { yPercent: 108, opacity: 0.15, filter: "blur(3px)" });
      gsap.to(lineNodes, {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration,
        delay,
        stagger,
        ease: "power4.out",
        onComplete: () => {
          if (el.isConnected) {
            el.textContent = originalText;
          }
        },
        scrollTrigger: immediate
          ? undefined
          : {
              trigger: el,
              start: "top 88%",
              once: true,
            },
      });
    }, el);

    return () => {
      ctx.revert();
      el.textContent = originalText;
    };
  }, [text, delay, stagger, duration, immediate]);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
      aria-label={text}
    >
      {text}
    </Tag>
  );
}

/**
 * Character-level masked text splitting reveal with smooth blur settle (transitions-dev + Apple polish).
 */
export function SplitCharsReveal({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.025,
  duration = 0.9,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = el.querySelectorAll<HTMLElement>("[data-split-ch]");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { yPercent: 110, opacity: 0, filter: "blur(2.5px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration,
          delay,
          stagger,
          ease: "power4.out",
          clearProps: "transform,opacity,filter",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay, stagger, duration]);

  return (
    <Tag ref={ref as React.RefObject<never>} className={className} aria-label={text}>
      {text.split(" ").map((word, wIdx, arr) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          <span aria-hidden="true" className="inline-flex overflow-hidden py-[0.04em] -my-[0.04em]">
            {word.split("").map((ch, cIdx) => (
              <span
                key={`${wIdx}-${cIdx}`}
                data-split-ch
                className="inline-block will-change-transform"
              >
                {ch}
              </span>
            ))}
          </span>
          {wIdx < arr.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/**
 * Architectural drafting hairline with viewport-triggered SVG trace & crosshair endpoints.
 */
export function ArchitecturalDraftRule({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const line = wrap.querySelector<HTMLElement>("[data-draft-line]");
    const ticks = wrap.querySelectorAll<HTMLElement>("[data-draft-tick]");

    const ctx = gsap.context(() => {
      if (ticks.length) {
        gsap.fromTo(
          ticks,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: wrap,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            ease: "power3.inOut",
            clearProps: "transform",
            scrollTrigger: {
              trigger: wrap,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  const strokeColor = light ? "bg-white/22" : "bg-[#141311]/16";
  const tickColor = light ? "text-[#E5C69B]" : "text-[#9E733B]";

  return (
    <div
      ref={wrapRef}
      role="presentation"
      className={`flex w-full items-center gap-2.5 ${className}`}
    >
      <svg
        data-draft-tick
        viewBox="0 0 10 10"
        className={`h-2.5 w-2.5 shrink-0 ${tickColor}`}
        aria-hidden="true"
      >
        <path
          d="M5 0V10M0 5H10"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span
        data-draft-line
        className={`h-px flex-1 origin-left ${strokeColor}`}
      />
      <svg
        data-draft-tick
        viewBox="0 0 10 10"
        className={`h-2.5 w-2.5 shrink-0 ${tickColor}`}
        aria-hidden="true"
      >
        <path
          d="M5 0V10M0 5H10"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

/**
 * Zunar-faithful vertical rise reveal with Apple smooth-out blurred settle.
 */
export function RiseReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  duration = 0.85,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, filter: "blur(2px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration,
          delay,
          ease: "power3.out",
          clearProps: "transform,opacity,filter",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Zunar dotted horizontal divider rule that draws left-to-right on scroll.
 */
export function DottedRule({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.15,
          ease: "power3.inOut",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      role="presentation"
      className={`rule-dotted ${light ? "rule-dotted--light" : ""} ${className}`}
    />
  );
}

/**
 * Rounded architectural image frame with Zunar pop/clip reveal and Lenis-locked continuous parallax.
 */
export function ParallaxFrame({
  children,
  className = "",
  drift = 6,
  reveal = "pop",
}: {
  children: React.ReactNode;
  className?: string;
  drift?: number;
  reveal?: "pop" | "clip" | "clip-left" | "clip-right" | "none";
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (reveal === "pop") {
        gsap.fromTo(
          el,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      } else if (reveal === "clip" || reveal === "clip-left" || reveal === "clip-right") {
        const fromVars =
          reveal === "clip-left"
            ? { clipPath: "inset(0% 100% 0% 0% round 24px)", x: -42, opacity: 0.25 }
            : reveal === "clip-right"
              ? { clipPath: "inset(0% 0% 0% 100% round 24px)", x: 42, opacity: 0.25 }
              : { clipPath: "inset(14% 0% 0% 0% round 24px)", y: 24, opacity: 0.35 };

        gsap.fromTo(el, fromVars, {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          x: 0,
          y: 0,
          opacity: 1,
          duration: 1.15,
          ease: "power3.out",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });

        const settleTarget = el.querySelector("[data-parallax-settle]");
        if (settleTarget) {
          gsap.fromTo(
            settleTarget,
            { scale: 1.09 },
            {
              scale: 1,
              duration: 1.35,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      }

      const target = el.querySelector("[data-parallax-media]");
      if (target && drift !== 0) {
        gsap.fromTo(
          target,
          { yPercent: -drift },
          {
            yPercent: drift,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [drift, reveal]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

/**
 * Scroll-scrubbed word-by-word opacity reveal synchronized with Lenis.
 */
export function ScrubWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wordNodes = el.querySelectorAll("[data-scrub-word]");
    if (!wordNodes.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordNodes,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 48%",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span data-scrub-word className="inline-block">
            {word}
          </span>
          {idx < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </p>
  );
}

/**
 * Animated count-up stat number.
 */
export function CountUp({
  value,
  suffix = "",
  format = false,
  className = "",
}: {
  value: number;
  suffix?: string;
  format?: boolean;
  className?: string;
}) {
  const numRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = numRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const formatNum = (n: number) =>
      format ? Math.round(n).toLocaleString("en-IN") : String(Math.round(n));

    el.textContent = "0";
    const state = { v: 0 };
    let tween: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      const playCount = () => {
        tween?.kill();
        state.v = 0;
        el.textContent = "0";
        tween = gsap.to(state, {
          v: value,
          duration: 1.85,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = formatNum(state.v);
          },
        });
      };

      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        onEnter: playCount,
        onEnterBack: playCount,
        onLeaveBack: () => {
          tween?.kill();
          state.v = 0;
          el.textContent = "0";
        },
      });
    }, el);

    return () => {
      tween?.kill();
      ctx.revert();
    };
  }, [value, format]);

  return (
    <span className={`tabular-nums ${className}`}>
      <span ref={numRef}>
        {format ? value.toLocaleString("en-IN") : value}
      </span>
      {suffix}
    </span>
  );
}

/**
 * Zunar-style radial cursor-origin button (light, dark, accent, ghost, or circle).
 * Computes exact cursor entry coordinates (--btn-x, --btn-y, --btn-r) on pointerenter/leave.
 */
export function MagneticButton({
  href,
  to,
  onClick,
  children,
  variant = "dark",
  size = "md",
  showArrow = true,
  className = "",
  type = "button",
  ariaLabel,
  target,
}: {
  href?: string;
  to?: string;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  variant?: "dark" | "light" | "accent" | "ghost" | "circle";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
  target?: string;
}) {
  const btnRef = useRef<HTMLElement | null>(null);

  const updateOrigin = (e: React.PointerEvent) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(e.clientY - rect.top, 0), rect.height);
    const r = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y)
    );
    el.style.setProperty("--btn-x", `${x}px`);
    el.style.setProperty("--btn-y", `${y}px`);
    el.style.setProperty("--btn-r", `${r + 2}px`);
  };

  const baseStyles: Record<string, string> = {
    dark: "bg-[#141311] text-[#EFEAE2] border border-[#141311] hover:text-[#141311]",
    light:
      "bg-[#FBFAF7] text-[#141311] border border-[#FBFAF7] hover:text-[#FBFAF7]",
    accent:
      "bg-[#9E733B] text-[#FBFAF7] border border-[#9E733B] hover:text-[#FBFAF7]",
    ghost:
      "bg-transparent text-[#141311] border border-[#141311]/25 hover:text-[#EFEAE2] hover:border-[#141311]",
    circle:
      "bg-[#FBFAF7] text-[#141311] border border-[#141311]/15 hover:text-[#FBFAF7]",
  };

  const fillStyles: Record<string, string> = {
    dark: "bg-[#EFEAE2]",
    light: "bg-[#9E733B]",
    accent: "bg-[#141311]",
    ghost: "bg-[#141311]",
    circle: "bg-[#141311]",
  };

  const sizeStyles =
    variant === "circle"
      ? size === "lg"
        ? "h-14 w-14 rounded-full p-0"
        : "h-11 w-11 rounded-full p-0"
      : size === "lg"
        ? "h-13 px-7 rounded-full text-[15px] font-medium"
        : size === "sm"
          ? "h-10 px-5 rounded-full text-[13px] font-medium"
          : "h-12 px-6 rounded-full text-[14px] font-medium";

  const sharedClasses = `pa-btn group shrink-0 ${baseStyles[variant]} ${sizeStyles} ${className}`;

  const inner = (
    <>
      <span
        className={`pa-btn__fill ${fillStyles[variant]}`}
        aria-hidden="true"
      />
      <span className="pa-btn__label">
        {children}
        {showArrow && (
          <ArrowUpRight
            className={`transition-transform duration-500 ease-out group-hover:rotate-45 ${
              variant === "circle" ? "h-5 w-5" : "h-4 w-4"
            }`}
            strokeWidth={1.75}
          />
        )}
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={to}
        onPointerEnter={updateOrigin}
        onPointerLeave={updateOrigin}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target ?? (href.startsWith("http") ? "_blank" : undefined)}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onPointerEnter={updateOrigin}
        onPointerLeave={updateOrigin}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onPointerEnter={updateOrigin}
      onPointerLeave={updateOrigin}
      onClick={onClick}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {inner}
    </button>
  );
}
