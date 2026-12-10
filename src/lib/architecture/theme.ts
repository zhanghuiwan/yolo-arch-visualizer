import type { ArchitectureTheme } from "./types";

/** 所有模型默认共用的画布主题；单个模型可通过 ArchitectureGraph.theme 覆盖。 */
export const DEFAULT_ARCHITECTURE_THEME: ArchitectureTheme = {
  canvas: { background: "#fbfcfd", border: "#dce5e9" },
  node: {
    default: {
      fill: "#ffffff",
      stroke: "#d8e1e6",
      selectedStroke: "#246d78",
      textColor: "#213d50",
      mutedTextColor: "#687b89",
      radius: 8,
      showOutput: true,
    },
    kinds: {
      input: { fill: "#f0f4f7", stroke: "#cfdae2", accent: "#6b8495" },
      preprocess: { fill: "#f1f5f7", stroke: "#d2dfe5", accent: "#718b9b" },
      backbone: { fill: "#eaf2f8", stroke: "#c2d4e1", accent: "#507b98" },
      projection: { fill: "#edf5f1", stroke: "#c3dbce", accent: "#538b70" },
      operator: { fill: "#f0f4f5", stroke: "#d2dfe2", accent: "#718c95" },
      position: { fill: "#f2eef8", stroke: "#d4c8e5", accent: "#8c79b4" },
      embedding: { fill: "#f2eef8", stroke: "#d4c8e5", accent: "#8c79b4" },
      transformer: { fill: "#eaf0fa", stroke: "#c4d2ea", accent: "#6685b4" },
      head: { fill: "#f7f1e6", stroke: "#e6d6b6", accent: "#ad8a4c" },
      output: { fill: "#edf5f0", stroke: "#c9dfd2", accent: "#5c9475" },
      training: { fill: "#fbf4e9", stroke: "#e9d7b8", accent: "#b58b58" },
      loss: { fill: "#f8eceb", stroke: "#e7c9c5", accent: "#b66d68" },
    },
  },
  edge: {
    data: { stroke: "#8ea0ad", width: 1.8 },
    position: { stroke: "#8c79b4", width: 1.8, dashArray: "7 5" },
    training: { stroke: "#b58b58", width: 1.8, dashArray: "7 5" },
    auxiliary: { stroke: "#7b9ca6", width: 1.6, dashArray: "3 5" },
  },
};
