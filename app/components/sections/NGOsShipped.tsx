import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import NGOHelpedList, { countryFlags } from "@/app/components/sections/NGOHelpedList";

// Homepage section, straight under the hero. Rendered on the server so the
// NGO names and links are in the HTML search engines and AI crawlers read.
export default async function NGOsShipped() {
  let ngos: Awaited<ReturnType<typeof fetchQuery<typeof api.ngoHelped.list>>> = [];
  try {
    ngos = await fetchQuery(api.ngoHelped.list);
  } catch (err) {
    console.error("NGOsShipped: failed to load ngoHelped", err);
  }
  if (ngos.length === 0) return null;

  return (
    <section
      className="band band-yellow section-padding px-6"
      id="ngos"
      aria-labelledby="ngos-heading"
    >
      <div className="max-w-5xl mx-auto">
        <p className="eyebrow mb-4">{ngos.length} NGOs and counting</p>
        <h2 id="ngos-heading" className="heading-section mb-2">
          NGOs we&apos;ve helped ship.
        </h2>
        <p className="text-sm font-semibold mb-8" style={{ fontFamily: "var(--font-sans)" }}>
          {countryFlags(ngos)} — building for good across Southeast Asia.
        </p>
        <NGOHelpedList ngos={ngos} />
      </div>
    </section>
  );
}
