import type { Metadata } from "next";
import { Portfolio } from "../portfolio";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://erik-xinlei-huang.github.io/xinlei-huang-cfd";

export const metadata: Metadata = {
  title: { absolute: "黄新磊 — 计算流体力学 · Xinlei Huang" },
  description:
    "聚焦呼吸气流、颗粒输运、压力治疗与传热问题的计算流体力学研究。",
  alternates: {
    canonical: `${siteUrl}/zh/`,
    languages: {
      en: `${siteUrl}/en/`,
      "zh-CN": `${siteUrl}/zh/`,
    },
  },
};

export default function ChinesePortfolio() {
  return <Portfolio language="zh" />;
}
