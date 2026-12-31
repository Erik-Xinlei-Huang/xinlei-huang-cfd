import type { Language } from "./publications";

type Caption = Record<Language, string>;

export type Plate = {
  image: string;
  label: Caption;
  description: Caption;
  scale?: string;
};

export type Study = {
  id: string;
  title: Caption;
  result: Caption;
  plates: Plate[];
};

export const breath: Study = {
  id: "roLk4NBRz8UC",
  title: { en: "Airflow during one breath", zh: "一次呼吸中的气流变化" },
  result: {
    en: "In our simulations of high-frequency oscillation therapy, air accelerated through the narrow opening between the vocal folds. The resulting jet persisted as the breathing direction changed.",
    zh: "在连续高频振荡治疗的模拟中，空气经过狭窄的声门时加速。即使呼吸方向改变，声门附近仍存在高速射流。",
  },
  plates: [{
    image: "flow",
    label: {en: "Fig. 3", zh: "图 3"},
    description: {
      en: "Five snapshots of airflow during continuous high-frequency oscillation therapy. Colour indicates local speed, from 0 to 20 m/s.",
      zh: "连续高频振荡治疗下五个时刻的气流流线。颜色表示局部流速，范围为 0 至 20 m/s。",
    },
  }],
};

export const studies: Study[] = [
  {
    id: "d1gkVwhDpl0C",
    title: { en: "Where do inhaled microplastics go?", zh: "吸入的微塑料沉积在哪里？" },
    result: {
      en: "In our model, larger microplastics collected near the nostrils during rapid breathing. At a slower pace, smaller nanoplastics travelled deeper into the lungs.",
      zh: "模拟显示，快速呼吸时，较大的微塑料主要沉积在鼻腔前部。呼吸较慢时，较小的纳米塑料可以进入肺部更深处。",
    },
    plates: [
      {
        image: "particles-slow",
        label: {en: "15 breaths/min", zh: "每分钟 15 次"},
        description: {
          en: "Fig. 5. Upper-airway deposition at rest. Microplastics (left, µm) cover more of the nasal cavity than at 60 breaths/min. Nanoplastics are shown on the right (nm).",
          zh: "图 5。静息时上气道的颗粒沉积。与每分钟呼吸 60 次相比，微塑料（左，µm）在鼻腔中的沉积范围更广。右图为纳米塑料（nm）。",
        },
      },
      {
        image: "particles-fast",
        label: {en: "60 breaths/min", zh: "每分钟 60 次"},
        description: {
          en: "Fig. 3. Upper-airway deposition during rapid breathing. Larger microplastics cluster near the nasal entrance (left). Colours indicate particle diameter in µm (left) or nm (right).",
          zh: "图 3。快速呼吸时上气道的颗粒沉积。较大的微塑料集中在鼻腔入口附近。颜色表示粒径，左图单位为 µm，右图为 nm。",
        },
      },
    ],
  },
  {
    id: "eQOLeE2rZwMC",
    title: { en: "How does pressure change with each breath?", zh: "呼吸时气道压力如何变化？" },
    result: {
      en: "With bilevel positive airway pressure (BiPAP), the highest inspiratory pressures occurred in the upper airway. Pressure fell as air moved into the branching bronchi.",
      zh: "在双水平气道正压通气（BiPAP）模拟中，吸气时上气道的压力最高。随着气流进入逐级分支的支气管，压力逐渐降低。",
    },
    plates: [{
      image: "pressure",
      label: {en: "Fig. 8", zh: "图 8"},
      description: {
        en: "Time-averaged wall pressure at BiPAP settings of 12/8 cmH₂O. Inspiration (left) and expiration (right) use different pressure scales in pascals.",
        zh: "BiPAP 设置为 12/8 cmH₂O 时的时均气道壁压力。吸气（左）和呼气（右）使用不同的压力色标，单位为 Pa。",
      },
    }],
  },
  {
    id: "zYLM7Y9cAGgC",
    title: { en: "How quickly does inhaled air warm up?", zh: "吸入的空气升温有多快？" },
    result: {
      en: "In our large eddy simulation, air entering the nose at 25 °C reached about 29 °C at the nasopharynx. This temperature pattern was already visible 0.13 seconds into inhalation.",
      zh: "大涡模拟显示，25 °C 的空气从鼻腔入口流至鼻咽部时，温度已升至约 29 °C。吸气开始后仅 0.13 秒，就能观察到这一温度分布。",
    },
    plates: [
      {
        image: "temperature-early",
        scale: "temperature-scale",
        label: {en: "Early inhalation", zh: "吸气初期"},
        description: {
          en: "Fig. 7a–c. Streamlines coloured by local air temperature in kelvin. The last view shows the airway 0.13 seconds after inhalation began.",
          zh: "图 7a–c。流线颜色表示局部空气温度，单位为 K。最右图为吸气开始后 0.13 秒时的气道。",
        },
      },
      {
        image: "temperature-late",
        scale: "temperature-scale",
        label: {en: "Later inhalation", zh: "吸气中后期"},
        description: {
          en: "Fig. 7d–f. As inhalation slows, warm air from the deeper airways moves back towards the throat. The final view is at 0.43 seconds.",
          zh: "图 7d–f。吸气减慢后，气道深处的暖空气向咽喉方向回流。最右图为吸气开始后 0.43 秒的气流。",
        },
      },
    ],
  },
];

export const methods: Study = {
  id: "zYLM7Y9cAGgC",
  title: {en: "Modelling the respiratory tract", zh: "呼吸道建模"},
  result: {
    en: "For our heat transfer study, we simulated a breath in the same airway at three mesh resolutions.",
    zh: "在传热研究中，我们对同一气道模型采用三种不同的网格分辨率，模拟一次呼吸的过程。",
  },
  plates: [
    {
      image: "geometry", label: {en: "Reconstruction", zh: "几何重建"},
      description: {
        en: "We reconstructed the airway from CT scans and identified the branches supplying each of the five lung lobes.",
        zh: "从 CT 影像重建气道，标出通往五个肺叶的支气管分支。",
      },
    },
    {
      image: "mesh", label: {en: "Meshing", zh: "网格划分"},
      description: {
        en: "Thin layers of cells along the airway wall captured steep changes in velocity and temperature.",
        zh: "在气道壁附近布置多层细网格，以捕捉速度和温度的剧烈变化。",
      },
    },
    {
      image: "larynx", label: {en: "Simulation", zh: "流场模拟"},
      description: {
        en: "A cross-section through the larynx shows how a narrow jet shapes both the velocity and temperature fields.",
        zh: "喉部截面显示了狭窄处形成的射流如何改变速度场和温度场。",
      },
    },
    {
      image: "convergence", label: {en: "Convergence", zh: "网格收敛性"},
      description: {
        en: "Average air temperature changed little beyond five million cells. We used 7.61 million for the final simulation.",
        zh: "网格数超过 500 万后，平均气温的变化已很小。最终模拟采用了 761 万个网格单元。",
      },
    },
  ],
};

export const thumbnails: Record<string, string> = {
  "4206230110871921383": "pisld",
  roLk4NBRz8UC: "flow",
  UebtZRa9Y70C: "subzero-les",
  "4104813298444071662": "cigarette-microplastics",
  Se3iqnhoufwC: "heliox",
  "8469096989226705289": "microplastics-chapter",
  eQOLeE2rZwMC: "pressure",
  "Tyk-4Ss8FVUC": "spray",
  LkGwnXOMwfcC: "airway-structure",
  _FxGoFyzp5QC: "neurophysnet",
  d1gkVwhDpl0C: "particles-slow",
  UeHWp8X0CEIC: "cpap",
  zYLM7Y9cAGgC: "temperature-early",
  W7OEmFMy1HYC: "cold",
  "9yKSN-GCB0IC": "aortic-aneurysm",
  "u-x6o8ySG0sC": "lung-16",
  "2osOgNQ5qMEC": "air-jet-loom",
  ufrVoPGSRksC: "nasal-delivery",
};
