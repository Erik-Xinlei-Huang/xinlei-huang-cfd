import type { Metadata } from "next";
import { Portfolio } from "../portfolio";

export const metadata: Metadata = {
  title: "Xinlei Huang — 计算流体力学",
  description:
    "聚焦呼吸气流、颗粒输运、压力治疗与传热问题的计算流体力学研究。",
  alternates: {
    canonical: "/zh",
    languages: {
      en: "/en",
      "zh-CN": "/zh",
    },
  },
};

export default function ChinesePortfolio() {
  return <Portfolio language="zh" />;
}
