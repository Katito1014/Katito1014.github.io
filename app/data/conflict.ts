import type { Project } from "./projects";

export const conflict: Project = {
  slug: "conflict-aware-learning",
  title: "Conflict-Aware Multimodal Learning",
  cvSummary: "I built a PyTorch plug-in that adjusts how models use conflicting inputs. Across 10 seeds, M3Net gained 2.83 percentage points in mean weighted F1 on IEMOCAP and 1.08 on MELD.",
  summary: "Exploring how multimodal models can recognize and resolve conflicting signals across modalities.",
  tags: ["Multimodal Learning", "Modality Fusion"],
  subtitle: "Uncertainty-aware conflict modeling for multimodal emotion recognition",
  organization: "Gwangju Institute of Science and Technology (GIST)",
  role: "Graduate Researcher, Speech and Audio Processing Laboratory",
  period: "2025–2026",
  stack: {
    Implementation: ["Python", "PyTorch"],
    Methods: ["Evidential Deep Learning", "Multimodal Learning"],
    Modeling: ["Dirichlet Distributions", "Graph Neural Networks"],
    Environment: ["Linux", "Docker"]
  },
  context: "I built a PyTorch plug-in that adjusts how much text, audio and visual cues contribute to emotion recognition for each utterance.",
  problem: "A speaker’s words may sound positive while their voice and expression suggest sadness. Fusion models can overlook this disagreement and the uncertainty behind each prediction.",
  question: "How should conflicting cues affect prediction and training?",
  example: [
    { name: "Text", prediction: "Happy" },
    { name: "Audio", prediction: "Sad" },
    { name: "Visual", prediction: "Sad" }
  ],
  contributions: [
    { title: "Algorithm design", description: "I designed a way to weight each modality based on pairwise disagreement." },
    { title: "PyTorch implementation", description: "I implemented uncertainty estimation, feature scaling and loss weighting in PyTorch." },
    { title: "Integration and evaluation", description: "I integrated and tested the plug-in with M3Net, MGLRA and GraphSmile." }
  ],
  figures: [{
    src: "/conflict-architecture.png", width: 2250, height: 1135,
    alt: "Audio, text and visual encoders feed auxiliary evidential heads. Discount factors scale the features before the original fusion layer and reweight the auxiliary loss during training.",
    caption: "Orange paths show feature scaling. Pink paths show loss weighting during training."
  }],
  decisions: [
    { choice: "Unimodal evidential learning", motivation: "Each modality’s evidential head estimates a Dirichlet distribution to capture emotion probabilities and uncertainty." },
    { choice: "Pairwise conflict estimation", motivation: "Bhattacharyya distance measures disagreement between pairs of Dirichlet distributions, including comparisons with a combined text, audio and visual branch." },
    { choice: "Conflict-aware feature scaling", motivation: "Before fusion, the plug-in reduces the influence of features that disagree more with the other branches." },
    { choice: "Conflict-aware loss weighting", motivation: "During training, those same modalities receive greater weight in the auxiliary loss for that utterance." },
    { choice: "Plug-in integration", motivation: "The module sits between the encoders and the original fusion layer, leaving the fusion architecture unchanged." }
  ],
  evaluation: {
    protocol: "I measured accuracy and weighted F1 on IEMOCAP and MELD across 10 random seeds.",
    title: "M3Net · Change in mean weighted F1",
    caption: "Gain over the reimplemented M3Net baseline in percentage points (pp). Defense presentation, slide 25.",
    gains: [{ dataset: "IEMOCAP", points: 2.83 }, { dataset: "MELD", points: 1.08 }],
    ablation: {
      caption: "GraphSmile · Weighted F1 (%)",
      rows: [
        ["Baseline", 70.65, 65.88],
        ["DBF · Feature scaling", 70.83, 66.13],
        ["DBF · Loss weighting", 70.65, 66.13],
        ["DBF · Both", 70.78, 66.14],
        ["Bhattacharyya · Feature scaling", 70.56, 66.27],
        ["Bhattacharyya · Loss weighting", 70.41, 66.18],
        ["Bhattacharyya · Both", 71.88, 66.32]
      ],
      finding: "With feature scaling and loss weighting enabled, Bhattacharyya distance outperformed the DBF conflict measure on both datasets.",
      reference: {
        citation: "G. Bezirganyan et al. (AISTATS 2025).",
        title: "Multimodal Learning with Uncertainty Quantification based on Discounted Belief Fusion",
        url: "https://proceedings.mlr.press/v258/bezirganyan25a.html"
      }
    },
    caseStudy: {
      title: "IEMOCAP · M3Net",
      photo: {
        src: "/iemocap-sorry.png", width: 372, height: 252,
        alt: "The IEMOCAP speaker smiling while saying “Sorry.”"
      },
      observation: "The speaker says “Sorry” in a happy tone of voice and smiles. The voice and facial expression suggest happiness despite the apologetic words.",
      factors: [["Text", 0.4483], ["Audio", 0.9559], ["Visual", 1]],
      baseline: "Excited",
      proposed: "Happy",
      truth: "Happy",
      finding: "The plug-in downweighted text while retaining nearly all the audio and visual information. The prediction changed from Excited to Happy."
    },
    pending: []
  },
  challenge: "Weak auxiliary heads can distort conflict estimates. The module compares predictions per utterance without explicitly modeling conversational context."
};
