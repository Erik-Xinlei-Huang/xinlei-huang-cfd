import type { Metadata } from "next";
import { Portfolio } from "../portfolio";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://erik-xinlei-huang.github.io/xinlei-huang-cfd";

export const metadata: Metadata = {
  title: { absolute: "Xinlei Huang — Computational Fluid Dynamics" },
  description:
    "Computational fluid dynamics research spanning respiratory airflow, particle transport, therapeutic pressure, and heat transfer.",
  alternates: {
    canonical: `${siteUrl}/en/`,
    languages: {
      en: `${siteUrl}/en/`,
      "zh-CN": `${siteUrl}/zh/`,
    },
  },
};

export default function EnglishPortfolio() {
  return <Portfolio language="en" />;
}
