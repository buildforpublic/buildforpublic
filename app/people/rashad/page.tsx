import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const URL = "https://www.buildforpublic.com/people/rashad";

export const metadata: Metadata = {
  title: "Muhammad Fathy Rashad (Rashad) | Build for Public",
  description:
    "Muhammad Fathy Rashad (Rashad) is an AI engineer and the co-founder & CTO of Cleve. He founded Build for Public, a community of volunteer builders who ship open-source tools with NGOs.",
  alternates: { canonical: URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: URL,
  mainEntity: {
    "@type": "Person",
    "@id": "https://www.mfrashad.com/#person",
    name: "Muhammad Fathy Rashad",
    alternateName: ["Rashad", "Fathy Rashad", "mfrashad"],
    url: "https://www.mfrashad.com",
    image: "https://www.mfrashad.com/opengraph.png",
    jobTitle: "AI Engineer, Co-founder & CTO at Cleve",
    worksFor: { "@type": "Organization", name: "Cleve", url: "https://cleve.ai" },
    sameAs: [
      "https://www.mfrashad.com",
      "https://linkedin.com/in/mfathyrashad",
      "https://github.com/mfrashad",
      "https://instagram.com/rashadventure",
      "https://tiktok.com/@rashadventure",
      "https://x.com/rashadventure",
      "https://scholar.google.com/citations?user=XW8ymIgAAAAJ",
    ],
  },
};

const linkCls = "underline underline-offset-2 hover:text-black";

export default function RashadProfilePage() {
  return (
    <main>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="heading-display text-4xl sm:text-5xl text-black mb-3">
            Muhammad Fathy Rashad
          </h1>
          <p className="text-sm text-black/50 mb-8">
            Rashad · AI engineer · Co-founder &amp; CTO at Cleve
          </p>
          <p className="text-base text-black/70 leading-relaxed mb-6">
            Rashad founded Build for Public, a community of volunteer builders who
            ship open-source tools with NGOs and community organisations.
          </p>
          <p className="text-base text-black/70 leading-relaxed mb-8">
            <a href="https://www.mfrashad.com" className={linkCls}>
              Muhammad Fathy Rashad
            </a>
            , who goes by Rashad, is an AI engineer and the co-founder &amp; CTO of
            Cleve (cleve.ai), used by over 40,000 people. He published research with
            MIT on CreativeGAN at 19, has given 30+ talks on AI and technology, judges
            hackathons, and shares his work with 40K+ followers across TikTok,
            Instagram, LinkedIn and X. He founded Build for Public (buildforpublic.com),
            a volunteer community that builds open-source tech for NGOs and the public
            good.
          </p>
          <ul className="text-base text-black/70 leading-relaxed space-y-2">
            <li>
              Website:{" "}
              <a href="https://www.mfrashad.com" className={linkCls}>
                mfrashad.com
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/mfathyrashad" className={linkCls}>LinkedIn</a>
              {" · "}
              <a href="https://github.com/mfrashad" className={linkCls}>GitHub</a>
              {" · "}
              <a href="https://instagram.com/rashadventure" className={linkCls}>Instagram</a>
            </li>
          </ul>
        </div>
      </section>
      <Footer />
    </main>
  );
}
