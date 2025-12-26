# GeoGebra 风格组件化数学可视化系统

> **教学级架构** | **状态驱动** | **数学优先** | **完全可扩展** | **现代化UI**

## ⚡ 快速开始

**5分钟上手**：查看 [快速入门指南](QUICKSTART.md)

```bash
# Windows: 双击 start.bat
# Mac/Linux: ./start.sh
# 或手动运行:
python -m http.server 8000
```



然后访问 `http://localhost:8000` 🚀
二次函数：`http://localhost:8000/examples/quadratic.html`
三角函数：`http://localhost:8000/examples/trigonometric.html`
## 🔄 修改函数

**只需修改 1 个文件！** 查看 [完整指南](HOW-TO-CHANGE-FUNCTION.md)

```javascript
// src/main.js - 只需修改这里
function f(x) {
  return a * x * x + b * x + c;  // 改为任意函数
}
```

示例：
- 基础：线性函数 `f(x) = ax + b`
- 二次函数：`examples/quadratic.html`
- 三角函数：`examples/trigonometric.html`

## 📁 项目结构

```
ggb/
├── index.html              # 入口页面
├── src/
│   ├── core/               # 核心系统
│   │   ├── Scene.js        # 状态管理中心（观察者模式）
│   │   └── Axes.js         # 坐标系统
│   ├── components/         # 数学组件
│   │   ├── FunctionPlot.js # 函数绘制组件
│   │   └── Slider.js       # 滑块控件
│   └── main.js             # 应用入口（组装层）
└── README.md
```

## 🎯 核心设计理念

### 组件 = 数学对象 + 状态 + 渲染规则

| 组件 | 职责 | 特点 |
|------|------|------|
| **Scene** | 状态管理中心 | 观察者模式，统一状态源 |
| **Axes** | 坐标系统 | 数学坐标 ↔ 屏幕坐标映射 |
| **FunctionPlot** | 函数绘制 | 无状态，纯数学驱动 |
| **Slider** | 交互控件 | 双向绑定，自动同步 |

## 🏗️ 架构优势

### 1️⃣ **状态驱动（单向数据流）**

```javascript
setState(key, value)  →  notify()  →  所有组件 redraw()
```

- 所有状态集中在 `Scene`
- 任何修改都通过 `setState()`
- 自动通知所有订阅者

### 2️⃣ **数学定义优先**

```javascript
// 数学定义（纯函数）
function f(x) {
  return scene.getState("a") * x + scene.getState("b");
}

// 组件只负责渲染
FunctionPlot(scene, axes, f);
```

### 3️⃣ **组件职责单一**

- `FunctionPlot`：只管画函数，不管状态
- `Slider`：只管交互，不管数学
- `Scene`：只管状态，不管渲染

### 4️⃣ **完全可扩展**

添加新功能无需修改现有代码：

```javascript
// 添加点
Point(scene, axes, "p1", x0);

// 添加切线
Tangent(scene, axes, f, "p1");

// 添加导数函数
FunctionPlot(scene, axes, df);
```

## 🚀 如何运行

### 方法1：Python HTTP Server
```bash
python -m http.server 8000
```

### 方法2：Node.js Serve
```bash
npx serve
```

### 方法3：VS Code Live Server
右键 `index.html` → "Open with Live Server"

然后访问：
- 基础示例：`http://localhost:8000`
- 带点示例：`http://localhost:8000/examples/with-point.html`

## 🎨 UI 设计

### 现代化界面
- ✨ 渐变背景 + 卡片式布局
- 📊 清晰的网格坐标系
- 🎯 现代化的滑块控件
- 💎 阴影和圆角效果
- 🎨 专业的配色方案

详见：[DESIGN.md](DESIGN.md)

## 📚 代码解读

### Scene.js - 状态管理核心

```javascript
export class Scene {
  constructor(svg) {
    this.state = {};           // 状态容器
    this.subscribers = [];     // 观察者列表
  }

  setState(key, value) {
    this.state[key] = value;
    this.notify();             // 通知所有订阅者
  }

  subscribe(fn) {
    this.subscribers.push(fn); // 注册观察者
  }
}
```

**这是 GeoGebra 的灵魂：所有组件只做一件事——订阅状态变化**

### FunctionPlot.js - 无状态函数组件

```javascript
export function FunctionPlot(scene, axes, f) {
  const path = axes.g.append("path");

  function redraw() {
    const xs = d3.range(-5, 5.01, 0.05);
    path.attr("d", line(xs));
  }

  scene.subscribe(redraw);  // 订阅状态变化
  redraw();                 // 初始绘制
}
```

**特点：**
- 不存储状态
- 完全依赖 `f(x)`
- 自动响应状态变化

## 🎓 符合工程宪章

### ✅ 架构优先
- 模块边界清晰
- 职责划分明确
- 依赖方向合理

### ✅ 抽象先行
- 组件接口统一
- 数学抽象与实现分离
- 状态管理抽象

### ✅ 可演进设计
- 添加新组件无需修改现有代码
- 支持函数族、点、切线等扩展
- 架构可扩展到 K12/高中/大学数学

### ✅ 高内聚低耦合
- 每个模块职责单一
- 组件间通过 Scene 解耦
- 依赖注入，易于测试

## 📈 后续扩展方向

### 已具备架构能力：

1. **可拖拽点** → `Point(scene, axes, key, x0)`
2. **切线/法线** → `Tangent(scene, axes, f, pointKey)`
3. **导数可视化** → 定义 `df(x)`，再画一次
4. **多函数绘制** → 多次调用 `FunctionPlot`
5. **函数族** → `state.functions = [...]`
6. **不连续函数** → 修改 `FunctionPlot` 的采样逻辑
7. **动画** → `scene.animate(key, from, to, duration)`

## 🔧 技术栈

- **D3.js v7**：数据驱动的 SVG 渲染
- **ES6 Modules**：原生模块化
- **观察者模式**：状态管理
- **纯函数**：数学定义

## 📝 设计决策记录（DDR）

### 为什么用观察者模式？
- **目标**：组件间解耦，状态统一管理
- **选择**：Scene + subscribe/notify
- **原因**：避免组件间直接依赖，易于扩展
- **约束**：适合中小规模（<100 组件）

### 为什么函数组件无状态？
- **目标**：数学定义与渲染分离
- **选择**：f(x) 作为参数传入
- **原因**：符合 GeoGebra 数学优先哲学
- **约束**：函数需访问 scene.state

### 为什么不用 React/Vue？
- **目标**：教学级系统，展示核心原理
- **选择**：原生 JS + D3.js
- **原因**：
  1. 减少学习成本
  2. 完全控制渲染
  3. 数学可视化特有需求
- **约束**：复杂度增加时可迁移

---

**这就是 GeoGebra 级别的正确架构** 🎉

