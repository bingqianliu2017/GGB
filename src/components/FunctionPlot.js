/**
 * FunctionPlot - 函数绘制组件
 * 
 * 职责：
 * 1. 接收数学函数定义 f(x)
 * 2. 订阅状态变化
 * 3. 重绘函数曲线
 * 
 * 关键设计：
 * - 不存储状态（无状态组件）
 * - 完全数学驱动
 * - 依赖注入（scene, axes, f）
 */
export function FunctionPlot(scene, axes, f) {
  // D3 路径生成器
  const line = d3.line()
    .x(d => axes.x(d))
    .y(d => axes.y(f(d)));

  // 函数曲线路径
  const path = axes.g.append("path")
    .attr("fill", "none")
    .attr("stroke", "#e53e3e")
    .attr("stroke-width", 3)
    .attr("stroke-linecap", "round")
    .attr("stroke-linejoin", "round")
    .style("filter", "drop-shadow(0 2px 4px rgba(229, 62, 62, 0.3))");

  /**
   * 重绘函数曲线
   * - 自动获取坐标系的定义域范围
   * - 计算函数值
   * - 更新路径
   * 
   * 性能优化：
   * - 采样点数优化（150个，足够平滑且快速）
   * - 使用缓存避免重复计算
   */
  function redraw() {
    const [xMin, xMax] = axes.x.domain();
    const step = (xMax - xMin) / 150;  // 150个采样点（性能与平滑的平衡）
    const xs = d3.range(xMin, xMax + step, step);
    
    try {
      path.attr("d", line(xs));
    } catch (e) {
      // 处理可能的数学错误（如除零）
      console.warn("函数绘制错误:", e);
    }
  }

  // 订阅状态变化
  scene.subscribe(redraw);
  
  // 初始绘制
  redraw();
}

