/**
 * Slider - 滑块组件（现代化 HTML 版本）
 * 
 * 职责：
 * 1. 创建 HTML 滑块控件
 * 2. 处理交互
 * 3. 双向绑定状态
 * 
 * 设计：
 * - 使用 HTML 替代 SVG，更清晰的布局
 * - 更好的用户体验
 * - 更容易样式化
 */
export function Slider(scene, label, key, min, max, containerSelector = "#controls") {
  const container = d3.select(containerSelector);
  
  // 创建控件组
  const controlGroup = container.append("div")
    .attr("class", "control-group");
  
  // 标签
  controlGroup.append("div")
    .attr("class", "control-label")
    .html(`<strong>${label}</strong>`);
  
  // 滑块容器
  const sliderContainer = controlGroup.append("div")
    .attr("class", "slider-container");
  
  // 创建 SVG 滑块（更精细的控制）
  const sliderWidth = 400;
  const sliderHeight = 40;  // 增加高度，给滑块更多空间
  const trackY = sliderHeight / 2;  // 轨道在中间
  
  const sliderSvg = sliderContainer.append("svg")
    .attr("width", sliderWidth)
    .attr("height", sliderHeight)
    .style("flex", "1")
    .style("cursor", "pointer")
    .style("overflow", "visible");  // 允许阴影溢出
  
  const scale = d3.scaleLinear().domain([min, max]).range([0, sliderWidth]);
  
  // 轨道背景（加粗，更容易点击）
  const trackBg = sliderSvg.append("rect")
    .attr("x", 0)
    .attr("y", trackY - 4)
    .attr("width", sliderWidth)
    .attr("height", 8)
    .attr("rx", 4)
    .attr("fill", "#e2e8f0");
  
  // 活动轨道（从起点到滑块）
  const activeTrack = sliderSvg.append("rect")
    .attr("x", 0)
    .attr("y", trackY - 4)
    .attr("height", 8)
    .attr("rx", 4)
    .attr("fill", "#667eea");
  
  // 滑块组（分层：hit area + 可见圆点）
  const knobGroup = sliderSvg.append("g");
  
  // 1. 大的透明点击区域（半径 24px，直径 48px）
  const hitArea = knobGroup.append("circle")
    .attr("r", 24)
    .attr("cy", trackY)
    .attr("fill", "transparent")
    .attr("stroke", "none")
    .style("cursor", "grab");
  
  // 2. 可见的滑块圆点（半径 14px）
  const knob = knobGroup.append("circle")
    .attr("r", 14)
    .attr("cy", trackY)
    .attr("fill", "#667eea")
    .attr("stroke", "white")
    .attr("stroke-width", 3)
    .style("pointer-events", "none")  // 不接收事件，让 hitArea 处理
    .style("filter", "drop-shadow(0 3px 6px rgba(102, 126, 234, 0.4))");
  
  // 数值显示
  const valueDisplay = sliderContainer.append("div")
    .attr("class", "slider-value");
  
  /**
   * 更新滑块位置
   */
  function updatePosition(value) {
    const x = scale(value);
    knobGroup.attr("transform", `translate(${x}, 0)`);
    activeTrack.attr("width", x);
    valueDisplay.text(value.toFixed(2));
  }
  
  /**
   * 重绘
   */
  function redraw() {
    updatePosition(scene.getState(key));
  }
  
  /**
   * 处理拖拽（优化性能）
   * - 直接更新 UI，不等待全局重绘
   * - setState 会通过 RAF 批量处理
   */
  function handleDrag(event) {
    const [x] = d3.pointer(event, sliderSvg.node());
    const value = Math.max(min, Math.min(max, scale.invert(x)));
    
    // 立即更新 UI（无延迟）
    updatePosition(value);
    
    // 更新状态（会触发函数重绘，已通过 RAF 优化）
    scene.setState(key, value);
  }
  
  // Hover 效果
  hitArea
    .on("mouseenter", () => {
      if (!hitArea.classed("dragging")) {
        knob.transition().duration(150)
          .attr("r", 16)
          .style("filter", "drop-shadow(0 4px 8px rgba(102, 126, 234, 0.5))");
      }
    })
    .on("mouseleave", () => {
      if (!hitArea.classed("dragging")) {
        knob.transition().duration(150)
          .attr("r", 14)
          .style("filter", "drop-shadow(0 3px 6px rgba(102, 126, 234, 0.4))");
      }
    });
  
  // 绑定拖拽到 hitArea（大的透明区域）
  hitArea.call(
    d3.drag()
      .on("start", () => {
        hitArea.classed("dragging", true);
        hitArea.style("cursor", "grabbing");
        // 拖拽时变大
        knob.transition().duration(100)
          .attr("r", 17)
          .style("filter", "drop-shadow(0 4px 10px rgba(102, 126, 234, 0.6))");
      })
      .on("drag", handleDrag)
      .on("end", () => {
        hitArea.classed("dragging", false);
        hitArea.style("cursor", "grab");
        // 恢复原始大小
        knob.transition().duration(150)
          .attr("r", 14)
          .style("filter", "drop-shadow(0 3px 6px rgba(102, 126, 234, 0.4))");
      })
  );
  
  // 点击轨道跳转（点击任何地方都可以）
  sliderSvg.on("click", function(event) {
    // 如果是点击 hitArea 或 knob，不处理（由拖拽处理）
    if (event.target === hitArea.node() || event.target === knob.node()) {
      return;
    }
    handleDrag(event);
  });
  
  // 订阅状态变化
  scene.subscribe(redraw);
  
  // 初始绘制
  redraw();
}

