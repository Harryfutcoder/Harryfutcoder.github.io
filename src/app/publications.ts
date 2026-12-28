type Preprint = {
  title: string;
  authors: string[];
  year: number;
  arxiv: string;
  lab?: "isus" | "sqlab";
  review?: string;
  summary: string;
  abstract: string;
  contributions: string;
  versionNote?: string;
};

export const preprints: Preprint[] = [
  {
    title: "BCPPO: Bachelier-Inspired Constrained Proximal Policy Optimization for Tail-Risk-Aware Safe Reinforcement Learning",
    authors: ["Dongsheng Hou", "Yanqiao Chen", "Yuhan Rui"],
    year: 2026,
    arxiv: "2608.30283",
    summary: "BCPPO penalizes policy updates when several predictors disagree about the cost of an action.",
    abstract: "An agent can stay within its average cost budget yet occasionally take very costly actions. We train several cost critics and use a Bachelier formula to turn their disagreement into a penalty on policy updates. The critics keep their usual training objective, and only the policy is needed at deployment. Across 175 runs, no baseline simultaneously achieved a higher average return and lower conditional value at risk than BCPPO on any task.",
    contributions: "Dongsheng Hou, Yanqiao Chen, and Yuhan Rui contributed equally.",
  },
  {
    title: "From Spatial to Spectral: An Efficient, Frequency-Guided Feature Representation Learner for Small Object Detection",
    authors: [
      "Yuhan Rui", "Shihan Qiao", "Yibin Lou", "Mingxi Yu", "Yutong Wan",
      "Yanqiao Chen", "Dongsheng Hou", "Zhen Cao", "Athena Zhuoming Zhong", "Qi Hao",
    ],
    year: 2026,
    arxiv: "2606.23825",
    lab: "isus",
    summary: "DERNet helps detectors locate objects just a few pixels wide by preserving high-frequency image details.",
    abstract: "Downsampling can erase the edges of small objects. We separate features by frequency, enhance the fine details, and reconstruct features for detection. Three lightweight modules apply these steps in the backbone, neck, and detection head. We tested the approach with convolutional and transformer architectures on four datasets. DERNet outperformed comparable YOLOv11 models with about one sixth as many parameters.",
    contributions: "Yuhan Rui, Shihan Qiao, Yibin Lou, and Mingxi Yu contributed equally. Yuhan Rui and Qi Hao are the corresponding authors.",
  },
  {
    title: "PermVLA: Factorization Order as a Regularizer for VLA Learning",
    authors: ["Yanqiao Chen", "Yuhan Rui", "Dongsheng Hou", "Zijie Nie", "Yutong Wan", "Qi Hao"],
    year: 2026,
    arxiv: "2610.04659",
    lab: "isus",
    summary: "Varying action prediction order turns a single robot demonstration into several training tasks.",
    abstract: "A vision-language-action policy usually predicts the next action from earlier actions in a demonstration. PermVLA keeps the first few actions in chronological order and varies the order in which the policy sees the rest. This gives the policy several ways to practice predicting missing actions from the same demonstration. The robot still acts in chronological order at deployment. In experiments on LIBERO, LIBERO-Plus, and CALVIN, this training strategy improved task success.",
    contributions: "Yanqiao Chen, Yuhan Rui, and Dongsheng Hou made equal contributions.",
  },
  {
    title: "Shapley Context Pruning: Coalition-Aware Training for Lightweight Semantic Reranking",
    authors: ["Yanqiao Chen", "Dongsheng Hou", "Yuhan Rui", "Yepang Liu"],
    year: 2026,
    arxiv: "2607.16209",
    lab: "sqlab",
    review: "ACL ARR Oct 2026 · Meta 3 (Findings)",
    summary: "We train a lightweight scorer on sampled coalitions to rerank passages without calling the reader.",
    abstract: "A passage can be useful because of the evidence it adds to other passages. Shapley Context Pruning learns this contribution from sampled groups using a small scorer over frozen text representations. At inference time, the scorer can rank passages one at a time to fit a fixed context budget. On NoLiMa 32K, this approach improved evidence retention by 5.06 percentage points and question-answering accuracy by 4.48 points compared with training on individual passages.",
    contributions: "The first three authors contributed equally to the arXiv version. Yepang Liu is the corresponding author.",
    versionNote: "The linked arXiv version uses an earlier title and also lists Zhen Cao as a coauthor.",
  },
  {
    title: "When Rerankers Work Together: Better and Faster Reranking without Joint Training",
    authors: ["Yanqiao Chen", "Dongsheng Hou", "Yuhan Rui"],
    year: 2026,
    arxiv: "2611.33844",
    summary: "A lightweight scorer shortlists passages to make reranking faster and improve question-answering accuracy.",
    abstract: "We study what happens when independently trained rerankers run in sequence. A fast scorer uses cached passage representations to select candidates for a more expensive model. On NoLiMa 32K with Gemma, this step increased answer accuracy by 4.02–9.43 percentage points and sped up pruning by a factor of 1.57–1.88. Testing each stage separately showed that some pipelines beat the final reranker alone yet still fell short of the first scorer on its own.",
    contributions: "All three authors made equal contributions. Yanqiao Chen is the corresponding author.",
  },
];
