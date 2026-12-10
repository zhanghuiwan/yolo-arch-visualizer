# Vision Architecture Visualizer

[中文](#中文) | [English](#english)

## 中文

一个用于理解计算机视觉网络结构的交互式可视化平台。当前包含 YOLOv5、YOLOv8、YOLO11、YOLO26，以及原始 DETR（ResNet-50）。

### 在线地址

https://zhanghuiwan.github.io/yolo-arch-visualizer/

### 当前模型

- **YOLO 系列**：支持多版本与 n/s/m/l/x 规模切换、可拖拽缩放 SVG 画布、模块展开、Tensor Shape、YAML 缩放规则与版本对比。
- **DETR**：展示 ResNet-50 Backbone、单尺度特征投影、Flatten、2D Sine Position Encoding、Transformer Encoder / Decoder、Object Queries、分类与 Box Head；训练视图展示 Hungarian Matching、Criterion 与辅助损失。

### 项目设计

采用统一架构描述与渲染引擎分离的方式：

- `src/lib/architecture/types.ts`：通用 Node / Edge / Tensor / View 类型。
- `src/lib/architecture/models/`：各模型独立的架构定义。
- `src/components/ArchitectureCanvas.tsx`：通用 SVG 架构画布与详情检查器。
- `src/lib/models/registry.ts`：模型系列注册表。
- `public/yolo11-arch/`：保留的原 YOLO 专用可视化引擎和数据。

新增模型时，优先复用通用 ArchitectureGraph 与 ArchitectureCanvas；不要把模型特有逻辑写入公共渲染器。

### 技术栈

- Next.js 16 / React 19 / TypeScript
- 原生 SVG 架构渲染
- GitHub Pages 静态导出

### 本地运行

```bash
npm ci
npm run dev
```

### 检查与构建

```bash
npm run typecheck
npm run build
```

### 数据来源

- YOLO：Ultralytics 官方 YAML 与模块源码。
- DETR：Carion et al., [End-to-End Object Detection with Transformers](https://arxiv.org/abs/2005.12872)；[Facebook Research 官方实现](https://github.com/facebookresearch/detr)。

## English

An interactive visualizer for computer-vision model architectures. Current coverage includes YOLOv5, YOLOv8, YOLO11, YOLO26, and the original DETR with a ResNet-50 backbone.

The project separates model graph definitions from the shared SVG renderer. Each architecture describes nodes, edges, tensor shapes, layouts, and task-specific views. The original YOLO visualizer is retained while DETR uses the shared ArchitectureGraph and ArchitectureCanvas.

```bash
npm ci
npm run dev
npm run typecheck
npm run build
```
