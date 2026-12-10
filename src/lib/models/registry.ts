export type ModelFamilyEntry={id:string;shortLabel:string;name:string;description:string;href:string;status:"available"|"planned";models:string[]};
export const MODEL_CATALOG:ModelFamilyEntry[]=[
{id:"yolo",shortLabel:"YO",name:"YOLO 系列",description:"面向实时目标检测的单阶段网络。保留现有多版本、多规模、模块展开和 YAML 参数计算能力。",href:"/models/yolo/",status:"available",models:["YOLOv5","YOLOv8","YOLO11","YOLO26"]},
{id:"detr",shortLabel:"DE",name:"DETR 系列",description:"从原始 DETR 开始，展示 CNN 特征提取、Transformer Encoder–Decoder、Object Queries、集合预测与 Hungarian Matching。",href:"/models/detr/",status:"available",models:["DETR"]}
];