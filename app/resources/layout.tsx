import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/resources",
  "Resources",
  "Technologies, collectives, programmes and initiatives working on the public interest, collected by Build for Public.",
);

export default function ResourcesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
