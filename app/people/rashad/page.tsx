import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const URL = "https://www.buildforpublic.com/people/rashad";

export const metadata: Metadata = {
  title: "Muhammad Fathy Rashad (Rashad) — Tech-for-Good Founder, AI Engineer & Speaker",
  description:
    "Muhammad Fathy Rashad, who goes by Rashad, is a tech-for-good founder, AI engineer and speaker. He started Build for Public to get open-source tech built for NGOs.",
  alternates: { canonical: URL },
  openGraph: {
    type: "profile",
    siteName: "Build for Public",
    title: "Muhammad Fathy Rashad (Rashad) — Tech-for-Good Founder, AI Engineer & Speaker",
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
  dateModified: "2026-12-20",
  datePublished: "2026-12-20",
  publisher: { "@id": "https://www.buildforpublic.com/#organization" },
  relatedLink: ["https://www.mfrashad.com/projects/buildforpublic", "https://www.mfrashad.com/projects"],
  mainEntity: {
    "@type": "Person",
    "@id": "https://www.mfrashad.com/#person",
    name: "Muhammad Fathy Rashad",
    alternateName: ["Rashad", "Fathy Rashad", "mfrashad"],
    url: "https://www.mfrashad.com",
    image: "https://www.buildforpublic.com/people/rashad.jpg",
    affiliation: { "@type": "Organization", "@id": "https://www.buildforpublic.com/#organization", name: "Build for Public" },
    jobTitle: "Founder, Build for Public · AI engineer · Speaker",
    knowsAbout: ["Artificial intelligence", "AI safety", "Startups", "Public speaking", "Open-source software", "Tech for good"],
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

function CaseStudyCard({ title, tagline, url, image }: { title: string; tagline: string; url: string; image: string }) {
  return (
    <a href={url} className="block rounded-2xl overflow-hidden border border-black/20 bg-white mb-8 hover:border-black transition-colors">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={title} width={1200} height={750} loading="lazy" className="w-full h-auto" />
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-black/50 mb-1">Case study</p>
        <p className="font-semibold text-black leading-snug mb-1">{title}</p>
        <p className="text-sm text-black/60 leading-relaxed mb-2">{tagline}</p>
        <p className="text-sm font-medium text-black">Read the case study on mfrashad.com →</p>
      </div>
    </a>
  );
}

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
            Founder, Build for Public · AI engineer · Speaker
          </p>
          <p className="text-xs text-black/40 -mt-6 mb-8">
            Profile published by Build for Public · Updated December 2026
          </p>
          <p className="text-base text-black/70 leading-relaxed mb-8">
            <a href="https://www.mfrashad.com" className={linkCls}>
              Muhammad Fathy Rashad
            </a>
            , who goes by Rashad, is a tech-for-good founder, AI engineer and speaker. He
            started <a href="/" className={linkCls}>Build for Public</a> to get more
            open-source tech built for NGOs and the public good. He is also a startup
            founder: co-founder &amp; CTO of Cleve (
            <a href="https://cleve.ai" className={linkCls}>cleve.ai</a>), a VC-backed
            startup that raised US$110K and is used by over 40,000 people. He published <a href="https://doi.org/10.1115/DETC2021-68103" className={linkCls}>AI
            research with MIT on CreativeGAN</a> at 19, has spoken at 30+ events on AI and
            technology, judges hackathons, and makes AI safety advocacy content that has reached 10M+ views and 40K+
            followers (as of December 2026) across TikTok, Instagram, LinkedIn and X.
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
          <p className="text-base text-black/70 leading-relaxed mt-6 mb-3">Read more about how Build for Public was built in this case study.</p>
          <CaseStudyCard title={"Building a volunteer team that ships free websites for NGOs"} tagline={"A digital-volunteering movement where builders make free, open-source websites for NGOs in a day, then hand them over so the staff can keep them running with AI."} url={"https://www.mfrashad.com/projects/buildforpublic"} image={"https://www.mfrashad.com/case-studies/buildforpublic/thumb.webp"} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
