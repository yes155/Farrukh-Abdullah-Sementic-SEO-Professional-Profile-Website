import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

const pageTitle = "Farrukh Abdullah | Semantic SEO & GEO Consultant";
const pageDescription =
  "Meet Farrukh Abdullah, a Faisalabad-based Semantic SEO and GEO consultant. Explore his professional background, training, research, published writing, and public project work.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function Page() {
  return <AboutPageClient />;
}
