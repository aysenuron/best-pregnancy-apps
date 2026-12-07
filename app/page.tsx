import type { Metadata } from "next";
import { EditorialLanding } from "./components/EditorialLanding";
import { LandingDownloadAnalytics } from "./components/LandingDownloadAnalytics";
import { LandingStructuredData } from "./components/LandingStructuredData";
import { SITE_AUTHOR_URL } from "./lib/site-author";

export const metadata: Metadata = {
  title: "Best Pregnancy Tracker Apps 2026 - Expert Comparison",
  description:
    "Compare the top 6 pregnancy tracking apps. Independent evaluation based on features, privacy, accuracy, and user experience.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Best Pregnancy Tracker Apps 2026",
    description: "Expert comparison of top pregnancy apps",
    type: "article",
    url: "/",
    publishedTime: "2026-01-05",
    authors: [SITE_AUTHOR_URL],
  },
};

export default function Home() {
  return (
    <>
      <LandingStructuredData />
      <EditorialLanding />
      <LandingDownloadAnalytics />
    </>
  );
}
