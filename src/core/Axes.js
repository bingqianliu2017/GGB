/**
 * Axes - 坐标系统
 * 
 * 职责：
 * 1. 创建 SVG 坐标系
 * 2. 提供数学坐标到屏幕坐标的映射（scale）
 * 3. 绘制坐标轴
 */
export function createAxes(svg) {
  const margin = { top: 30, right: 30, bottom: 50, left: 60 };
  const width = +svg.attr("width") - margin.left - margin.right;
  const height = +svg.attr("height") - margin.top - margin.bottom;

  // 主绘图组
  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // 数学坐标 ↔ 屏幕坐标映射（对称的四象限）
  const x = d3.scaleLinear().domain([-10, 10]).range([0, width]);
  const y = d3.scaleLinear().domain([-10, 10]).range([height, 0]);

  // 添加网格线
  const gridGroup = g.append("g").attr("class", "grid-layer");
  
  gridGroup.append("g")
    .attr("class", "grid")
    .attr("transform", `translate(0,${height})`)
    .call(
      d3.axisBottom(x)
        .tickSize(-height)
        .tickFormat("")
    )
    .style("stroke", "#e2e8f0")
    .style("stroke-width", 1)
    .style("opacity", 0.6)
    .selectAll(".domain")
    .remove();

  gridGroup.append("g")
    .attr("class", "grid")
    .call(
      d3.axisLeft(y)
        .tickSize(-width)
        .tickFormat("")
    )
    .style("stroke", "#e2e8f0")
    .style("stroke-width", 1)
    .style("opacity", 0.6)
    .selectAll(".domain")
    .remove();

  // 绘制坐标原点的粗轴线（x=0 和 y=0）
  const axesGroup = g.append("g").attr("class", "main-axes");
  
  // Y 轴（x = 0）
  axesGroup.append("line")
    .attr("x1", x(0))
    .attr("x2", x(0))
    .attr("y1", 0)
    .attr("y2", height)
    .attr("stroke", "#2d3748")
    .attr("stroke-width", 2);

  // X 轴（y = 0）
  axesGroup.append("line")
    .attr("x1", 0)
    .attr("x2", width)
    .attr("y1", y(0))
    .attr("y2", y(0))
    .attr("stroke", "#2d3748")
    .attr("stroke-width", 2);

  // 绘制 X 轴刻度（在底部）
  const xAxis = g.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x));
  
  xAxis.selectAll("line")
    .style("stroke", "#718096");
  
  xAxis.select(".domain")
    .remove();  // 移除默认的轴线，因为我们已经有 y=0 的线了
  
  xAxis.selectAll("text")
    .style("fill", "#4a5568")
    .style("font-size", "11px");

  // 绘制 Y 轴刻度（在左侧）
  const yAxis = g.append("g")
    .call(d3.axisLeft(y));
  
  yAxis.selectAll("line")
    .style("stroke", "#718096");
  
  yAxis.select(".domain")
    .remove();  // 移除默认的轴线，因为我们已经有 x=0 的线了
  
  yAxis.selectAll("text")
    .style("fill", "#4a5568")
    .style("font-size", "11px");

  // 添加坐标轴标签
  g.append("text")
    .attr("x", width - 10)
    .attr("y", y(0) - 10)
    .attr("text-anchor", "end")
    .attr("fill", "#2d3748")
    .attr("font-size", "14px")
    .attr("font-weight", "600")
    .text("x");

  g.append("text")
    .attr("x", x(0) + 10)
    .attr("y", 15)
    .attr("text-anchor", "start")
    .attr("fill", "#2d3748")
    .attr("font-size", "14px")
    .attr("font-weight", "600")
    .text("y");
  
  // 添加原点标记 O
  g.append("text")
    .attr("x", x(0) - 15)
    .attr("y", y(0) + 15)
    .attr("text-anchor", "end")
    .attr("fill", "#718096")
    .attr("font-size", "12px")
    .text("O");

  return { g, x, y, width, height };
}

