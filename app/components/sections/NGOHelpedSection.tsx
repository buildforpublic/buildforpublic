"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import NGOHelpedList, { countryFlags } from "@/app/components/sections/NGOHelpedList";

export default function NGOHelpedSection() {
  const ngos = useQuery(api.ngoHelped.list);

  if (!ngos || ngos.length === 0) return null;

  return (
    <div className="mt-16">
      <h2 className="heading-section mb-2">NGOs we&apos;ve helped ship.</h2>
      <p className="text-sm font-semibold mb-8" style={{ fontFamily: "var(--font-sans)" }}>
        {countryFlags(ngos)} — building for good across Southeast Asia.
      </p>
      <NGOHelpedList ngos={ngos} />
    </div>
  );
}
