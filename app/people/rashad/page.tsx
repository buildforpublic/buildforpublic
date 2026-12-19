import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const URL = "https://www.buildforpublic.com/people/rashad";

export const metadata: Metadata = {
  title: "Muhammad Fathy Rashad (Rashad)",
  description:
    "Muhammad Fathy Rashad (Rashad) is an AI engineer and the co-founder & CTO of Cleve, a venture-backed startup used by over 40,000 people. He founded Build for Public, a community of volunteer builders who ship open-source tools with NGOs.",
  alternates: { canonical: URL },
  openGraph: {
    type: "profile",
    siteName: "Build for Public",
    title: "Muhammad Fathy Rashad (Rashad) — Build for Public",
    description:
      "Muhammad Fathy Rashad (Rashad) is an AI engineer, co-founder & CTO of Cleve, and founder of Build for Public.",
    url: URL,
    images: [{ url: "https://www.buildforpublic.com/people/rashad.jpg" }],
  },
  twitter: { card: "summary", site: "@build4public", images: ["https://www.buildforpublic.com/people/rashad.jpg"] },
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
    image: "https://www.buildforpublic.com/people/rashad.jpg",
    affiliation: { "@type": "Organization", "@id": "https://www.buildforpublic.com/#organization", name: "Build for Public" },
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/people/rashad.jpg"
            alt="Muhammad Fathy Rashad"
            width={96}
            height={96}
            className="w-24 h-24 rounded-full object-cover border-2 border-black mb-6"
          />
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
            , who goes by Rashad, started <a href="/" className={linkCls}>Build for Public</a> to
            get more open-source tech built for NGOs and the public good. He is an AI
            engineer and the co-founder &amp; CTO of Cleve (
            <a href="https://cleve.ai" className={linkCls}>cleve.ai</a>), a venture-backed
            startup that raised US$110K and is used by over 40,000 people. He published
            research with MIT on CreativeGAN at 19, has given 30+ talks on AI and
            technology, and judges hackathons. He also makes advocacy content on AI safety
            for 40K+ followers across TikTok, Instagram, LinkedIn and X.
          </p>
          <div className="flex items-center gap-3 mb-8 text-sm text-black/60">
            <span>Founder of</span>
            <a href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/people/buildforpublic-logo.png" alt="Build for Public" className="h-7 w-auto" />
            </a>
          </div>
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
