"use client";

import React, { useState } from "react";
import { PropertyHighlightGroup } from "@/data/propangel";

export function ConnectivityAccordion({
  groups,
}: {
  groups: PropertyHighlightGroup[];
}) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="border-t border-[#141311]/15">
      {groups.map((grp, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={grp.title}
            className={`pa-accordion-item border-b border-[#141311]/15 ${
              isOpen ? "is-open" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="font-display flex w-full items-center justify-between py-6 text-left text-xl tracking-[-0.025em] text-[#141311] sm:text-2xl"
            >
              <span>{grp.title}</span>
              <span
                aria-hidden="true"
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#141311]/20"
              >
                <span className="h-[1.5px] w-3 bg-[#141311]" />
                <span
                  className={`absolute h-3 w-[1.5px] bg-[#141311] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
                    isOpen ? "scale-y-0" : "scale-y-100"
                  }`}
                />
              </span>
            </button>
            <div className="pa-accordion-body">
              <div className="overflow-hidden">
                <ul className="flex flex-wrap gap-2 pb-6">
                  {grp.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#141311]/15 bg-[#FBFAF7] px-3.5 py-1.5 text-xs font-medium text-[#2B2926]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
