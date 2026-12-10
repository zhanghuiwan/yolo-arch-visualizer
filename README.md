# Vision Architecture Visualizer

[中文](#中文) | [English](#english)

## 中文

交互式计算机视觉网络架构可视化平台。当前包含 YOLOv5、YOLOv8、YOLO11、YOLO26，以及原始 DETR（ResNet-50）。

### 在线地址

https://zhanghuiwan.github.io/yolo-arch-visualizer/

### 统一展示体验

所有模型架构图共用统一的画布交互标准：

- 鼠标滚轮以指针位置为锚点缩放；Shift + 滚轮垂直平移。
- 鼠标拖动画布空白区域进行平移，点击模块查看详情。
- 支持缩放滑块、常用缩放比例、适屏和重置。
- 模块选中状态、详情抽屉、图例和工具栏采用统一样式。
- 模块颜色、尺寸、形状、内容、连线颜色和线型均由模型配置控制。

### 当前模型

- **YOLO 系列**：保留多版本与 n/s/m/l/x 规模切换、模块展开、Tensor Shape、YAML 缩放规则与版本对比。画布缩放和平移逻辑已迁移到共享控制器。
- **DETR**：使用通用 SVG 画布和可复用节点/连线/图例/缩放/详情组件，展示 ResNet-50、Transformer Encoder–Decoder、Object Queries、预测头，以及 Hungarian Matching 和 Loss。

### 项目结构

```text
src/
  app/                         页面与路由
  components/
    architecture/               通用架构展示组件
      ArchitectureCanvas.tsx    画布组合组件
      ArchitectureViewport.tsx  画布视口与交互挂载
      ArchitectureNodeCard.tsx  通用节点卡片
      ArchitectureEdge.tsx      通用连线
      ArchitectureLegend.tsx    图例
      ArchitectureZoomControls.tsx 缩放工具栏
      ArchitectureInspector.tsx 模块详情抽屉
    ArchitectureCanvas.tsx      对外统一入口
  lib/architecture/
    types.ts                    架构图、节点、连线、主题类型
    theme.ts                    默认主题
    models/                     各模型的独立架构数据
  types/                        全局类型声明
public/
  shared/
    architecture-viewport.js    YOLO 与 React 架构页共用的视口交互引擎
  yolo11-arch/                   原 YOLO 专用模型数据与渲染器
```

### 新增模型

1. 在 `src/lib/architecture/models/` 新建模型 Graph 数据。
2. 用 `ArchitectureGraph` 描述节点、连线、布局、视图和可选主题。
3. 使用 `ArchitectureNode.visual` 覆盖节点颜色、形状、圆角、徽标和展示变体。
4. 在页面中复用 `ArchitectureCanvas`，不要为新模型另写缩放、拖动、节点卡片或详情抽屉。
5. 特殊内容优先扩展可复用组件的配置或插槽，不要把模型专属判断塞进通用视口控制器。

### 本地运行与检查

```bash
npm ci
npm run dev
npm run typecheck
npm run build
```

### 数据来源

- YOLO：Ultralytics 官方 YAML 与模块源码。
- DETR：Carion et al., [End-to-End Object Detection with Transformers](https://arxiv.org/abs/2005.12872)；[Facebook Research 官方实现](https://github.com/facebookresearch/detr)。

## English

An interactive visualizer for computer-vision model architectures. Current coverage includes YOLOv5, YOLOv8, YOLO11, YOLO26, and the original DETR with a ResNet-50 backbone.

All architecture pages share the same viewport interaction engine for pointer-anchored wheel zoom, drag-to-pan, fit/reset controls, and click-to-inspect. Reusable React components render node cards, edges, legends, zoom controls, and inspectors. Model-specific colors, dimensions, shapes, and content are supplied through graph data and theme overrides.

```bash
npm ci
npm run dev
npm run typecheck
npm run build
```
