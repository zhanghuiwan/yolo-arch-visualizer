import type { ArchitectureTheme } from "./types";

/** 统一采用 YOLO 页面现有的蓝灰、青绿、暖黄配色作为全站架构图基准。 */
export const DEFAULT_ARCHITECTURE_THEME: ArchitectureTheme = {
  canvas: { background: "oklch(0.990 0.003 220)", border: "oklch(0.752 0.024 220)" },
  node: {
    default: {
      fill: "#ffffff", stroke: "oklch(0.752 0.024 220)", selectedStroke: "oklch(0.410 0.120 232)",
      textColor: "oklch(0.195 0.020 230)", mutedTextColor: "oklch(0.455 0.022 230)",
      radius: 8, showOutput: true,
    },
    kinds: {
      input: { fill: "oklch(0.964 0.006 220)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.560 0.026 220)" },
      preprocess: { fill: "oklch(0.968 0.018 86)", stroke: "oklch(0.858 0.070 150)", accent: "oklch(0.470 0.092 82)" },
      backbone: { fill: "oklch(0.855 0.074 224)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.330 0.088 228)" },
      projection: { fill: "oklch(0.858 0.070 150)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.330 0.088 150)" },
      operator: { fill: "oklch(0.964 0.006 220)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.560 0.026 220)" },
      position: { fill: "oklch(0.872 0.050 306)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.410 0.120 306)" },
      embedding: { fill: "oklch(0.872 0.050 306)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.410 0.120 306)" },
      transformer: { fill: "oklch(0.840 0.064 242)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.330 0.088 228)" },
      head: { fill: "oklch(0.875 0.088 92)", stroke: "oklch(0.858 0.070 150)", accent: "oklch(0.470 0.092 82)" },
      output: { fill: "oklch(0.858 0.070 150)", stroke: "oklch(0.752 0.024 220)", accent: "oklch(0.330 0.088 150)" },
      training: { fill: "oklch(0.968 0.018 86)", stroke: "oklch(0.858 0.070 150)", accent: "oklch(0.470 0.092 82)" },
      loss: { fill: "oklch(0.930 0.060 82)", stroke: "oklch(0.858 0.070 150)", accent: "oklch(0.470 0.092 82)" },
    },
  },
  edge: {
    data: { stroke: "oklch(0.560 0.026 220)", width: 1.8 },
    position: { stroke: "oklch(0.470 0.092 82)", width: 1.8, dashArray: "7 5" },
    training: { stroke: "oklch(0.470 0.092 82)", width: 1.8, dashArray: "7 5" },
    auxiliary: { stroke: "oklch(0.455 0.090 190)", width: 1.6, dashArray: "3 5" },
  },
};
