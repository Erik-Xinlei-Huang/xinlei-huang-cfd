import type { Metadata } from "next";
import { Portfolio } from "../portfolio";

export const metadata: Metadata = {
  title: "Xinlei Huang — Computational Fluid Dynamics",
  description:
    "Computational fluid dynamics research spanning respiratory airflow, particle transport, therapeutic pressure, and heat transfer.",
  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      "zh-CN": "/zh",
    },
  },
};

export default function EnglishPortfolio() {
  return <Portfolio language="en" />;
}
