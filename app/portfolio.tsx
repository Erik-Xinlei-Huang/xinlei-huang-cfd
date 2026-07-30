"use client";

import { useEffect, useRef, useState } from "react";

type Language = "en" | "zh";
type PublicationCategory = "all" | "particles" | "therapy" | "thermal" | "methods";

type Publication = {
  year: string;
  title: { en: string; zh: string };
  venue: string;
  category: Exclude<PublicationCategory, "all">;
  link: string;
};

const profileLinks = {
  scholar:
    "https://scholar.google.com/citations?hl=en&user=wyCcieMAAAAJ&inst=8615794581978883182",
  orcid: "https://orcid.org/0000-0002-4761-7652",
  linkedin: "https://au.linkedin.com/in/huang-xinlei",
};

const publications: Publication[] = [
  {
    year: "2026",
    title: {
      en: "Modeling and Simulation of Conducting Airways During Continuous High-Frequency Oscillation Therapy",
      zh: "连续高频振荡治疗下传导气道的建模与模拟",
    },
    venue: "Respiratory Physiology & Neurobiology · 104570",
    category: "therapy",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:roLk4NBRz8UC",
  },
  {
    year: "2026",
    title: {
      en: "Large Eddy Simulation-Based Modeling of Sub-Zero Cold-Air Inhalation",
      zh: "零下冷空气吸入的大涡模拟建模",
    },
    venue: "Mathematics · 14(11), 1835",
    category: "thermal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:UebtZRa9Y70C",
  },
  {
    year: "2026",
    title: {
      en: "Transport and Deposition of Pharmaceutical Aerosols in a Helium–Oxygen Mixture in a CT-Based Nose-to-Lung Respiratory Tract",
      zh: "CT 重建鼻腔至肺部气道中氦氧混合气携带药物气溶胶的输运与沉积",
    },
    venue: "Experimental and Computational Multiphase Flow",
    category: "particles",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:Se3iqnhoufwC",
  },
  {
    year: "2025",
    title: {
      en: "A Computational Fluid Dynamics Analysis of BiPAP Pressure Settings on Airway Biomechanics Using a CT-Based Respiratory Tract Model",
      zh: "基于 CT 呼吸道模型的 BiPAP 压力设置与气道生物力学：计算流体力学分析",
    },
    venue: "Respiratory Physiology & Neurobiology · 333, 104397",
    category: "therapy",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:eQOLeE2rZwMC",
  },
  {
    year: "2025",
    title: {
      en: "A Comprehensive Numerical Study on the Transport and Deposition of Nasal Sprayed Pharmaceutical Aerosols in a Nasal-to-Lung Respiratory Tract Model",
      zh: "鼻喷药物气溶胶在鼻腔至肺部呼吸道模型中的输运与沉积：系统数值研究",
    },
    venue: "Particle & Particle Systems Characterization · 42(2), 2400004",
    category: "particles",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:Tyk-4Ss8FVUC",
  },
  {
    year: "2025",
    title: {
      en: "Techniques of Airway-Structure Modeling",
      zh: "气道结构建模技术",
    },
    venue: "Biological Flow Modelling · 1–28",
    category: "methods",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:LkGwnXOMwfcC",
  },
  {
    year: "2025",
    title: {
      en: "NeuroPhysNet: A FitzHugh–Nagumo-Based Physics-Informed Neural Network Framework for EEG Analysis and Motor Imagery Classification",
      zh: "NeuroPhysNet：基于 FitzHugh–Nagumo 模型的物理信息神经网络，用于 EEG 分析与运动想象分类",
    },
    venue: "arXiv · 2506.13222",
    category: "methods",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:_FxGoFyzp5QC",
  },
  {
    year: "2024",
    title: {
      en: "Transport and Deposition of Microplastics and Nanoplastics in the Human Respiratory Tract",
      zh: "微塑料与纳米塑料在人体呼吸道中的输运与沉积",
    },
    venue: "Environmental Advances · 16, 100525",
    category: "particles",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:d1gkVwhDpl0C",
  },
  {
    year: "2024",
    title: {
      en: "Airway Stability in Sleep Apnea: Assessing Continuous Positive Airway Pressure Efficiency",
      zh: "睡眠呼吸暂停中的气道稳定性：持续气道正压治疗效率评估",
    },
    venue: "Respiratory Physiology & Neurobiology · 325, 104265",
    category: "therapy",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:UeHWp8X0CEIC",
  },
  {
    year: "2024",
    title: {
      en: "Large Eddy Simulation-Based Modeling of Cold-Air Inhalation from Nasal Cavities to the Distal Lung: Insights for Athlete Health and Performance",
      zh: "从鼻腔到远端肺部的冷空气吸入大涡模拟：运动员健康与表现启示",
    },
    venue: "Results in Engineering · 23, 102475",
    category: "thermal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:zYLM7Y9cAGgC",
  },
  {
    year: "2024",
    title: {
      en: "Large Eddy Simulation of Heat and Mass Transfer in a Human Respiratory Tract in a Cold Environment",
      zh: "寒冷环境下人体呼吸道传热传质的大涡模拟",
    },
    venue: "24th Australasian Fluid Mechanics Conference",
    category: "thermal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:W7OEmFMy1HYC",
  },
  {
    year: "2024",
    title: {
      en: "Hemodynamic Insights into Abdominal Aortic Aneurysms: Bridging the Knowledge Gap for Improved Patient Care",
      zh: "腹主动脉瘤的血流动力学洞见：弥合知识差距，改善患者照护",
    },
    venue: "Fluids · 9(2), 50",
    category: "methods",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:9yKSN-GCB0IC",
  },
  {
    year: "2022",
    title: {
      en: "Heat Transfer and Fluid Flow Analysis in a Realistic 16-Generation Lung",
      zh: "真实十六代肺部模型中的传热与流动分析",
    },
    venue: "Physics of Fluids · 34(6)",
    category: "thermal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:u-x6o8ySG0sC",
  },
  {
    year: "2022",
    title: {
      en: "Optimization of Fluid Characteristics in the Main Nozzle of an Air-Jet Loom",
      zh: "喷气织机主喷嘴流体特性的优化",
    },
    venue: "Textile Research Journal · 92(3–4), 525–538",
    category: "methods",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:2osOgNQ5qMEC",
  },
  {
    year: "2022",
    title: {
      en: "Fluid-Particle Dynamics of Nasal Drug Delivery in a Realistic Human Airway Lung Model",
      zh: "真实人体气道肺部模型中鼻腔给药的流体—颗粒动力学",
    },
    venue: "Australasian Fluid Mechanics Conference",
    category: "particles",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:ufrVoPGSRksC",
  },
];

const copy = {
  en: {
    skip: "Skip to content",
    nav: ["Research", "Publications", "Approach", "Profile"],
    navIds: ["research", "publications", "approach", "profile"],
    langLabel: "中文版",
    langHref: "/zh",
    eyebrow: "Computational fluid dynamics · Sydney, Australia",
    heroLineOne: "Engineering",
    heroLineTwo: "the air we",
    heroLineThree: "breathe.",
    intro:
      "I model airflow, heat transfer and particle transport across CT-based human airways—connecting mechanical engineering with respiratory health.",
    affiliation:
      "School of Mechanical & Mechatronic Engineering · University of Technology Sydney",
    primaryCta: "Explore the research",
    secondaryCta: "Google Scholar",
    canvasLabel: "Interactive computational flow field",
    canvasHint: "Move to disturb the field",
    stats: [
      ["15", "listed works"],
      ["200+", "citations"],
      ["G13", "airway resolution"],
    ],
    researchKicker: "Research focus",
    researchTitle: "Mechanics, medicine, and the invisible motion between.",
    researchIntro:
      "My work uses high-fidelity numerical methods to reveal how air, heat and suspended particles move through anatomically realistic systems.",
    themes: [
      {
        index: "01",
        title: "Respiratory biomechanics",
        body: "Patient-specific airway models reveal pressure, velocity and wall loading under CPAP, BiPAP and high-frequency oscillation therapies.",
        tag: "Pressure · Shear · Patency",
      },
      {
        index: "02",
        title: "Particle & drug transport",
        body: "Computational fluid-particle dynamics tracks microplastics, nanoplastics and pharmaceutical aerosols from the nasal cavity to distal airways.",
        tag: "CFPD · Deposition · Exposure",
      },
      {
        index: "03",
        title: "Thermal aerodynamics",
        body: "Large eddy simulations resolve heat and mass transfer during cold-air inhalation, with implications for respiratory health and performance.",
        tag: "LES · Heat transfer · Cold air",
      },
    ],
    featuredKicker: "Selected investigations",
    featuredTitle: "Three questions, one computational lens.",
    featured: [
      {
        number: "A",
        meta: "Environmental health · 2024",
        title: "Where do inhaled microplastics go?",
        body: "A CT-based airway extending to the 13th bronchial generation maps how particle size, shape and breathing rate change deposition hotspots.",
        outcome: "100 particle sizes · 3 breathing patterns · 3 particle shapes",
        link: publications[7].link,
      },
      {
        number: "B",
        meta: "Respiratory therapy · 2025–26",
        title: "How does therapeutic pressure load the airway?",
        body: "CPAP, BiPAP and CHFO simulations quantify how treatment settings influence airway pressure, wall shear and normal forces.",
        outcome: "CT anatomy · Transient flow · Clinical settings",
        link: publications[0].link,
      },
      {
        number: "C",
        meta: "Thermal physiology · 2024–26",
        title: "How far does cold air penetrate?",
        body: "Wall-modeled LES follows the thermal journey from the nasal cavity into distal lung branches, exposing regions of intense heat exchange.",
        outcome: "Large eddy simulation · Heat & mass transfer",
        link: publications[9].link,
      },
    ],
    openStudy: "Open study",
    publicationsKicker: "Publication index",
    publicationsTitle: "Work across scales.",
    publicationsIntro:
      "Journal articles, conference papers, book chapters and computational methods. Each title opens its Google Scholar record.",
    categories: {
      all: "All",
      particles: "Particles",
      therapy: "Therapy",
      thermal: "Thermal",
      methods: "Methods",
    },
    viewPublication: "View publication",
    allScholar: "View complete Google Scholar profile",
    approachKicker: "Computational approach",
    approachTitle: "From anatomy to insight.",
    approachIntro:
      "A reproducible chain turns complex geometry into interpretable evidence.",
    steps: [
      ["01", "Reconstruct", "Build anatomically realistic airways from CT imaging."],
      ["02", "Discretize", "Resolve complex flow regions with hybrid meshes."],
      ["03", "Simulate", "Model transient turbulence, heat and particle dynamics."],
      ["04", "Interpret", "Translate fields and forces into health-relevant insight."],
    ],
    profileKicker: "Research profile",
    profileTitle: "Mechanical engineering, applied to breath.",
    profileBody:
      "Xinlei Huang is a computational fluid dynamics researcher at the University of Technology Sydney. His work bridges fluid mechanics, respiratory physiology and environmental health through anatomically detailed numerical models.",
    profileNote:
      "Current research spans particle-laden flow, therapeutic airway pressure, large eddy simulation, heat transfer and biomedical flow modelling.",
    connect: "Connect & verify",
    location: "Sydney · Australia",
    footer: "Built around flow, evidence and open research.",
  },
  zh: {
    skip: "跳至主要内容",
    nav: ["研究方向", "论文成果", "研究方法", "个人简介"],
    navIds: ["research", "publications", "approach", "profile"],
    langLabel: "English",
    langHref: "/en",
    eyebrow: "计算流体力学 · 澳大利亚悉尼",
    heroLineOne: "用工程",
    heroLineTwo: "理解每一次",
    heroLineThree: "呼吸。",
    intro:
      "我通过基于 CT 的人体气道模型，研究气流、传热与颗粒输运，将机械工程与呼吸健康连接起来。",
    affiliation: "机械与机电工程学院 · 悉尼科技大学",
    primaryCta: "探索研究",
    secondaryCta: "Google Scholar",
    canvasLabel: "交互式计算流场",
    canvasHint: "移动指针，扰动流场",
    stats: [
      ["15", "项收录成果"],
      ["200+", "次引用"],
      ["G13", "气道建模深度"],
    ],
    researchKicker: "研究方向",
    researchTitle: "连接力学、医学与不可见的流动。",
    researchIntro:
      "我的研究使用高保真数值方法，揭示空气、热量与悬浮颗粒如何在解剖学真实的系统中运动。",
    themes: [
      {
        index: "01",
        title: "呼吸生物力学",
        body: "通过患者特异性气道模型，研究 CPAP、BiPAP 与高频振荡治疗下的压力、速度与气道壁负载。",
        tag: "压力 · 剪切 · 气道通畅",
      },
      {
        index: "02",
        title: "颗粒与药物输运",
        body: "运用计算流体—颗粒动力学，追踪微塑料、纳米塑料与药物气溶胶从鼻腔到远端气道的运动。",
        tag: "CFPD · 沉积 · 暴露",
      },
      {
        index: "03",
        title: "热空气动力学",
        body: "通过大涡模拟解析冷空气吸入过程中的传热传质，为呼吸健康与运动表现提供依据。",
        tag: "LES · 传热 · 冷空气",
      },
    ],
    featuredKicker: "代表性研究",
    featuredTitle: "三个问题，一种计算视角。",
    featured: [
      {
        number: "A",
        meta: "环境健康 · 2024",
        title: "吸入的微塑料最终去向何处？",
        body: "从鼻腔延伸至第十三代支气管的 CT 气道模型，揭示颗粒尺寸、形状与呼吸速率如何改变沉积热点。",
        outcome: "100 种粒径 · 3 种呼吸模式 · 3 种颗粒形状",
        link: publications[7].link,
      },
      {
        number: "B",
        meta: "呼吸治疗 · 2025–26",
        title: "治疗压力如何作用于气道？",
        body: "通过 CPAP、BiPAP 与 CHFO 模拟，量化不同治疗设置对气道压力、壁面剪切和法向力的影响。",
        outcome: "CT 解剖 · 瞬态流动 · 临床设置",
        link: publications[0].link,
      },
      {
        number: "C",
        meta: "热生理学 · 2024–26",
        title: "冷空气会深入呼吸道多远？",
        body: "壁面模型大涡模拟追踪冷空气从鼻腔进入远端肺部的热过程，定位高强度热交换区域。",
        outcome: "大涡模拟 · 传热传质",
        link: publications[9].link,
      },
    ],
    openStudy: "查看研究",
    publicationsKicker: "论文索引",
    publicationsTitle: "跨越不同尺度的研究。",
    publicationsIntro:
      "涵盖期刊论文、会议论文、书籍章节与计算方法。点击题目可打开对应的 Google Scholar 记录。",
    categories: {
      all: "全部",
      particles: "颗粒输运",
      therapy: "呼吸治疗",
      thermal: "热流动",
      methods: "计算方法",
    },
    viewPublication: "查看论文",
    allScholar: "查看完整 Google Scholar 主页",
    approachKicker: "计算方法",
    approachTitle: "从解剖结构到可解释洞见。",
    approachIntro: "一条可重复的研究链，将复杂几何转化为清晰证据。",
    steps: [
      ["01", "重建", "从 CT 影像构建解剖学真实的气道模型。"],
      ["02", "离散", "利用混合网格解析复杂流动区域。"],
      ["03", "模拟", "计算瞬态湍流、传热与颗粒动力学。"],
      ["04", "解读", "将场量与受力转化为健康相关洞见。"],
    ],
    profileKicker: "个人简介",
    profileTitle: "将机械工程应用于每一次呼吸。",
    profileBody:
      "Xinlei Huang 是悉尼科技大学计算流体力学研究者。他通过解剖学精细的数值模型，将流体力学、呼吸生理学与环境健康研究连接起来。",
    profileNote:
      "当前研究涵盖含颗粒流动、治疗性气道压力、大涡模拟、传热与生物流动建模。",
    connect: "联系与学术档案",
    location: "澳大利亚 · 悉尼",
    footer: "以流动、证据与开放研究为核心。",
  },
} as const;

function FlowField({ label, hint }: { label: string; hint: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, active: false };
    let frame = 0;
    let width = 0;
    let height = 0;
    let particles: Array<{
      x: number;
      y: number;
      speed: number;
      phase: number;
      color: string;
    }> = [];

    const reset = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: Math.max(70, Math.floor(width / 5.5)) }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 0.45 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        color: index % 9 === 0 ? "#ff5a3d" : index % 3 === 0 ? "#a9ecff" : "#39d9ff",
      }));
      context.fillStyle = "#101313";
      context.fillRect(0, 0, width, height);
    };

    const drawBranches = () => {
      context.save();
      context.globalAlpha = 0.17;
      context.strokeStyle = "#f3f0e8";
      context.lineWidth = 1;
      const origins = [
        [width * 0.66, height * 0.12, width * 0.56, height * 0.52],
        [width * 0.56, height * 0.52, width * 0.34, height * 0.78],
        [width * 0.56, height * 0.52, width * 0.78, height * 0.8],
      ];
      origins.forEach(([x1, y1, x2, y2], index) => {
        context.beginPath();
        context.moveTo(x1, y1);
        context.bezierCurveTo(
          x1 + (index - 1) * 36,
          (y1 + y2) * 0.5,
          x2 - (index - 1) * 28,
          (y1 + y2) * 0.72,
          x2,
          y2,
        );
        context.stroke();
      });
      context.restore();
    };

    const draw = () => {
      context.fillStyle = reduced ? "#101313" : "rgba(16, 19, 19, 0.085)";
      context.fillRect(0, 0, width, height);
      drawBranches();

      particles.forEach((particle) => {
        const oldX = particle.x;
        const oldY = particle.y;
        const normalizedX = particle.x / Math.max(width, 1);
        const normalizedY = particle.y / Math.max(height, 1);
        let angle =
          Math.sin(normalizedX * 6.4 + particle.phase) * 0.34 +
          Math.cos(normalizedY * 5.1 - particle.phase) * 0.28 -
          0.12;

        if (pointer.active) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150) {
            angle += Math.atan2(dy, dx) * (1 - distance / 150) * 0.26;
          }
        }

        particle.x += Math.cos(angle) * particle.speed * 1.8;
        particle.y += Math.sin(angle) * particle.speed * 1.8;

        if (particle.x > width + 8 || particle.y < -8 || particle.y > height + 8) {
          particle.x = -6;
          particle.y = Math.random() * height;
        }

        context.beginPath();
        context.moveTo(oldX, oldY);
        context.lineTo(particle.x, particle.y);
        context.strokeStyle = particle.color;
        context.globalAlpha = 0.55;
        context.lineWidth = particle.color === "#ff5a3d" ? 1.2 : 0.72;
        context.stroke();
      });

      context.globalAlpha = 1;
      if (!reduced) frame = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const handlePointerLeave = () => {
      pointer.active = false;
    };

    reset();
    draw();
    window.addEventListener("resize", reset);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", reset);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div className="flow-field" aria-label={label}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="flow-field__axis flow-field__axis--x" />
      <div className="flow-field__axis flow-field__axis--y" />
      <span className="flow-field__label">CFD / 03</span>
      <span className="flow-field__hint">{hint}</span>
      <span className="flow-field__temperature">T′</span>
    </div>
  );
}

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="scroll-progress" ref={barRef} aria-hidden="true" />;
}

export function Portfolio({ language }: { language: Language }) {
  const [category, setCategory] = useState<PublicationCategory>("all");
  const content = copy[language];
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.13 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [language]);

  const visiblePublications =
    category === "all"
      ? publications
      : publications.filter((publication) => publication.category === category);

  const categories = Object.keys(content.categories) as PublicationCategory[];

  return (
    <main id="top" className={`site-shell lang-${language}`}>
      <a className="skip-link" href="#main-content">
        {content.skip}
      </a>
      <ScrollProgress />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Xinlei Huang — home">
          <span className="brand__mark" aria-hidden="true">
            XH
          </span>
          <span className="brand__name">Xinlei Huang</span>
        </a>

        <nav className="site-nav" aria-label={language === "zh" ? "主导航" : "Main navigation"}>
          {content.nav.map((label, index) => (
            <a key={label} href={`#${content.navIds[index]}`}>
              <span>0{index + 1}</span>
              {label}
            </a>
          ))}
        </nav>

        <a
          className="language-switch"
          href={`${basePath}${content.langHref}`}
          aria-label={content.langLabel}
        >
          <span className="language-switch__dot" aria-hidden="true" />
          {content.langLabel}
        </a>
      </header>

      <div id="main-content">
        <section className="hero section-grid">
          <div className="hero__copy">
            <p className="eyebrow" data-reveal>
              <span aria-hidden="true" />
              {content.eyebrow}
            </p>
            <h1 className="hero__title" data-reveal>
              <span>{content.heroLineOne}</span>
              <span>{content.heroLineTwo}</span>
              <span className="hero__title-accent">{content.heroLineThree}</span>
            </h1>
            <p className="hero__intro" data-reveal>
              {content.intro}
            </p>
            <p className="hero__affiliation" data-reveal>
              {content.affiliation}
            </p>
            <div className="hero__actions" data-reveal>
              <a className="button button--dark" href="#research">
                {content.primaryCta}
                <span aria-hidden="true">↘</span>
              </a>
              <a
                className="button button--line"
                href={profileLinks.scholar}
                target="_blank"
                rel="noreferrer"
              >
                {content.secondaryCta}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="hero__visual" data-reveal>
            <FlowField label={content.canvasLabel} hint={content.canvasHint} />
          </div>

          <div className="hero__stats" data-reveal>
            {content.stats.map(([value, label]) => (
              <div className="stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="research" className="section research">
          <div className="section-heading section-heading--split" data-reveal>
            <div>
              <p className="section-kicker">{content.researchKicker}</p>
              <h2>{content.researchTitle}</h2>
            </div>
            <p>{content.researchIntro}</p>
          </div>

          <div className="theme-grid">
            {content.themes.map((theme) => (
              <article className="theme-card" key={theme.index} data-reveal>
                <div className="theme-card__top">
                  <span>{theme.index}</span>
                  <span className="theme-card__orb" aria-hidden="true" />
                </div>
                <h3>{theme.title}</h3>
                <p>{theme.body}</p>
                <div className="theme-card__tag">{theme.tag}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section featured">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">{content.featuredKicker}</p>
            <h2>{content.featuredTitle}</h2>
          </div>

          <div className="featured-list">
            {content.featured.map((item) => (
              <a
                className="featured-card"
                href={item.link}
                target="_blank"
                rel="noreferrer"
                key={item.number}
                data-reveal
              >
                <span className="featured-card__number">{item.number}</span>
                <div className="featured-card__body">
                  <p className="featured-card__meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <span className="featured-card__outcome">{item.outcome}</span>
                </div>
                <span className="featured-card__link">
                  {content.openStudy} <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="publications" className="section publications">
          <div className="section-heading section-heading--split" data-reveal>
            <div>
              <p className="section-kicker">{content.publicationsKicker}</p>
              <h2>{content.publicationsTitle}</h2>
            </div>
            <p>{content.publicationsIntro}</p>
          </div>

          <div className="publication-filters" aria-label="Publication filters" data-reveal>
            {categories.map((filter) => (
              <button
                type="button"
                className={category === filter ? "is-active" : ""}
                onClick={() => setCategory(filter)}
                aria-pressed={category === filter}
                key={filter}
              >
                {content.categories[filter]}
                <span>
                  {filter === "all"
                    ? publications.length
                    : publications.filter((publication) => publication.category === filter).length}
                </span>
              </button>
            ))}
          </div>

          <div className="publication-list" aria-live="polite">
            {visiblePublications.map((publication, index) => (
              <a
                className="publication-row"
                href={publication.link}
                target="_blank"
                rel="noreferrer"
                key={`${publication.year}-${publication.title.en}`}
                data-reveal
                style={{ "--row-index": index } as React.CSSProperties}
                aria-label={`${content.viewPublication}: ${publication.title[language]}`}
              >
                <span className="publication-row__year">{publication.year}</span>
                <span className="publication-row__title">{publication.title[language]}</span>
                <span className="publication-row__venue">{publication.venue}</span>
                <span className="publication-row__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>

          <a
            className="scholar-link"
            href={profileLinks.scholar}
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            {content.allScholar} <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section id="approach" className="section approach">
          <div className="approach__header" data-reveal>
            <p className="section-kicker">{content.approachKicker}</p>
            <h2>{content.approachTitle}</h2>
            <p>{content.approachIntro}</p>
          </div>

          <div className="approach__flow" data-reveal>
            {content.steps.map(([number, title, body], index) => (
              <article className="approach-step" key={number}>
                <div className="approach-step__node">
                  <span>{number}</span>
                  <i aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
                {index < content.steps.length - 1 && (
                  <span className="approach-step__connector" aria-hidden="true" />
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="profile" className="section profile">
          <div className="profile__statement" data-reveal>
            <p className="section-kicker">{content.profileKicker}</p>
            <h2>{content.profileTitle}</h2>
            <p>{content.profileBody}</p>
          </div>
          <div className="profile__details" data-reveal>
            <p>{content.profileNote}</p>
            <div className="profile__connect">
              <span>{content.connect}</span>
              <a href={profileLinks.scholar} target="_blank" rel="noreferrer">
                Google Scholar <span aria-hidden="true">↗</span>
              </a>
              <a href={profileLinks.orcid} target="_blank" rel="noreferrer">
                ORCID <span aria-hidden="true">↗</span>
              </a>
              <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      <footer className="site-footer">
        <div>
          <span className="brand__mark" aria-hidden="true">
            XH
          </span>
          <p>{content.footer}</p>
        </div>
        <p>{content.location}</p>
        <a href="#top">
          {language === "zh" ? "返回顶部" : "Back to top"} <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </main>
  );
}
