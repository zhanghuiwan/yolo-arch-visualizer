# 项目协作说明

## 项目定位
计算机视觉网络架构可视化平台。当前包含 YOLO 系列、原始 DETR 和 DEIMv2-X。

## 全站设计原则
1. 首页、YOLO、DETR、DEIMv2 必须使用统一设计语言：颜色、字体、导航、页面宽度、标题区、指标条、章节标题、卡片、边框、圆角、阴影和间距。
2. 所有模型页复用 `ModelNav`、`ModelPageHeader`、`ModelMetricStrip`、`ModelSectionHeading`。
3. 所有架构图复用 `ArchitectureCanvas`、`ArchitectureViewport`、`ArchitectureNodeCard`、`ArchitectureEdge`、`ArchitectureLegend`、`ArchitectureZoomControls` 和 `ArchitectureInspector`。
4. 不允许为单个模型单独实现一套缩放、平移、节点点击、详情抽屉或图例组件。
5. 节点颜色、尺寸、形状、圆角、徽标、内容和连线样式由 ArchitectureGraph / ArchitectureTheme 配置，不要硬编码模型专属样式到公共组件。
6. 模型结构数据、布局、视觉主题和渲染组件分离。

## 画布交互
1. `public/shared/architecture-viewport.js` 是 YOLO 与 React 架构页共用的视口交互控制器。
2. 共享控制器负责缩放、拖动、适屏、重置、ResizeObserver、页面可见性恢复和拖动点击冲突处理。
3. React 画布通过 `ArchitectureViewport` 挂载控制器。
4. YOLO 的 `public/yolo11-arch/app.js` 必须通过 `window.YoloArchitectureApp.mount()/unmount()` 管理生命周期。
5. Next.js 路由切换后必须可以重新初始化 YOLO，不依赖刷新页面。
6. 共享控制器销毁时必须移除全局监听器并断开 ResizeObserver；YOLO 页面销毁时必须 abort 文档/窗口事件监听。

## 模型架构原则
- YOLO：保留 `public/yolo11-arch/` 中原有版本数据、YAML 缩放计算、模块展开、版本对比和详情内容。
- DETR：按原始论文和官方实现表达单尺度 ResNet-50、Transformer Encoder–Decoder、Object Queries、Hungarian Matching。
- DEIMv2：以官方 DEIMv2-X DINOv3 配置与代码为准，保留 DINOv3 + STA 双分支、F3/F4/F5、Hybrid Encoder、Top-K Query Selection、DEIM Decoder、DN Query 和 DEIMCriterion。
- DEIMv2 Backbone 的三个融合输出标记为 F3/F4/F5，不得错误添加 N3。
- 推理与训练分开建模；训练视图可包含 DN Query、Matcher、Loss，推理视图不应显示训练专用节点。
- Shape、Query 数量和模型配置必须对应注明的官方配置，不能混用不同模型规模或输入尺寸。

## 新增模型流程
1. 在 `src/lib/architecture/models/` 新建 Graph。
2. 使用 `ArchitectureGraph` 描述 nodes、edges、layout、views 和 defaultSelection。
3. 用 `ArchitectureNode.visual` 与 `ArchitectureTheme` 配置模型差异。
4. 页面复用统一页面组件与 `ArchitectureCanvas`。
5. 检查节点/连线引用、布局覆盖、视图节点集合和默认选中节点。
6. 执行 `npm run typecheck` 和 `npm run build`。

## 当前范围
当前维护 YOLO、DETR 和 DEIMv2。不要自行加入 RT-DETR、DINO 独立检测器、SAM 或其他模型系列，除非用户明确要求。
