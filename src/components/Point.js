/**
 * Point - 可拖拽点组件
 * 
 * 职责：
 * 1. 绘制数学点
 * 2. 处理拖拽交互
 * 3. 更新点的坐标状态
 * 
 * 设计：
 * - 点的坐标存储在 scene.state[`${key}_x`] 和 scene.state[`${key}_y`]
 * - 支持约束（如点在函数上）
 * - 可被其他组件依赖（如切线）
 * 
 * 示例用法：
 *   Point(scene, axes, "A", 2, 5, { color: "blue", draggable: true });
 */

/**
 * 创建可拖拽点
 * @param {Scene} scene - 场景对象
 * @param {Object} axes - 坐标系对象
 * @param {string} key - 点的唯一标识
 * @param {number} x - 初始 x 坐标
 * @param {number} y - 初始 y 坐标
 * @param {Object} options - 配置选项
 */
export function Point(scene, axes, key, x, y, options = {}) {
  const {
    color = "blue",
    radius = 6,
    draggable = true,
    constraint = null,  // 约束函数，例如 (x, y) => ({ x, y: f(x) })
    showLabel = true,
  } = options;

  // 初始化点的状态
  scene.setState(`${key}_x`, x);
  scene.setState(`${key}_y`, y);

  // 创建点的圆圈
  const circle = axes.g.append("circle")
    .attr("r", radius)
    .attr("fill", color)
    .attr("stroke", "white")
    .attr("stroke-width", 2)
    .attr("cursor", draggable ? "pointer" : "default");

  // 创建标签（可选）
  let label = null;
  if (showLabel) {
    label = axes.g.append("text")
      .attr("dx", 8)
      .attr("dy", -8)
      .attr("fill", color)
      .attr("font-weight", "bold")
      .text(key);
  }

  /**
   * 重绘点的位置
   */
  function redraw() {
    const px = scene.getState(`${key}_x`);
    const py = scene.getState(`${key}_y`);
    
    circle
      .attr("cx", axes.x(px))
      .attr("cy", axes.y(py));
    
    if (label) {
      label
        .attr("x", axes.x(px))
        .attr("y", axes.y(py));
    }
  }

  /**
   * 拖拽处理
   */
  if (draggable) {
    circle.call(
      d3.drag()
        .on("drag", (event) => {
          // 屏幕坐标 → 数学坐标
          let newX = axes.x.invert(event.x);
          let newY = axes.y.invert(event.y);

          // 应用约束（如点必须在函数上）
          if (constraint) {
            const constrained = constraint(newX, newY);
            newX = constrained.x;
            newY = constrained.y;
          }

          // 更新状态
          scene.setState(`${key}_x`, newX);
          scene.setState(`${key}_y`, newY);
        })
    );
  }

  // 订阅状态变化
  scene.subscribe(redraw);
  
  // 初始绘制
  redraw();

  // 返回点的访问器（供其他组件使用）
  return {
    getX: () => scene.getState(`${key}_x`),
    getY: () => scene.getState(`${key}_y`),
    key,
  };
}

/**
 * 创建约束在函数上的点
 * @param {Function} f - 约束函数
 * @returns {Function} 约束函数
 */
export function constrainToFunction(f) {
  return (x, y) => ({ x, y: f(x) });
}

