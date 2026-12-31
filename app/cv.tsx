"use client";

import { education, profileLinks, publications } from "./publications";
import { articleUrl, references } from "./references";
import styles from "./cv.module.css";

const copy = {
  en: {
    label: "Curriculum vitae",
    name: "Xinlei Huang",
    otherName: "黄新磊",
    back: "Homepage",
    print: "Print / save PDF",
    field: "Mechanical Engineering, University of Technology Sydney",
    focus: "I use CT-based airway models to study the transport of inhaled particles, heat exchange during breathing and the forces that respiratory therapies exert on airway walls.",
    education: "Education",
    works: "Publications and preprints",
    recognition: "Wiley Top Viewed Article 2025",
  },
  zh: {
    label: "学术简历",
    name: "黄新磊",
    otherName: "Xinlei Huang",
    back: "个人主页",
    print: "打印或另存为 PDF",
    field: "悉尼科技大学，机械工程",
    focus: "我利用 CT 影像重建人体气道，研究吸入颗粒的输运与沉积、呼吸过程中的热交换，以及呼吸治疗中气道壁的受力。",
    education: "教育背景",
    works: "论文、著作与预印本",
    recognition: "Wiley 2025 年度高浏览量论文",
  },
};

export function AcademicCV({ language }: { language: "zh" | "en" }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const zh = language === "zh";
  const t = copy[language];
  return (
    <main className={styles.cv} lang={zh ? "zh-CN" : "en"}>
      <nav aria-label={t.label}>
        <a href={`${base}/${language}/`}>← {t.back}</a>
        <a href={`${base}/${zh ? "en" : "zh"}/cv/`} lang={zh ? "en" : "zh-CN"}>
          {zh ? "English" : "中文版"}
        </a>
        <button type="button" onClick={() => window.print()}>{t.print}</button>
      </nav>
      <header>
        <p className={styles.label}>{t.label}</p>
        <h1>{t.name} <span lang={zh ? "en" : "zh-CN"}>{t.otherName}</span></h1>
        <p>{t.field}</p>
        <address>
          <a href="mailto:xinlei.huang@uts.edu.au">xinlei.huang@uts.edu.au</a>
          <a href={profileLinks.orcid}>ORCID 0000-0002-4761-7652</a>
          <a href={profileLinks.scholar}>Google Scholar</a>
        </address>
        <p className={styles.focus}>{t.focus}</p>
      </header>
      <section>
        <h2>{t.education}</h2>
        <ul>
          {education[language].map(({ date, degree, school }) => (
            <li key={date}>
              <span className={styles.date}>{date}</span>
              <div><strong>{degree}</strong><br />{school}</div>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{t.works}</h2>
        <ol>
          {publications.map(({ id, title, link, venue, year }) => {
            const { authors, doi, pdf } = references[id] ?? {};
            const href = doi ? `https://doi.org/${doi}` : pdf ?? link;
            return (
              <li key={id}>
                <span className={styles.date}>{year}</span>
                <div>
                  <a className={styles.title} href={articleUrl(id) ?? link}>{title[language]}</a>
                  {zh && <div lang="en">{title.en}</div>}
                  {authors && (
                    <p lang="en">
                      {authors.split(/(Xinlei Huang)/).map((part, index) =>
                        part === "Xinlei Huang" ? <strong key={index}>{part}</strong> : part
                      )}
                    </p>
                  )}
                  <cite lang="en">{venue}</cite>{" "}
                  {(doi || pdf) && (
                    <a href={href} className={styles.doi}>{doi ? `doi:${doi}` : "PDF"}</a>
                  )}
                  {id === "Tyk-4Ss8FVUC" && <strong className={styles.award}>{t.recognition}</strong>}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
