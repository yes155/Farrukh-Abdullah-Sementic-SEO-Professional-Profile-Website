import type { Metadata } from "next";
import { getInsightsArticles } from "@/sanity/posts";
import HomePageClient from "./HomePageClient";

const pageTitle = "Semantic SEO & GEO Consultant | Farrukh Abdullah";
const pageDescription =
  "Farrukh Abdullah is a Semantic SEO and GEO consultant helping businesses improve content structure, local discovery, and AI-search visibility through practical implementation and measurement.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default async function Page() {
  const articles = (await getInsightsArticles()).filter(a => !a.noIndex).slice(0, 8);
  return <HomePageClient articles={articles} />;
}
