# 项目协作说明

本仓库是计算机视觉网络架构可视化平台，当前仅支持 YOLO 系列和原始 DETR。

## 约束
1. 保留原有 YOLO 渲染器与模型数据，除非明确要求，不要重写 public/yolo11-arch。
2. 新模型使用 ArchitectureGraph 规范并复用通用 ArchitectureCanvas。
3. 模型结构、布局坐标和页面展示逻辑分离。
4. 结构以论文和官方实现为依据，不要为了复用而抹平模型差异。
5. 推理前向与训练监督流程分开建模。
6. 修改后运行 npm run typecheck 与 npm run build。
7. GitHub Pages 使用静态导出，内部页面链接使用 Next Link。
8. 当前范围仅 YOLO 和原始 DETR，不要自行加入 RT-DETR、DEIMv2、DINO 或 SAM。
