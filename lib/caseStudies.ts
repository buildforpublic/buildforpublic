// Case studies for projects we've shipped, written up on the founder's site.
// Keyed by the NGO / project name as it appears in Convex (ngoHelped.name)
// or in the static PROJECTS list. We link out rather than copy the write-ups,
// so each case study lives at one URL.
const BASE = "https://www.mfrashad.com/projects";

export const CASE_STUDIES: Record<string, string> = {
  "VOICE English Initiative": `${BASE}/voicenglish`,
  "Pocket of Pink": `${BASE}/pocketofpink`,
  "ISTAID Center": `${BASE}/istaid`,
  "Jom Jelas": `${BASE}/jomjelas`,
  HumAIne: `${BASE}/humaine`,
  TitikLab: `${BASE}/titiklab`,
  MYResearchGuide: `${BASE}/myresearchguide`,
  OpenNGO: `${BASE}/openngo`,
  Bookshelf: `${BASE}/bookshelf`,
  "Uncover the Offer": `${BASE}/uncover-the-offer`,
};

export function caseStudyFor(name: string): string | undefined {
  return CASE_STUDIES[name];
}
