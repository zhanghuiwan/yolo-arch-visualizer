export type ModelFamilyEntry = {
  id: string;
  shortLabel: string;
  name: string;
  description: string;
  href: string;
  status: "available" | "planned";
  models: string[];
};

export const MODEL_CATALOG: ModelFamilyEntry[] = [
  {
    id: "yolo", shortLabel: "YO", name: "YOLO 系列",
    description: "面向实时目标检测的单阶段网络。支持多版本、多规模切换、模块展开、YAML 参数计算与版本对比。",
    href: "/models/yolo/", status: "available", models: ["YOLOv5", "YOLOv8", "YOLO11", "YOLO26"],
  },
  {
    id: "detr", shortLabel: "DE", name: "DETR 系列",
    description: "从原始 DETR 出发，追踪 CNN 特征、Transformer Encoder–Decoder、Object Queries 与 Hungarian Matching。",
    href: "/models/detr/", status: "available", models: ["DETR · ResNet-50"],
  },
  {
    id: "deimv2", shortLabel: "D2", name: "DEIMv2 系列",
    description: "DINOv3 + STA + Hybrid Encoder + DEIM Transformer，展示多尺度特征融合、Top-K Query Selection 与训练机制。",
    href: "/models/deimv2/", status: "available", models: ["DEIMv2-X", "DINOv3 ViT-S/16+"],
  },
];
