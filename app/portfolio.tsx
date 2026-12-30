"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { education, profileLinks, publications, type Language, type PublicationCategory } from "./publications";
import { references } from "./references";
import { breath, methods, studies, thumbnails, type Study } from "./research";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const figureUrl = (file: string) => `${base}/figures/${file}.webp`;
const topics = ["all", "particles", "therapy", "thermal", "methods"] as const;
const mail = "xinlei.huang@uts.edu.au";

function articleUrl(id: string) {
  const { doi, pdf } = references[id];
  return doi ? `https://doi.org/${doi}` : pdf;
}

function Arrow() {
  return <span className="out" aria-hidden="true">↗</span>;
}

function Enlarge() {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" />
  </svg>;
}

type OpenFigure = (study: Study, index?: number) => void;
type FigureProps = { language: Language; openFigure: OpenFigure };

// These are the five sampled instants in the CHFO manuscript (Fig. 3a).
// The viewBox selects one panel of the original plate, with no interpolation.
const instants = ["0.5", "1.0", "1.5", "2.0", "3.5"];
const panels = [62, 428, 795, 1162, 1529];
function BreathFigure({language, openFigure}: FigureProps) {
  const zh = language === "zh";
  const [frame, setFrame] = useState(1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setFrame(i => (i + 1) % instants.length), 1100);
    return () => window.clearInterval(timer);
  }, [playing]);

  return <figure className="breath">
    <button type="button" className="airway" onClick={() => { setPlaying(false); openFigure(breath); }}
      aria-label={zh ? "放大气流图，查看流速色标" : "Enlarge airflow figure and velocity scale"}>
      <svg viewBox="0 0 364 875" role="img" aria-label={breath.plates[0].description[language]}>
        <clipPath id="snapshot"><rect width="364" height="875" /></clipPath>
        <image clipPath="url(#snapshot)" x={-panels[frame]} y="-88" href={figureUrl("flow")} width="2500" height="967" />
      </svg>
      <span className="jet">{zh ? "声门射流" : "Laryngeal jet"}</span>
      <span className="expand"><Enlarge /></span>
    </button>
    <figcaption>
      <span>{breath.title[language]}</span>
      <span className="instant">{instants[frame]} s</span>
    </figcaption>
    <div className="timeline" role="group" aria-label={zh ? "呼吸时刻" : "Time during breath"}>
      <button className="play" type="button" onClick={() => setPlaying(!playing)}
        aria-label={playing ? (zh ? "暂停" : "Pause") : (zh ? "播放气流快照" : "Play airflow snapshots")}>
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 12 12" fill="currentColor">
          <path d={playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1l9 5-9 5z"} />
        </svg>
      </button>
      {instants.map((instant, i) =>
        <button key={instant} type="button" aria-pressed={i === frame} onClick={() => { setPlaying(false); setFrame(i); }}>
          {instant}<span className="sr-only"> {zh ? "秒" : "seconds"}</span>
        </button>
      )}
    </div>
  </figure>;
}

function StudyFigure({study, language, openFigure}: FigureProps & {study: Study}) {
  const [index, setIndex] = useState(0);
  const zh = language === "zh";
  const plate = study.plates[index];
  return <article className="study" id={`study-${study.id}`}>
    <button className="study-image" type="button" onClick={() => openFigure(study, index)}
      aria-label={(zh ? "放大图表：" : "Enlarge figure: ") + study.title[language]}>
      <Image src={figureUrl(plate.image)} fill alt={plate.description[language]} />
      {plate.scale && <Image src={figureUrl(plate.scale)} alt={zh ? "温度色标，开尔文" : "Temperature scale in kelvin"} className="scale" width={598} height={118} />}
      <span className="expand"><Enlarge /></span>
    </button>
    <div className="study-actions">
      {study.plates.length > 1 ?
        study.plates.map((p,i) => <button key={p.image} aria-pressed={index===i} onClick={() => setIndex(i)}>{p.label[language]}</button>) :
        <span>{zh ? "吸气与呼气 · 色标范围不同" : "Inhale / exhale · separate scales"}</span>}
    </div>
    <h3>{study.title[language]}</h3>
    <p>{study.result[language]}</p>
    <a className="source" href={articleUrl(study.id)} target="_blank" rel="noreferrer">
      {publications.find(pub => pub.id === study.id)?.venue.split(" · ")[0]} <Arrow />
    </a>
  </article>;
}

function FigureViewer({study, initial, language, close}: {
  study: Study; initial: number; language: Language; close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(initial);
  const zh = language === "zh";
  const plate = study.plates[index];
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return <dialog className="viewer" ref={dialog} aria-labelledby="figure-title"
    onCancel={close} onClick={e => {if (e.target === e.currentTarget) close();}}>
    <div>
      <header>
        <h2 id="figure-title">{study.title[language]}</h2>
        <button type="button" className="close" onClick={close} aria-label={zh ? "关闭" : "Close"}>×</button>
      </header>
      <figure>
        <div className="full-plate">
          <Image fill src={figureUrl(plate.image)} alt={plate.description[language]} loading="eager" />
        </div>
        {plate.scale && <Image className="viewer-scale" alt="298.15–310.15 K" width={598} height={118} src={figureUrl(plate.scale)} />}
        <figcaption aria-live="polite">{plate.description[language]} {study === breath && study.result[language]}</figcaption>
      </figure>
      <footer>
        {study.plates.length>1 && study.plates.map((p,i) => <button key={p.image} aria-pressed={index===i} onClick={() => setIndex(i)}>{p.label[language]}</button>)}
        <a href={figureUrl(plate.image)} target="_blank" rel="noreferrer">{zh ? "原图" : "Full size"} <Arrow /></a>
        <a href={articleUrl(study.id)} target="_blank" rel="noreferrer">{zh ? "查看论文" : "Read paper"} <Arrow /></a>
      </footer>
    </div>
  </dialog>;
}

function PublicationList({language, category, filter}: {
  language: Language; category: PublicationCategory; filter: (topic: PublicationCategory) => void;
}) {
  const zh = language === "zh";
  const names = zh ? ["全部","颗粒输运","呼吸治疗","传热","计算方法"] : ["All","Particles","Therapy","Thermal","Methods"];
  const works = (topic: PublicationCategory) => publications.filter(pub => topic === "all" || pub.category === topic);
  const metrics = [
    [publications.length, zh ? "项收录成果" : "listed works"],
    [5, zh ? "SCI Q1 期刊" : "SCI Q1 journals"],
    [3, zh ? "中科院一区TOP" : "CAS Q1 Top journals"],
    [201, zh ? "Google Scholar 引用（2026 年 8 月）" : "Scholar citations (Aug 2026)"],
  ];
  return <section className="papers" id="publications">
    <div className="section-title">
      <h2>{zh ? "论文成果" : "Publications"}</h2>
      <a href={profileLinks.scholar} target="_blank" rel="noreferrer">Google Scholar <Arrow /></a>
    </div>
    <ul className="stats">{metrics.map(([value,label]) => <li key={label}><b>{value}</b> {label}</li>)}</ul>
    <div role="group" className="filters" aria-label={zh ? "筛选论文" : "Publication filters"}>
      {topics.map((topic, i) => <button type="button" key={topic} aria-pressed={category===topic} onClick={() => filter(topic)}>
        {names[i]} <span>{works(topic).length}</span>
      </button>)}
    </div>
    <div className="publication-list" aria-live="polite">
      {works(category).map(({id, title, year, venue, link}) => {
        const {authors, doi, pdf} = references[id];
        const [before, after] = authors.split("Xinlei Huang");
        const award = id === "Tyk-4Ss8FVUC";
        return <article className="publication-row" key={id} id={award ? "recognition" : `paper-${id}`}>
          <div className="year">{year}</div>
          <div className="citation">
            {award && <strong className="recognition">{zh ? "Wiley 2025 年度高浏览量论文" : "Wiley Top Viewed Article 2025"}</strong>}
            <h3><a href={articleUrl(id) ?? link} target="_blank" rel="noreferrer">{title[language]}</a></h3>
            {zh && <p lang="en" className="original">{title.en}</p>}
            <p lang="en">{before}<strong>Xinlei Huang</strong>{after}</p>
            <div className="resources">
              <cite lang="en">{venue}</cite>
              {doi && <a href={articleUrl(id)} target="_blank" rel="noreferrer">DOI <Arrow /></a>}
              {pdf && <a href={pdf} target="_blank" rel="noreferrer">PDF <Arrow /></a>}
              <a href={link} target="_blank" rel="noreferrer">Scholar <Arrow /></a>
            </div>
          </div>
          {thumbnails[id] && <a className="thumbnail" href={figureUrl(thumbnails[id])} target="_blank" rel="noreferrer" aria-label={(zh ? "查看图表：" : "View figure: ") + title[language]}>
            <Image src={figureUrl(thumbnails[id])} fill alt="" />
          </a>}
        </article>;
      })}
    </div>
  </section>;
}

export function Portfolio({language}: {language: Language}) {
  const zh = language === "zh";
  const cv = `${base}/${language}/cv/`;
  const [category, setCategory] = useState<PublicationCategory>("all");
  const [viewer, setViewer] = useState<{study: Study; initial: number} | null>(null);
  const openFigure: OpenFigure = (study, initial = 0) => setViewer({study, initial});
  const languageLink = useRef<HTMLAnchorElement>(null);
  const alternate = `${base}/${zh ? "en" : "zh"}/`;
  const [name, otherName] = zh ? ["黄新磊", "Xinlei Huang"] : ["Xinlei Huang", "黄新磊"];

  function filter(topic: PublicationCategory) {
    setCategory(topic);
    const url = new URL(window.location.href);
    if (topic === "all") url.searchParams.delete("topic");
    else url.searchParams.set("topic", topic);
    url.hash = "publications";
    window.history.replaceState(window.history.state, "", url);
  }

  useEffect(() => {
    document.documentElement.lang = zh ? "zh-CN" : "en";
    function readTopic() {
      const topic = new URLSearchParams(window.location.search).get("topic");
      setCategory(topics.find(t => t === topic) ?? "all");
    }
    readTopic();
    window.addEventListener("popstate", readTopic);
    return () => window.removeEventListener("popstate", readTopic);
  }, [zh]);

  // Retain the nearest study or paper across languages, even after manual scrolling.
  useEffect(() => {
    const nodes = document.querySelectorAll("section[id], .publication-row, #contact");
    const query = category === "all" ? "" : "?topic=" + category;
    const update = () => {
      if (!languageLink.current) return;
      let anchor = "";
      for (const item of nodes) {
        const threshold = item.id === "publications" ? window.innerHeight * 0.55 : 110;
        if (item.getBoundingClientRect().top > threshold) break;
        anchor = item.id === "profile" ? "" : "#" + item.id;
      }
      languageLink.current.href = alternate + query + anchor;
    };
    update();
    window.addEventListener("scroll", update, {passive: true});
    return () => window.removeEventListener("scroll", update);
  }, [alternate, category]);

  return <div className="portfolio" id="top" lang={zh ? "zh-CN" : "en"}>
    <a className="skip" href="#profile">{zh ? "跳至正文" : "Skip to content"}</a>
    <header className="masthead">
      <div className="wrap">
        <a href="#top" className="brand" aria-label={name}>
          <span className="monogram" aria-hidden="true">X<span>H</span></span>
          <span className="brand-name">{name}</span>
        </a>
        <nav aria-label={zh ? "主导航" : "Main navigation"}>
          <a href="#research">{zh ? "代表研究" : "Research"}</a>
          <a href="#publications">{zh ? "论文成果" : "Publications"}</a>
          <a className="wide-link" href="#approach">{zh ? "研究方法" : "Methods"}</a>
          <a href={cv}>{zh ? "简历" : "CV"}</a>
        </nav>
        <a ref={languageLink} className="language" lang={zh ? "en" : "zh-CN"} href={alternate}>
          {zh ? "English" : "中文版"}
        </a>
      </div>
    </header>

    <main className="wrap">
      <section id="profile" className="profile">
        <div className="identity">
          <Image className="portrait" src={`${base}/xinlei-huang-portrait.jpg`} width={1332} height={1391} alt={name} priority />
          <div className="bio">
            <h1>{name} <span lang={zh ? "en" : "zh-CN"}>{otherName}</span></h1>
            <p className="role">{zh ? "机械工程博士研究生，悉尼科技大学" : "PhD Candidate in Mechanical Engineering"}</p>
            <p className="affiliation">{zh ? "澳大利亚，悉尼" : "University of Technology Sydney, Australia"}</p>
          </div>
          <p className="intro">{zh ?
            <>我用 CT 影像重建人体气道，通过计算流体力学研究吸入的<a href="#research">颗粒在哪里沉积</a>、空气如何在呼吸道内升温，以及呼吸治疗如何改变气道壁的受力。</> :
            <>I build models of human airways from CT scans. I use computational fluid dynamics to study <a href="#research">where inhaled particles land</a>, how the nose warms incoming air and how breathing therapies change the forces on airway walls.</>}
          </p>
          <div className="contacts">
            <a href={`mailto:${mail}`}>{zh ? "邮件联系" : "Email"} <Arrow /></a>
            <a href={profileLinks.scholar} target="_blank" rel="noreferrer">Google Scholar <Arrow /></a>
            <a href={profileLinks.orcid} target="_blank" rel="noreferrer">ORCID <Arrow /></a>
            <a className="cv-link" href={cv}>{zh ? "学术简历" : "View CV"} <Arrow /></a>
          </div>
          <div className="education">
            <h2>{zh ? "教育背景" : "Education"}</h2>
            {education[language].map(({degree, school, date}) =>
              <div className="degree" key={degree}>
                <span className="date">{date.replace(" — ", "–")}</span>
                <div><strong>{degree}</strong><p>{school}</p></div>
              </div>
            )}
          </div>
        </div>
        <BreathFigure language={language} openFigure={openFigure} />
      </section>

      <section id="research">
        <div className="section-title">
          <h2>{zh ? "代表性研究" : "Selected research"}</h2>
          <a href="#publications">{zh ? "全部论文" : "All publications"} ↓</a>
        </div>
        <div className="studies">
          {studies.map(study => <StudyFigure key={study.id} {...{study, language, openFigure}} />)}
        </div>
      </section>

      <PublicationList {...{language, category, filter}} />

      <section id="approach">
        <div className="section-title">
          <h2>{zh ? "计算方法" : "Computational methods"}</h2>
          <a href={articleUrl(methods.id)} target="_blank" rel="noreferrer">{zh ? "查看论文" : "Read paper"} <Arrow /></a>
        </div>
        <p>{methods.result[language]}</p>
        <div className="steps">
          {methods.plates.map((plate, i) =>
            <figure key={plate.image}>
              <button type="button" onClick={() => openFigure(methods, i)} aria-label={plate.label[language]}>
                <Image fill src={figureUrl(plate.image)} alt={plate.description[language]} />
                <span className="expand"><Enlarge /></span>
              </button>
              <figcaption><h3>{plate.label[language]}</h3>{plate.description[language]}</figcaption>
            </figure>
          )}
        </div>
      </section>
    </main>

    <footer className="wrap contact" id="contact">
      <h2>{zh ? "联系我" : "Contact"}</h2>
      <a href={`mailto:${mail}`}>{mail}</a>
      <a href={profileLinks.linkedin}>LinkedIn <Arrow /></a>
      <a href="#top">{zh ? "返回顶部" : "Back to top"} ↑</a>
    </footer>
    {viewer && <FigureViewer {...viewer} language={language} close={() => setViewer(null)} />}
  </div>;
}
