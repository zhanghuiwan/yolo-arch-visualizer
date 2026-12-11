import type { ArchitectureTheme } from "./types";

/**
 * 全站架构图唯一颜色规范。
 * 色值与 YOLO 的节点填充色保持一致，DETR / DEIMv2 按模块语义映射到同一调色板。
 */
export const DEFAULT_ARCHITECTURE_THEME: ArchitectureTheme = {
  canvas: {
    background: "oklch(0.990 0.003 220)",
    border: "oklch(0.752 0.024 220)",
  },
  node: {
    default: {
      fill: "#ffffff",
      stroke: "oklch(0.610 0.034 220)",
      selectedStroke: "oklch(0.410 0.120 232)",
      textColor: "oklch(0.195 0.020 230)",
      mutedTextColor: "oklch(0.455 0.022 230)",
      radius: 8,
      showOutput: true,
    },
    kinds: {
      input: {
        fill: "oklch(0.964 0.006 220)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.560 0.026 220)",
      },
      preprocess: {
        fill: "oklch(0.968 0.018 86)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.470 0.092 82)",
      },
      backbone: {
        fill: "oklch(0.855 0.074 224)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.855 0.074 224)",
      },
      projection: {
        fill: "oklch(0.858 0.070 150)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.858 0.070 150)",
      },
      operator: {
        fill: "oklch(0.964 0.006 220)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.560 0.026 220)",
      },
      position: {
        fill: "oklch(0.872 0.050 306)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.872 0.050 306)",
      },
      transformer: {
        fill: "oklch(0.840 0.064 242)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.840 0.064 242)",
      },
      embedding: {
        fill: "oklch(0.872 0.050 306)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.872 0.050 306)",
      },
      head: {
        fill: "oklch(0.875 0.088 92)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.875 0.088 92)",
      },
      output: {
        fill: "oklch(0.858 0.070 150)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.858 0.070 150)",
      },
      training: {
        fill: "oklch(0.908 0.070 88)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.908 0.070 88)",
      },
      loss: {
        fill: "oklch(0.870 0.090 82)",
        stroke: "oklch(0.752 0.024 220)",
        accent: "oklch(0.870 0.090 82)",
      },
    },
  },
  edge: {
    data: { stroke: "oklch(0.560 0.026 220)", width: 1.8 },
    position: { stroke: "oklch(0.510 0.104 76)", width: 1.8, dashArray: "7 5" },
    training: { stroke: "oklch(0.510 0.104 76)", width: 1.8, dashArray: "7 5" },
    auxiliary: { stroke: "oklch(0.455 0.090 190)", width: 1.6, dashArray: "3 5" },
  },
};
