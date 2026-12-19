import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/join",
  "Join the community",
  "Sign up to attend Build for Public events, contribute to open-source projects, and appear in the member directory.",
);

export default function JoinLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
