// src/types/index.ts

export interface Platform {
  id: string;
  name: string;
  icon: string;
  desc: string;
  tips: string;
}

export interface QualifyItem {
  q: string;
  w: number;
}

export interface Location {
  name: string;
  scope: "local" | "national" | "international";
}

export interface PlatformTactic {
  platform: string;
  searches: string[];
  signal: string;
}

export interface NicheAngle {
  niche: string;
  pain_point: string;
  hook: string;
}

export interface StrategyContent {
  overview: string;
  platform_tactics: PlatformTactic[];
  niche_angles: NicheAngle[];
  location_notes: string;
  weekly_plan: string[];
  error?: boolean;
}

export type TabId = "setup" | "strategy" | "dm" | "qualify";

export type DmTone = "casual" | "direct" | "curious" | "compliment";

export type LocationScope = "local" | "national" | "international";
