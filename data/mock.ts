export type FishMotionConfig = {
  speed: number;
  horizontalRange: number;
  verticalRange: number;
  depthRange: number;
};

export type SceneTuning = {
  bubbleCount: number;
  shimmerStrength: number;
  filterScumSeconds: number;
};

export const sceneTuning: SceneTuning = {
  bubbleCount: 55,
  shimmerStrength: 0.2,
  filterScumSeconds: 10,
};

export const orangeFishMotion: FishMotionConfig = {
  speed: 0.45,
  horizontalRange: 2.2,
  verticalRange: 0.6,
  depthRange: 0.8,
};

export const blueFishMotion: FishMotionConfig = {
  speed: 0.35,
  horizontalRange: 2.8,
  verticalRange: 0.8,
  depthRange: 1.2,
};

export const pebblePalette = [
  "#B79A74",
  "#C5A77F",
  "#A68A69",
  "#D3B694",
  "#987D5A",
];
