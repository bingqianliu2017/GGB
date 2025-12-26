/**
 * main.js - 应用入口（组装中心）
 * 
 * 职责：
 * 1. 创建 Scene（状态中心）
 * 2. 初始化状态
 * 3. 创建坐标系
 * 4. 定义数学函数
 * 5. 组装所有组件
 * 
 * 这是 GeoGebra 的组装层：声明式、清晰、可扩展
 */
import { Scene } from "./core/Scene.js";
import { createAxes } from "./core/Axes.js";
import { FunctionPlot } from "./components/FunctionPlot.js";
import { Slider } from "./components/Slider.js";

// ===== 1. 创建场景 =====
const svg = d3.select("#canvas");
const scene = new Scene(svg);

// ===== 2. 初始化状态（唯一真相源）=====
scene.setState("a", 1);
scene.setState("b", 0);

// ===== 3. 创建坐标系 =====
const axes = createAxes(svg);

// ===== 4. 数学定义（纯函数）=====
function f(x) {
  return scene.getState("a") * x + scene.getState("b");
}

// ===== 5. 组装组件 =====
FunctionPlot(scene, axes, f);

// 滑块现在使用 HTML 布局，不再需要 y 坐标
Slider(scene, "斜率 (a)", "a", -3, 3);
Slider(scene, "截距 (b)", "b", -10, 10);

