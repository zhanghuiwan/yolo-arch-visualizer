# 项目协作说明

## 项目定位
计算机视觉网络架构可视化平台。当前支持 YOLOv5、YOLOv8、YOLO11、YOLO26 和原始 DETR。

## 核心架构原则
1. 所有模型页面必须使用统一的架构展示体验，不允许每个模型各自实现一套缩放、平移、工具栏和详情交互。
2. 共享视口交互引擎位于 `public/shared/architecture-viewport.js`。YOLO 旧渲染器和 React 架构画布必须共用它。
3. React 模型页复用 `src/components/architecture/` 中的 ArchitectureViewport、ArchitectureNodeCard、ArchitectureEdge、ArchitectureLegend、ArchitectureZoomControls、ArchitectureInspector 和 ArchitectureCanvas。
4. `src/components/ArchitectureCanvas.tsx` 是统一对外入口；模型页面只传入 ArchitectureGraph，不复制画布交互代码。
5. 节点颜色、尺寸、形状、圆角、徽标、内容和连线样式应通过 ArchitectureGraph / ArchitectureTheme 配置，不要硬编码模型专属样式到公共组件。
6. 模型结构数据、布局、视觉主题和渲染组件分离。
7. 推理前向与训练监督流程分开建模。
8. 结构以论文、官方代码和配置为依据，并提供来源链接。

## YOLO 兼容约束
- 保留 `public/yolo11-arch/` 中原有版本数据、YAML 缩放计算、模块展开、版本对比和详情内容。
- 不要重写或删除 YOLO 的模型数据和专属业务逻辑。
- YOLO 页面缩放/平移事件必须委托给共享 ArchitectureViewportController，不得恢复独立 pointer/wheel 实现。

## 新增模型流程
1. 在 `src/lib/architecture/models/` 新建 Graph。
2. 使用 `ArchitectureGraph` 描述 nodes、edges、layout、views 和可选 theme。
3. 用 `ArchitectureNode.visual` 和 `ArchitectureTheme` 覆盖颜色、形状、尺寸表现、圆角、徽标及边线。
4. 创建页面并复用统一 `ArchitectureCanvas`。
5. 特殊模块优先扩展可复用展示组件，而不是新建一套 Canvas。
6. 检查节点/连线引用、布局覆盖和视图节点集合。
7. 执行 `npm run typecheck` 和 `npm run build`。

## 当前模型范围
当前阶段只维护 YOLO 系列和原始 DETR。不要自行加入 RT-DETR、DEIMv2、DINO、SAM 或其他模型系列。
