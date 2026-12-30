import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BRAND, PROPERTIES } from "@/data/propangel";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ConnectivityAccordion } from "@/components/ConnectivityAccordion";
import {
  DottedRule,
  MagneticButton,
  ParallaxFrame,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return PROPERTIES.filter((p) => p.detail).map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detailedList = PROPERTIES.filter((p) => p.detail);
  const project = detailedList.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const nextProject =
    detailedList[(detailedList.indexOf(project) + 1) % detailedList.length];

  return (
    <main className="min-h-screen bg-[#EFEAE2] text-[#141311]">
      <Navbar variant="sticky" />

      {/* Full-bleed Rounded Hero */}
      <section className="mx-auto w-full max-w-[1440px] px-3 pt-24 sm:px-5 sm:pt-28 md:px-6">
        <div className="relative flex min-h-[76vh] flex-col justify-between overflow-hidden rounded-[26px] bg-[#141311] p-7 text-[#FBFAF7] sm:p-10 md:rounded-[32px] md:p-14">
          <ParallaxFrame
            drift={7}
            reveal="none"
            className="!absolute inset-0 h-full w-full"
          >
            <div className="relative h-full w-full">
              <Image
                data-parallax-media
                src={project.image}
                alt={`${project.name} — ${project.location}`}
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover object-center will-change-transform"
                style={{ transform: "scale(1.16)" }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/80"
            />
          </ParallaxFrame>

          <div className="relative z-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-4 py-2 text-xs font-medium text-[#FBFAF7] backdrop-blur-md transition-colors hover:bg-[#FBFAF7] hover:text-[#141311]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Projects
            </Link>
          </div>

          <div className="relative z-10 mt-16">
            <SplitLinesReveal
              text={project.name}
              as="h1"
              immediate
              className="font-display text-[clamp(3rem,9.5vw,8.5rem)] font-light uppercase leading-[0.9] tracking-[-0.05em]"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/30 bg-white/12 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
                {project.type}
              </span>
              <span className="rounded-full border border-white/30 bg-white/12 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
                {project.location}
              </span>
              <span className="rounded-full border border-white/30 bg-white/12 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
                {project.tagline}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Fact Cards */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.facts.map((fact, idx) => (
            <RiseReveal key={fact.label} delay={idx * 0.04}>
              <div className="flex min-h-[140px] flex-col justify-between rounded-[20px] border border-[#141311]/10 bg-[#FBFAF7] p-6 shadow-[0_20px_50px_-42px_rgba(20,19,17,0.4)]">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#6F6A62]">
                  {fact.label}
                </span>
                <b className="font-display text-xl font-normal tracking-[-0.02em] text-[#141311] sm:text-2xl">
                  {fact.value}
                </b>
              </div>
            </RiseReveal>
          ))}
        </div>
      </section>

      {/* Overview */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
        <DottedRule className="mb-12" />
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
              Project Overview
            </p>
            <SplitLinesReveal
              text={project.tagline}
              as="h2"
              className="font-display text-[clamp(1.8rem,3.6vw,3.2rem)] font-light leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <div className="space-y-5 lg:col-span-7">
            {project.overview.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-xl leading-snug text-[#2B2926]"
                    : "text-[15px] leading-relaxed text-[#6F6A62]"
                }
              >
                {para}
              </p>
            ))}
            {project.note && (
              <p className="text-xs text-[#6F6A62]">{project.note}</p>
            )}
          </div>
        </div>
      </section>

      {/* Asymmetric Parallax Gallery */}
      {project.gallery.length > 0 && (
        <section className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
          <div className="grid gap-5 md:grid-cols-12">
            {project.gallery.map((img, i) => {
              const spanClass =
                i === 0
                  ? "md:col-span-7 aspect-[16/11]"
                  : i === 1
                    ? "md:col-span-5 aspect-[4/3] md:aspect-auto"
                    : i === 2
                      ? "md:col-span-5 aspect-[4/4.2]"
                      : "md:col-span-7 aspect-[16/10] md:aspect-auto";
              return (
                <ParallaxFrame
                  key={`${img}-${i}`}
                  drift={6}
                  reveal={i % 2 === 0 ? "clip-left" : "clip-right"}
                  className={`group rounded-[22px] bg-[#D9D2C6] transition-shadow duration-500 hover:shadow-[0_24px_54px_-22px_rgba(20,19,17,0.3)] ${spanClass}`}
                >
                  <div
                    data-parallax-settle
                    className="relative h-full w-full will-change-transform"
                  >
                    <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                      <Image
                        data-parallax-media
                        src={img}
                        alt={`${project.name} interior view ${i + 1}`}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="object-cover will-change-transform"
                        style={{ transform: "scale(1.14)" }}
                      />
                    </div>
                  </div>
                </ParallaxFrame>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-[#6F6A62]">Representative images.</p>
        </section>
      )}

      {/* Amenities Dark Section */}
      {project.amenities.length > 0 && (
        <section className="mx-auto w-full max-w-[1440px] px-3 py-10 sm:px-5 md:px-6">
          <div className="grid gap-10 rounded-[26px] bg-[#121110] p-7 text-[#EFEAE2] sm:p-10 md:rounded-[32px] md:p-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#E5C69B]">
                Amenities
              </p>
              <SplitLinesReveal
                text="Designed around everyday comfort"
                as="h2"
                className="font-display text-[clamp(1.8rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.035em]"
              />
            </div>

            <ul className="grid border-t border-white/15 sm:grid-cols-2 lg:col-span-7">
              {project.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="font-display border-b border-white/15 py-4 pr-4 text-lg tracking-[-0.015em] text-[#EFEAE2]/90"
                >
                  {amenity}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Highlights (e.g. JP Connect) */}
      {project.highlights && (
        <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-2">
            {project.highlights.map((grp) => (
              <div key={grp.title}>
                <p className="font-mono-meta mb-4 text-xs uppercase tracking-[0.18em] text-[#9E733B]">
                  {grp.title}
                </p>
                <ul className="border-t border-[#141311]/15">
                  {grp.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 border-b border-[#141311]/15 py-4 text-sm text-[#141311]"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#9E733B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Connectivity Accordion */}
      {project.connectivity && (
        <section className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
                Location &amp; Connectivity
              </p>
              <SplitLinesReveal
                text="Everything within reach of Mira Road East"
                as="h2"
                className="font-display text-[clamp(1.8rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.035em]"
              />
            </div>
            <div className="lg:col-span-7">
              <ConnectivityAccordion groups={project.connectivity} />
            </div>
          </div>
        </section>
      )}

      {/* Map Embed */}
      {project.mapEmbed && (
        <section className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
          <p className="font-mono-meta mb-2 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
            Address
          </p>
          <p className="mb-6 text-lg text-[#141311]">{project.address}</p>
          <div className="aspect-[16/7] overflow-hidden rounded-[24px] border border-[#141311]/12 bg-[#D9D2C6]">
            <iframe
              title={`${project.name} location`}
              src={project.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale contrast-105"
            />
          </div>
        </section>
      )}

      {/* Enquire Band */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-t border-[#141311]/15 pt-12 md:flex-row md:items-end">
          <SplitLinesReveal
            text={`Interested in ${project.name}?`}
            as="h2"
            className="font-display max-w-xl text-[clamp(2rem,4.5vw,4rem)] font-light leading-[1.02] tracking-[-0.04em]"
          />
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href={project.enquireUrl} variant="dark" size="lg">
              Enquire on WhatsApp
            </MagneticButton>
            <MagneticButton href={BRAND.phoneHref} variant="ghost" size="lg">
              Call {BRAND.phoneDisplay}
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Next Project Banner */}
      {nextProject && (
        <section className="mx-auto w-full max-w-[1440px] px-3 pb-4 sm:px-5 md:px-6">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group relative flex min-h-[380px] items-end overflow-hidden rounded-[26px] bg-[#141311] p-8 text-[#FBFAF7] sm:p-12 md:rounded-[32px]"
          >
            <ParallaxFrame
              drift={6}
              reveal="clip"
              className="!absolute inset-0 h-full w-full"
            >
              <div
                data-parallax-settle
                className="relative h-full w-full will-change-transform"
              >
                <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                  <Image
                    data-parallax-media
                    src={nextProject.image}
                    alt={nextProject.name}
                    fill
                    loading="eager"
                    sizes="(max-width: 1440px) 100vw, 1440px"
                    className="object-cover will-change-transform"
                    style={{ transform: "scale(1.12)" }}
                  />
                </div>
              </div>
            </ParallaxFrame>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/50 transition-colors duration-500 group-hover:bg-black/35"
            />
            <div className="relative z-10 flex w-full items-end justify-between gap-6">
              <div>
                <span className="font-mono-meta mb-2 block text-xs uppercase tracking-[0.18em] text-[#E5C69B]">
                  Next Project
                </span>
                <strong className="font-display block text-[clamp(2.4rem,6vw,5.4rem)] font-light leading-[0.95] tracking-[-0.045em]">
                  {nextProject.name}
                </strong>
                <span className="mt-2 block text-sm text-white/80">
                  {nextProject.location}
                </span>
              </div>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md transition-transform duration-500 group-hover:rotate-45 group-hover:bg-[#FBFAF7] group-hover:text-[#141311]">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </Link>
        </section>
      )}

      <Footer />
    </main>
  );
}
