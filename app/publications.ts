export type Language = "en" | "zh";
export type PublicationCategory = "all" | "particles" | "therapy" | "thermal" | "methods";

export type Publication = {
  id: string;
  year: string;
  title: { en: string; zh: string };
  venue: string;
  category: Exclude<PublicationCategory, "all">;
  link: string;
};

export const profileLinks = {
  scholar:
    "https://scholar.google.com/citations?hl=en&user=wyCcieMAAAAJ&inst=8615794581978883182",
  orcid: "https://orcid.org/0000-0002-4761-7652",
  linkedin: "https://au.linkedin.com/in/huang-xinlei",
};

export const publications: Publication[] = [
  {
    id: "4206230110871921383",
    year: "2026",
    title: {
      en: "PiSLD: Unified Spatial Graph Learning and Physics-Informed Latent Neural Dynamics for EEG Modeling",
      zh: "PiSLD：融合空间图学习与物理信息潜在神经动力学的脑电建模框架",
    },
    venue: "International Conference on Neural Information Processing (ICONIP 2026) · 3–16",
    category: "methods",
    link: "https://scholar.google.com/scholar?cluster=4206230110871921383&hl=en",
  },
  {
    id: "roLk4NBRz8UC",
    year: "2026",
    title: {
      en: "Modeling and Simulation of Conducting Airways During Continuous High-Frequency Oscillation Therapy",
      zh: "连续高频振荡治疗下传导气道的建模与模拟",
    },
    venue: "Respiratory Physiology & Neurobiology · 342, 104570",
    category: "therapy",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:roLk4NBRz8UC",
  },
  {
    id: "UebtZRa9Y70C",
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
    id: "4104813298444071662",
    year: "2026",
    title: {
      en: "Transport and deposition of cigarette microplastics in human respiratory tracts",
      zh: "香烟烟雾中微塑料在人体呼吸道内的输运与沉积",
    },
    venue: "Experimental and Computational Multiphase Flow",
    category: "particles",
    link: "https://scholar.google.com/scholar?cluster=4104813298444071662&hl=en",
  },
  {
    id: "Se3iqnhoufwC",
    year: "2026",
    title: {
      en: "Transport and Deposition of Pharmaceutical Aerosols in a Helium–Oxygen Mixture in a CT-Based Nose-to-Lung Respiratory Tract",
      zh: "CT 重建鼻腔至肺部气道中氦氧混合气携带药物气溶胶的输运与沉积",
    },
    venue: "Experimental and Computational Multiphase Flow · 8, 295–312",
    category: "particles",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:Se3iqnhoufwC",
  },
  {
    id: "8469096989226705289",
    year: "2026",
    title: {
      en: "Scientific advancements in microplastic pollution research",
      zh: "微塑料污染研究进展",
    },
    venue: "Microplastics in Animal and Human Physiology · 21–38",
    category: "particles",
    link: "https://scholar.google.com/scholar?cluster=8469096989226705289&hl=en",
  },
  {
    id: "eQOLeE2rZwMC",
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
    id: "Tyk-4Ss8FVUC",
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
    id: "LkGwnXOMwfcC",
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
    id: "_FxGoFyzp5QC",
    year: "2025",
    title: {
      en: "NeuroPhysNet: A FitzHugh–Nagumo-Based Physics-Informed Neural Network Framework for Electroencephalograph (EEG) Analysis and Motor Imagery Classification",
      zh: "NeuroPhysNet：基于 FitzHugh–Nagumo 模型的物理信息神经网络，用于 EEG 分析与运动想象分类",
    },
    venue: "arXiv · 2506.13222",
    category: "methods",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:_FxGoFyzp5QC",
  },
  {
    id: "d1gkVwhDpl0C",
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
    id: "UeHWp8X0CEIC",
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
    id: "zYLM7Y9cAGgC",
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
    id: "W7OEmFMy1HYC",
    year: "2024",
    title: {
      en: "Large Eddy Simulation of Heat and Mass Transfer in a Human Respiratory Tract in a Cold Environment",
      zh: "寒冷环境下人体呼吸道传热传质的大涡模拟",
    },
    venue: "24th Australasian Fluid Mechanics Conference · 351",
    category: "thermal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:W7OEmFMy1HYC",
  },
  {
    id: "9yKSN-GCB0IC",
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
    id: "u-x6o8ySG0sC",
    year: "2022",
    title: {
      en: "Heat Transfer and Fluid Flow Analysis in a Realistic 16-Generation Lung",
      zh: "真实十六代肺部模型中的传热与流动分析",
    },
    venue: "Physics of Fluids · 34(6), 061906",
    category: "thermal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:u-x6o8ySG0sC",
  },
  {
    id: "2osOgNQ5qMEC",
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
    id: "ufrVoPGSRksC",
    year: "2022",
    title: {
      en: "Fluid-Particle Dynamics of Nasal Drug Delivery in a Realistic Human Airway Lung Model",
      zh: "真实人体气道肺部模型中鼻腔给药的流体—颗粒动力学",
    },
    venue: "23rd Australasian Fluid Mechanics Conference · 388",
    category: "particles",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wyCcieMAAAAJ&citation_for_view=wyCcieMAAAAJ:ufrVoPGSRksC",
  },
];

export const education = {
  en: [
    {
      date: "2023.05 — 2026.08",
      degree: "PhD in Mechanical Engineering",
      school: "University of Technology Sydney · Expected August 2026",
    },
    {
      date: "2019.07 — 2022.02",
      degree: "Bachelor of Engineering (Honours), Mechanical Engineering",
      school: "University of Technology Sydney · First Class Honours",
    },
    {
      date: "2017.07 — 2019.06",
      degree: "Bachelor of Engineering, Mechanical Engineering",
      school: "Henan University of Science and Technology",
    },
  ],
  zh: [
    {
      date: "2023.05 — 2026.08",
      degree: "机械工程博士",
      school: "悉尼科技大学 · 预计 2026 年 8 月完成",
    },
    {
      date: "2019.07 — 2022.02",
      degree: "机械工程荣誉学士",
      school: "悉尼科技大学 · 一等荣誉",
    },
    {
      date: "2017.07 — 2019.06",
      degree: "机械工程学士",
      school: "河南科技大学",
    },
  ],
} as const;
