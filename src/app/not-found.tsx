import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MagneticButton } from "@/components/MotionPrimitives";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#EFEAE2] text-[#141311]">
      <Navbar variant="sticky" />
      <section className="mx-auto flex min-h-[65vh] w-full max-w-[1440px] flex-col justify-center px-5 py-24 sm:px-8 lg:px-12">
        <p className="font-mono-meta mb-4 text-xs uppercase tracking-[0.18em] text-[#9E733B]">
          404 · Not Found
        </p>
        <h1 className="font-display max-w-2xl text-[clamp(2.4rem,5.5vw,4.8rem)] font-light leading-[0.98] tracking-[-0.04em]">
          This address isn’t on our map.
        </h1>
        <div className="mt-10">
          <MagneticButton to="/" variant="dark" size="lg">
            Back To Home
          </MagneticButton>
        </div>
      </section>
      <Footer />
    </main>
  );
}
