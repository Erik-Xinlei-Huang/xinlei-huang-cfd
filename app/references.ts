// Keys are Google Scholar work IDs or cluster numbers, stored as strings.
// Author order follows the published record. PDF links point to open copies.
export const references: Record<string, { authors: string; doi?: string; pdf?: string; publisherUrl?: string }> = {
  "4206230110871921383": {
    authors: "Zhenyu Xia, Xinlei Huang, Yuantong Gu, Suvash C. Saha",
    doi: "10.1007/978-981-92-8156-5_1",
  },
  "4104813298444071662": {
    authors: "Xinlei Huang, Dongbin Wei, Akshoy Ranjan Paul, Suvash C. Saha",
    publisherUrl: "https://www.sciopen.com/article/10.1007/s42757-026-0287-0",
    pdf: "https://www.sciopen.com/local/article_pdf/10.1007/s42757-026-0287-0.pdf",
  },
  "8469096989226705289": {
    authors: "Shuvra Debnath, Xinlei Huang, Suvash C. Saha",
    publisherUrl: "https://www.sciencedirect.com/science/chapter/edited-volume/pii/B9780443456350000069",
    doi: "10.1016/B978-0-443-45635-0.00006-9",
  },
  roLk4NBRz8UC: {
    authors: "Xinlei Huang, Isabella Francis, YuanTong Gu, Suvash C. Saha",
    doi: "10.1016/j.resp.2026.104570",
  },
  UebtZRa9Y70C: {
    authors: "Xinlei Huang, Anne-Marie Schlesinger, Goutam Saha, Suvash C. Saha",
    doi: "10.3390/math14111835",
    pdf: "https://mdpi-res.com/d_attachment/mathematics/mathematics-14-01835/article_deploy/mathematics-14-01835.pdf",
  },
  Se3iqnhoufwC: {
    authors: "Xinlei Huang, Akshoy Ranjan Paul, Prashanta Kumar Mandal, Suvash C. Saha",
    doi: "10.1007/s42757-025-0267-9",
    pdf: "https://link.springer.com/content/pdf/10.1007/s42757-025-0267-9.pdf",
  },
  eQOLeE2rZwMC: {
    authors: "Xinlei Huang, Goutam Saha, Akshoy Ranjan Paul, Adele Tahan, Suvash C. Saha",
    doi: "10.1016/j.resp.2025.104397",
    pdf: "https://opus.lib.uts.edu.au/bitstream/10453/188492/2/1784470.pdf",
  },
  "Tyk-4Ss8FVUC": {
    authors: "Xinlei Huang, Yaohui Yin, Goutam Saha, Isabella Francis, Suvash C. Saha",
    doi: "10.1002/ppsc.202400004",
    pdf: "https://opus.lib.uts.edu.au/bitstream/10453/181881/2/Part%20%20%20Part%20Syst%20Charact%20-%202024%20-%20Huang%20-%20A%20Comprehensive%20Numerical%20Study%20on%20the%20Transport%20and%20Deposition%20of%20Nasal%20Sprayed.pdf",
  },
  LkGwnXOMwfcC: {
    authors: "Xinlei Huang, Isabella Francis, Akshoy Ranjan Paul, Suvash C. Saha",
    doi: "10.1201/9781003287636-1",
  },
  _FxGoFyzp5QC: {
    authors: "Zhenyu Xia, Xinlei Huang, Yuantong Gu, Suvash C. Saha",
    doi: "10.48550/arXiv.2506.13222",
    pdf: "https://arxiv.org/pdf/2506.13222",
  },
  d1gkVwhDpl0C: {
    authors: "Xinlei Huang, Suvash C. Saha, Goutam Saha, Isabella Francis, Zhen Luo",
    doi: "10.1016/j.envadv.2024.100525",
    pdf: "https://opus.lib.uts.edu.au/bitstream/10453/183004/2/1-s2.0-S2666765724000437-main.pdf",
  },
  UeHWp8X0CEIC: {
    authors: "Suvash C. Saha, Xinlei Huang, Isabella Francis, Goutam Saha",
    doi: "10.1016/j.resp.2024.104265",
    pdf: "https://opus.lib.uts.edu.au/bitstream/10453/183900/2/1-s2.0-S1569904824000582-main.pdf",
  },
  zYLM7Y9cAGgC: {
    authors: "Xinlei Huang, Isabella Francis, Goutam Saha, Md. M. Rahman, Suvash C. Saha",
    doi: "10.1016/j.rineng.2024.102475",
  },
  W7OEmFMy1HYC: {
    authors: "Xinlei Huang, Suvash Saha",
    pdf: "https://afmc2024.org/papers/ea/AFMC2024_extended_abstract_351.pdf",
  },
  "9yKSN-GCB0IC": {
    authors: "Suvash C. Saha, Isabella Francis, Goutam Saha, Xinlei Huang, Md. Mamun Molla",
    doi: "10.3390/fluids9020050",
    pdf: "https://mdpi-res.com/d_attachment/fluids/fluids-09-00050/article_deploy/fluids-09-00050.pdf",
  },
  "u-x6o8ySG0sC": {
    authors: "Suvash C. Saha, Isabella Francis, Xinlei Huang, Akshoy Ranjan Paul",
    doi: "10.1063/5.0093912",
  },
  "2osOgNQ5qMEC": {
    authors: "Xinlei Huang, Lee Michael Clemon, Mohammad Saidul Islam, Suvash C. Saha",
    doi: "10.1177/00405175211039579",
  },
  ufrVoPGSRksC: {
    authors: "Suvash Saha, Isabella Francis, Xinlei Huang, Md Mizanur Rahman",
    pdf: "https://www.afms.org.au/proceedings/23/Saha_et_al_2022.pdf",
  },
};

export function articleUrl(id: string) {
  const { publisherUrl, doi, pdf } = references[id];
  return publisherUrl ?? (doi ? `https://doi.org/${doi}` : pdf);
}
