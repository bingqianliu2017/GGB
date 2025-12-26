/**
 * Math.js - 数学工具库
 * 
 * 职责：
 * 1. 提供常用数学函数
 * 2. 数值计算工具（导数、积分等）
 * 3. 数学对象定义（点、向量等）
 * 
 * 设计：
 * - 纯函数，无副作用
 * - 可复用，可测试
 * - 为未来扩展预留接口
 */

/**
 * 数值导数（中心差分法）
 * @param {Function} f - 函数
 * @param {number} x - 求导点
 * @param {number} h - 步长（默认 0.0001）
 * @returns {number} f'(x) 的近似值
 */
export function derivative(f, x, h = 0.0001) {
  return (f(x + h) - f(x - h)) / (2 * h);
}

/**
 * 计算点到直线的距离
 * @param {Object} point - { x, y }
 * @param {Function} f - 直线函数
 * @returns {number} 距离
 */
export function distanceToLine(point, f) {
  const y = f(point.x);
  return Math.abs(point.y - y);
}

/**
 * 生成函数采样点
 * @param {Function} f - 函数
 * @param {number} xMin - 起始值
 * @param {number} xMax - 结束值
 * @param {number} step - 步长
 * @returns {Array} [{ x, y }, ...]
 */
export function sampleFunction(f, xMin, xMax, step = 0.05) {
  const points = [];
  for (let x = xMin; x <= xMax; x += step) {
    const y = f(x);
    if (isFinite(y)) {  // 过滤无穷大/NaN
      points.push({ x, y });
    }
  }
  return points;
}

/**
 * 线性插值
 * @param {number} a - 起始值
 * @param {number} b - 结束值
 * @param {number} t - 插值参数 [0, 1]
 * @returns {number} 插值结果
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * 将值限制在区间内
 * @param {number} value - 值
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 限制后的值
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * 点类（预留扩展）
 */
export class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  distanceTo(other) {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  clone() {
    return new Point(this.x, this.y);
  }
}

/**
 * 向量类（预留扩展）
 */
export class Vector {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  normalize() {
    const len = this.length();
    return new Vector(this.x / len, this.y / len);
  }

  dot(other) {
    return this.x * other.x + this.y * other.y;
  }
}

