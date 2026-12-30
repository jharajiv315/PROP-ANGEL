"use client";

import React from "react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#EFEAE2] px-6 text-center text-[#141311]">
      <p className="font-display text-sm uppercase tracking-[0.2em] text-[#9E733B]">
        PropAngel
      </p>
      <h1 className="font-display mt-4 text-4xl font-normal sm:text-5xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#5C574F]">
        The page hit a loading issue. Please try again — our projects are
        still here.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[#141311] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#9E733B]"
        >
          Try again
        </button>
        <a
          href="/projects"
          className="rounded-full border border-[#141311]/30 px-6 py-3 text-sm font-medium transition hover:border-[#9E733B] hover:text-[#9E733B]"
        >
          View projects
        </a>
      </div>
    </main>
  );
}
