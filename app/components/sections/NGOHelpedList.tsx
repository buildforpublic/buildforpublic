import type { Doc } from "@/convex/_generated/dataModel";
import NGOCard from "@/app/components/ui/NGOCard";
import { caseStudyFor } from "@/lib/caseStudies";

type NGO = Doc<"ngoHelped">;

// Shared by the server-rendered homepage section and the client-side
// NGOHelpedSection used on the /aiforgood pages.
export default function NGOHelpedList({ ngos }: { ngos: NGO[] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-8">
      {ngos.map((n) => {
        const caseStudy = caseStudyFor(n.name);
        // Some rows already point their secondary link at the case study;
        // don't show the same link twice.
        const codeLink =
          n.codeLink && n.codeLink !== caseStudy
            ? { label: n.codeLabel ?? "Code", href: n.codeLink }
            : null;
        return (
          <NGOCard
            key={n._id}
            name={n.name}
            country={n.country}
            flag={n.flag}
            cause={n.cause}
            tagline={n.tagline}
            description={n.description}
            helpedWith={n.helpedWith}
            whoFor={n.whoFor}
            primaryLink={{ label: "Visit", href: n.website }}
            codeLink={codeLink}
            caseStudyHref={caseStudy}
            accentBg={n.accentBg}
            image={n.image}
          />
        );
      })}
    </div>
  );
}

export function countryFlags(ngos: NGO[]): string {
  // One badge per country, even when several NGOs share it.
  return Array.from(
    new Map(ngos.map((n) => [n.country, `${n.flag} ${n.country}`])).values(),
  ).join(" · ");
}
