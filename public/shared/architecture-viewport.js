(function attachArchitectureViewport(global) {
  "use strict";
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  class ArchitectureViewportController {
    constructor(options) {
      this.options = options;
      this.viewport = options.viewport;
      this.canvas = options.canvas;
      this.minZoom = options.minZoom ?? 0.01;
      this.maxZoom = options.maxZoom ?? 2.2;
      this.interactiveSelector = options.interactiveSelector || ".node-hit, .unit-card, [data-no-pan], button, input, a";
      this.pan = null;
      this.suppressClick = false;
      this.destroyed = false;
      this.hasFit = options.fitOnMount === false;
      this.wasUnavailable = false;
      this.handleWheel = this.handleWheel.bind(this);
      this.handlePointerDown = this.handlePointerDown.bind(this);
      this.handlePointerMove = this.handlePointerMove.bind(this);
      this.handlePointerEnd = this.handlePointerEnd.bind(this);
      this.handleKeyDown = this.handleKeyDown.bind(this);
      this.handleRefresh = this.handleRefresh.bind(this);
      this.handleVisibilityChange = this.handleVisibilityChange.bind(this);
      this.viewport.addEventListener("wheel", this.handleWheel, { passive: false });
      this.viewport.addEventListener("pointerdown", this.handlePointerDown);
      this.viewport.addEventListener("keydown", this.handleKeyDown);
      global.addEventListener("pointermove", this.handlePointerMove);
      global.addEventListener("pointerup", this.handlePointerEnd);
      global.addEventListener("pointercancel", this.handlePointerEnd);
      global.addEventListener("resize", this.handleRefresh, { passive: true });
      global.addEventListener("pageshow", this.handleRefresh);
      global.document.addEventListener("visibilitychange", this.handleVisibilityChange);
      this.resizeObserver = typeof global.ResizeObserver === "function"
        ? new global.ResizeObserver(this.handleRefresh)
        : null;
      this.resizeObserver?.observe(this.viewport);
      this.refresh();
    }

    handleRefresh() {
      this.refresh();
    }

    handleVisibilityChange() {
      if (global.document.visibilityState !== "hidden") this.refresh();
    }

    refresh() {
      if (this.destroyed || !this.viewport) return;
      const width = this.viewport.clientWidth;
      const height = this.viewport.clientHeight;
      if (width <= 0 || height <= 0) {
        this.wasUnavailable = true;
        return;
      }
      const shouldFit = this.options.fitOnMount !== false && (!this.hasFit || this.wasUnavailable);
      this.wasUnavailable = false;
      if (shouldFit) this.fit();
      else this.apply();
    }

    readView() {
      return this.options.getView?.() || this.view || { zoom: 0.45, panX: 0, panY: 0 };
    }

    readSize() {
      return this.options.getCanvasSize?.() || { width: 1, height: 1 };
    }

    commit(next, notifyZoom = true) {
      const previous = this.readView();
      const view = {
        zoom: clamp(Number(next.zoom ?? previous.zoom), this.minZoom, this.maxZoom),
        panX: Number(next.panX ?? previous.panX),
        panY: Number(next.panY ?? previous.panY),
      };
      this.view = view;
      this.options.setView?.(view);
      this.apply();
      if (notifyZoom && Math.abs(previous.zoom - view.zoom) > 0.0001) this.options.onZoomChange?.(view);
      return view;
    }

    apply() {
      if (this.destroyed || !this.canvas) return;
      const view = this.readView();
      const size = this.readSize();
      this.canvas.setAttribute("width", String(Math.max(1, Math.round(size.width * view.zoom))));
      this.canvas.setAttribute("height", String(Math.max(1, Math.round(size.height * view.zoom))));
      this.canvas.style.transformOrigin = "0 0";
      this.canvas.style.transform = `translate(${Math.round(view.panX)}px, ${Math.round(view.panY)}px)`;
    }

    zoomTo(value, resetPan = false) {
      const rect = this.viewport.getBoundingClientRect();
      const view = this.readView();
      if (resetPan) return this.commit({ zoom: value, panX: 0, panY: 0 });
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const canvasX = (cx - view.panX) / view.zoom;
      const canvasY = (cy - view.panY) / view.zoom;
      const zoom = clamp(value, this.minZoom, this.maxZoom);
      return this.commit({ zoom, panX: cx - canvasX * zoom, panY: cy - canvasY * zoom });
    }

    zoomAt(value, clientX, clientY) {
      const rect = this.viewport.getBoundingClientRect();
      const view = this.readView();
      const x = (clientX ?? rect.left + rect.width / 2) - rect.left;
      const y = (clientY ?? rect.top + rect.height / 2) - rect.top;
      const canvasX = (x - view.panX) / view.zoom;
      const canvasY = (y - view.panY) / view.zoom;
      const zoom = clamp(value, this.minZoom, this.maxZoom);
      return this.commit({ zoom, panX: x - canvasX * zoom, panY: y - canvasY * zoom });
    }

    panBy(dx, dy) {
      const view = this.readView();
      return this.commit({ panX: view.panX + dx, panY: view.panY + dy }, false);
    }

    fit(padding = 32, maxZoom = 1.2) {
      const size = this.readSize();
      const viewportWidth = this.viewport.clientWidth;
      const viewportHeight = this.viewport.clientHeight;
      if (viewportWidth <= 0 || viewportHeight <= 0) {
        this.wasUnavailable = true;
        return this.readView();
      }
      const width = Math.max(1, viewportWidth - padding);
      const height = Math.max(1, viewportHeight - padding);
      const zoom = clamp(Math.min(maxZoom, width / size.width, height / size.height), this.minZoom, this.maxZoom);
      this.hasFit = true;
      this.wasUnavailable = false;
      return this.commit({
        zoom,
        panX: Math.max(0, (viewportWidth - size.width * zoom) / 2),
        panY: Math.max(0, (viewportHeight - size.height * zoom) / 2),
      });
    }

    reset(zoom = 0.45) { return this.zoomTo(zoom, true); }
    consumeClickSuppression() {
      const value = this.suppressClick;
      this.suppressClick = false;
      return value;
    }
    isInteractiveTarget(target) { return Boolean(target?.closest?.(this.interactiveSelector)); }

    handleWheel(event) {
      event.preventDefault();
      if (event.shiftKey) {
        this.panBy(0, -event.deltaY);
        return;
      }
      const view = this.readView();
      this.zoomAt(view.zoom * Math.exp(-event.deltaY * 0.0015), event.clientX, event.clientY);
    }

    handlePointerDown(event) {
      if (event.button !== 0 || this.isInteractiveTarget(event.target)) return;
      const view = this.readView();
      this.pan = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, panX: view.panX, panY: view.panY, moved: false };
      this.viewport.classList.add("is-panning");
      event.preventDefault();
    }

    handlePointerMove(event) {
      if (!this.pan || this.pan.pointerId !== event.pointerId) return;
      const dx = event.clientX - this.pan.startX;
      const dy = event.clientY - this.pan.startY;
      if (Math.abs(dx) + Math.abs(dy) > 4) this.pan.moved = true;
      this.commit({ panX: this.pan.panX + dx, panY: this.pan.panY + dy }, false);
      if (this.pan.moved) event.preventDefault();
    }

    handlePointerEnd(event) {
      if (!this.pan || (event?.pointerId != null && this.pan.pointerId !== event.pointerId)) return;
      const moved = this.pan.moved;
      this.pan = null;
      this.viewport.classList.remove("is-panning");
      this.suppressClick = moved;
      this.options.onPanEnd?.(moved);
      if (moved) global.setTimeout(() => { this.suppressClick = false; }, 0);
    }

    handleKeyDown(event) {
      if (this.isInteractiveTarget(event.target)) return;
      if (event.key === "0") { event.preventDefault(); this.reset(0.45); }
      else if (event.key === "f" || event.key === "F") { event.preventDefault(); this.fit(); }
      else if (event.key === "+" || event.key === "=") { event.preventDefault(); this.zoomTo(this.readView().zoom + 0.12); }
      else if (event.key === "-") { event.preventDefault(); this.zoomTo(this.readView().zoom - 0.12); }
    }

    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      this.viewport.removeEventListener("wheel", this.handleWheel);
      this.viewport.removeEventListener("pointerdown", this.handlePointerDown);
      this.viewport.removeEventListener("keydown", this.handleKeyDown);
      global.removeEventListener("pointermove", this.handlePointerMove);
      global.removeEventListener("pointerup", this.handlePointerEnd);
      global.removeEventListener("pointercancel", this.handlePointerEnd);
      global.removeEventListener("resize", this.handleRefresh);
      global.removeEventListener("pageshow", this.handleRefresh);
      global.document.removeEventListener("visibilitychange", this.handleVisibilityChange);
      this.resizeObserver?.disconnect();
      this.viewport.classList.remove("is-panning");
    }
  }

  global.ArchitectureViewport = { create: (options) => new ArchitectureViewportController(options) };
})(window);
