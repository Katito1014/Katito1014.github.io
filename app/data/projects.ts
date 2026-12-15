import { koreanEmotion } from "./koreanEmotion";
import { conflict } from "./conflict";

export type ResearchFigure = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Comparison = {
  metric: string;
  unit: string;
  baseline: { method: string; value: number };
  proposed: { method: string; value: number };
};

type Prediction = { name: string; prediction: string };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  cvSummary?: string;
  thumbnail?: Omit<ResearchFigure, "caption">;
  subtitle?: string;
  problem?: string;
  example?: [Prediction, Prediction, Prediction];
  evaluation?: {
    protocol: string;
    title: string;
    caption: string;
    gains: { dataset: string; points: number }[];
    ablation?: {
      caption: string;
      rows: [string, number, number][];
      reference: { citation: string; title: string; url: string };
      finding: string;
    };
    caseStudy?: {
      title: string;
      photo: { src: string; alt: string; width: number; height: number };
      observation: string;
      factors: [string, number][];
      baseline: string;
      proposed: string;
      truth: string;
      finding: string;
    };
    pending: string[];
  };
  tags: string[];
  organization?: string;
  period?: string;
  role?: string;
  contributionTitle?: string;
  benchmarks?: {
    title: string;
    columns: [string, string, string];
    rows: [string, string, string][];
    note: string;
  }[];
  stack?: Record<string, string[]>;
  question: string;
  context: string;
  challenge: string;
  contributions?: { title: string; description: string }[];
  pipeline?: string[];
  decisions?: { choice: string; motivation: string }[];
  figures?: ResearchFigure[];
  equations?: { expression: string; description: string }[];
  results?: Comparison[];
};

export const projects: Project[] = [conflict, koreanEmotion];
