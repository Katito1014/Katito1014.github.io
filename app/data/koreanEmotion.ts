import type { Project } from "./projects";

export const koreanEmotion: Project = {
  slug: "emotion-recognition",
  title: "Korean Multimodal Emotion Recognition",
  organization: "GIST · Speech and Audio Processing Laboratory, in collaboration with ETRI",
  period: "Jan 2025 – Dec 2026",
  role: "Multimodal data preprocessing and model development",
  cvSummary: "For the ETRI collaboration, I developed an emotion tagging module for Korean meeting transcripts. I optimized video and audio preprocessing, reducing the real-time factor by 51.5% on an RTX 3090.",
  summary: "I built a Korean emotion recognition model that combines speech, facial expressions and text. A meeting transcription system uses it to tag each utterance with a predicted emotion.",
  subtitle: "Utterance-level emotion tagging for Korean meeting transcripts",
  tags: ["Multimodal Learning", "Emotion Recognition"],
  context: "The model I developed became the emotion tagging module in a meeting transcription system. For each utterance, it combines the speaker’s words, tone of voice and facial expression to add a predicted emotion label to the transcript.",
  problem: "In a benchmark on an RTX 3090, processing 374.71 seconds of input took 37.23 seconds. Video feature extraction accounted for 31.05 seconds, while classifier inference took just 0.95 seconds.",
  question: "How much processing time could we save by simplifying feature extraction, and how would that affect recognition accuracy?",
  contributionTitle: "My Contributions",
  contributions: [
    {
      title: "Build utterance-level training samples",
      description: "I prepared speech, video and transcript inputs from AI Hub’s Korean dialogue dataset, which contains 85,077 utterances across 110 hours and 17 minutes. I excluded clips too short for feature extraction and merged Dislike and Contempt into Angry to form six classes."
    },
    {
      title: "Isolate the active speaker",
      description: "I resampled audio to 16 kHz and sampled video at five frames per second. For each frame, I used the annotated speaker bounding box to isolate the speaker before detecting and cropping their face."
    },
    {
      title: "Develop the multimodal classifier",
      description: "I used WavLM-Large for speech, a Vision Transformer fine-tuned on FER2013 for facial expressions and KoBERT for Korean transcripts. I applied self-attention and temporal averaging to each stream, then combined them through statistical pooling to predict one emotion per utterance."
    }
  ],
  thumbnail: {
    src: "/korean-emotion-example.png", width: 1056, height: 614,
    alt: "Korean emotion recognition example combining speech, a transcript and a facial expression to predict anger."
  },
  figures: [{
    src: "/korean-emotion.svg", width: 800, height: 420,
    alt: "WavLM-Large, ViT and KoBERT feed three self-attention branches that merge through statistical pooling for six-class prediction.",
    caption: "Six-class baseline. The lightweight pipeline replaces WavLM-Large with MFCCs and reduces the number of video frames processed."
  }],
  decisions: [
    {
      choice: "Reduce repeated face detection",
      motivation: "The lightweight pipeline samples two frames per second instead of five and runs face detection once per utterance instead of once per frame."
    },
    {
      choice: "Batch video preprocessing",
      motivation: "Torchvision transforms v2 processes batches of frame tensors together, replacing the frame-by-frame OpenCV and PIL workflow."
    },
    {
      choice: "Simplify speech features",
      motivation: "The audio branch uses mel-frequency cepstral coefficients (MFCCs) in place of the WavLM-Large encoder to reduce speech processing time."
    }
  ],
  benchmarks: [
    {
      title: "Processing time on an RTX 3090",
      columns: ["Metric", "Baseline", "Lightweight"],
      rows: [
        ["Video feature extraction", "31.05 s", "15.66 s"],
        ["Audio feature extraction", "4.67 s", "1.71 s"],
        ["Real-time factor", "0.099", "0.048"]
      ],
      note: "Real-time factor measures total processing time divided by input duration. The lightweight pipeline used about 52% less processing time per second of input."
    },
    {
      title: "Six-class emotion recognition",
      columns: ["Model", "Accuracy", "Weighted F1"],
      rows: [
        ["Baseline", "59.53%", "58.16%"],
        ["Lightweight", "58.12%", "56.75%"]
      ],
      note: "The experiment used an 80/10/10 train, validation and test split with a batch size of 32."
    }
  ],
  challenge: "The lightweight pipeline more than halved processing time, but six-class accuracy fell by 1.41 percentage points. Because the audio and video pipelines changed together, this comparison cannot isolate the effect of either change.",
  stack: {
    Speech: ["WavLM-Large", "MFCCs"],
    Vision: ["ViT", "Torchvision transforms v2"],
    Language: ["KoBERT"]
  }
};
