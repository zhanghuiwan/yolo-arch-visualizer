# 通用网络架构描述规范

项目采用模型数据、视觉主题、通用展示组件和视口交互引擎分离的方式组织网络结构。

## 目录职责
- `src/lib/architecture/types.ts`：Node、Edge、Tensor、Layout、View、Theme、defaultSelection 类型。
- `src/lib/architecture/theme.ts`：全站统一的 YOLO 蓝灰 / 青绿 / 暖黄配色基准。
- `src/lib/architecture/models/`：各模型独立的架构数据。
- `src/components/architecture/`：可复用的画布、节点、连线、图例、缩放工具栏和详情抽屉。
- `src/components/ModelPageHeader.tsx`：统一模型页头。
- `src/components/ModelMetricStrip.tsx`：统一模型指标摘要。
- `src/components/ModelSectionHeading.tsx`：统一架构章节标题。
- `public/shared/architecture-viewport.js`：统一缩放、平移、适屏、重置、ResizeObserver 和页面可见性恢复。YOLO 与 React 模型页共用。
- `public/yolo11-arch/`：保留 YOLO 版本数据和专用结构生成/解释逻辑。

## ArchitectureGraph
- **Node**：算子、模块、阶段或训练组件，包含标题、说明、输入输出 Shape、参数、来源链接和可选 visual 覆盖。
- **Edge**：节点间的数据、位置编码或训练监督关系，可配置方向锚点、颜色、宽度、虚线和透明度。
- **Layout**：节点在画布上的 x/y/width/height，与模型语义分离。
- **View**：同一模型的不同视角，例如前向推理、训练与匹配。
- **Theme**：画布背景、默认节点样式、按节点类型覆盖的颜色，以及不同连线类型的样式。
- **defaultSelection**：进入不同视图时默认选中的节点 ID。

## 可复用展示组件
- `ArchitectureCanvas`：组合模式切换、画布、工具栏和详情抽屉。
- `ArchitectureViewport`：挂载共享视口控制器，提供滚轮缩放、拖动平移、适屏和重置。
- `ArchitectureNodeCard`：标准、紧凑、阶段和堆叠节点卡片；支持圆角矩形、矩形和胶囊形。
- `ArchitectureEdge`：通用贝塞尔连线、方向箭头和标签。
- `ArchitectureLegend`：按模型主题显示节点图例。
- `ArchitectureZoomControls`：统一缩放滑块、预设比例、适屏和重置。
- `ArchitectureInspector`：统一模块详情抽屉，展示输入输出 Tensor、参数、结构说明和源码链接。

## 当前模型结构约束
- YOLO：保留原有多版本、多规模、YAML 计算、模块展开与版本对比。
- DETR：原始 DETR 单尺度 ResNet-50 + Transformer Encoder–Decoder + Object Queries + Hungarian Matching。
- DEIMv2-X：DINOv3 ViT-S/16+ 中间层 [5,8,11] 与 STA 空间分支融合，输出 F3/F4/F5；Hybrid Encoder 只对 P5 使用一层 Transformer Encoder，再执行 sum-fusion FPN/PAN；多尺度 Memory Top-K 选择 300 个 Query；六层 DEIM Decoder。
- DEIMv2 训练视图额外展示 GT、DN Query、Hungarian Matcher、DEIMCriterion。DN Query 数量取决于 batch 内 GT 数，不能简单标注成固定 100 条。

## 新增模型
1. 在 `src/lib/architecture/models/` 创建模型定义。
2. 使用 `ArchitectureGraph` 描述节点、连接、布局和视图。
3. 为节点补充输入输出 Shape、重复次数、参数和解释。
4. 按需设置 `ArchitectureGraph.theme` 或 `ArchitectureNode.visual`。
5. 页面复用统一页面组件和 `ArchitectureCanvas`。
6. 检查 Edge 引用、Layout 覆盖、View 节点集合和默认选中节点。
7. 执行 typecheck 与 build。

## 约束
- 模型定义不直接生成 SVG，也不依赖 React。
- 通用渲染组件不应包含 YOLO、DETR、DEIMv2 等模型专属判断。
- 所有模型必须共享同一套视口交互控制器。
- 同名模块不代表实现完全相同，必须保留模型特有差异。
- 重复层可折叠显示，但必须说明重复次数和单层内部结构。
- 推理前向与训练监督流程分开建模。
- 数据来源优先使用论文、官方代码和官方配置，并提供链接。
