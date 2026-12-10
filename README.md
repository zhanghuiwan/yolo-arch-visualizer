# Vision Architecture Visualizer

[中文](#中文) | [English](#english)

## 中文

交互式计算机视觉网络架构可视化平台。当前包含 YOLOv5 / YOLOv8 / YOLO11 / YOLO26、原始 DETR（ResNet-50）和 DEIMv2-X（DINOv3）。

### 在线地址

https://zhanghuiwan.github.io/yolo-arch-visualizer/

### 模型页面

- **YOLO**：多版本、多规模切换，模块展开、YAML 参数计算、版本对比。
- **DETR**：原始 DETR 的 ResNet-50、Transformer Encoder–Decoder、Object Queries、Hungarian Matching。
- **DEIMv2**：官方 DEIMv2-X DINOv3 分支，包含 DINOv3 + STA、F3/F4/F5、Hybrid Encoder、Top-K Query Selection、DEIM Decoder、DN Query 与训练损失。

### 统一展示规范

三个模型页面和首页使用统一设计语言：

- 统一导航、页面标题、摘要指标、章节标题、卡片、颜色、圆角、边框、间距和字体。
- 统一画布缩放、拖动、适屏、重置和节点点击交互。
- 统一节点卡片、连线、图例、缩放工具栏和详情抽屉。
- 模型结构、Tensor Shape、布局和主题配置彼此分离；不同模型保留各自真实结构。

### 项目结构

```text
src/
  app/
    page.tsx                    首页
    models/
      yolo/                     YOLO 页面
      detr/                     DETR 页面
      deimv2/                   DEIMv2 页面
  components/
    architecture/               通用架构展示组件
      ArchitectureCanvas.tsx    画布组合
      ArchitectureViewport.tsx  画布视口
      ArchitectureNodeCard.tsx  节点卡片
      ArchitectureEdge.tsx      连线
      ArchitectureLegend.tsx    图例
      ArchitectureZoomControls.tsx 缩放工具栏
      ArchitectureInspector.tsx 模块详情
    ModelPageHeader.tsx         统一模型页头
    ModelMetricStrip.tsx        统一指标条
    ModelSectionHeading.tsx     统一章节标题
    ModelNav.tsx                统一导航
  lib/
    architecture/
      types.ts                  Graph / Node / Edge / Theme 类型
      theme.ts                  全站默认架构主题
      models/
        detr.ts                 DETR 架构数据
        deimv2.ts               DEIMv2-X 架构数据
    models/registry.ts          首页模型目录
  types/
    architecture-viewport.d.ts  共享视口控制器类型
public/
  shared/
    architecture-viewport.js    统一画布交互引擎
  yolo11-arch/
    app.js                      YOLO 专用结构渲染与交互
    versions.js                 YOLO 版本数据
```

### 新增模型

1. 在 `src/lib/architecture/models/` 创建模型 Graph 数据。
2. 使用 `ArchitectureGraph` 描述 nodes、edges、layout、views 和 defaultSelection。
3. 使用 `ArchitectureNode.visual` / `ArchitectureGraph.theme` 配置节点颜色、形状、尺寸表现和连线样式。
4. 在 `src/app/models/<model>/` 新建页面，复用 `ModelNav`、`ModelPageHeader`、`ModelMetricStrip`、`ModelSectionHeading` 和 `ArchitectureCanvas`。
5. 不要为新模型另写画布缩放、拖动、节点卡片、连线或详情抽屉。

### DEIMv2 结构依据

DEIMv2 页面以官方 `deimv2_dinov3_x_coco.yml` 为基准，输入示例为 640×640。架构图将 DINOv3 中间层特征与 STA 输出融合后标记为 F3/F4/F5；Hybrid Encoder 再输出 P3/P4/P5。训练视图单独展示 DN Query、Hungarian Matcher 和 DEIMCriterion。

官方来源：
- [DEIMv2 官方仓库](https://github.com/Intellindust-AI-Lab/DEIMv2)
- [DEIMv2-X 配置](https://github.com/Intellindust-AI-Lab/DEIMv2/blob/main/configs/deimv2/deimv2_dinov3_x_coco.yml)
- [DINOv3 + STA](https://github.com/Intellindust-AI-Lab/DEIMv2/blob/main/engine/backbone/dinov3_adapter.py)
- [Hybrid Encoder](https://github.com/Intellindust-AI-Lab/DEIMv2/blob/main/engine/deim/hybrid_encoder.py)
- [DEIM Decoder](https://github.com/Intellindust-AI-Lab/DEIMv2/blob/main/engine/deim/deim_decoder.py)

### 本地运行与检查

```bash
npm ci
npm run dev
npm run typecheck
npm run build
```

## English

An interactive visualizer for computer-vision model architectures. It currently covers the YOLO family, the original DETR with ResNet-50, and DEIMv2-X with its DINOv3 backbone.

All pages share one visual system and reusable architecture components. The shared viewport supports pointer-anchored wheel zoom, drag-to-pan, fit/reset, and click-to-inspect. Model graph data, layouts, and visual themes remain independent from the renderer.

```bash
npm ci
npm run dev
npm run typecheck
npm run build
```
