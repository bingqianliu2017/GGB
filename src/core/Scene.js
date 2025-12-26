/**
 * Scene - 状态管理中心（观察者模式 + 性能优化）
 * 
 * 职责：
 * 1. 统一管理所有数学状态
 * 2. 提供状态订阅机制
 * 3. 状态变更时通知所有订阅者
 * 4. 使用 requestAnimationFrame 优化性能
 * 
 * 性能优化：
 * - 使用 RAF 批量处理更新
 * - 避免频繁重绘导致卡顿
 */
export class Scene {
  constructor(svg) {
    this.svg = svg;
    this.state = {};
    this.subscribers = [];
    this.rafId = null;  // requestAnimationFrame ID
    this.pendingUpdate = false;  // 是否有待处理的更新
  }

  /**
   * 设置状态并通知所有订阅者（使用 RAF 优化）
   */
  setState(key, value) {
    this.state[key] = value;
    this.scheduleUpdate();
  }

  /**
   * 调度更新（使用 requestAnimationFrame）
   * 多次调用会合并为一次更新
   */
  scheduleUpdate() {
    if (this.pendingUpdate) {
      return;  // 已经有待处理的更新，跳过
    }

    this.pendingUpdate = true;
    
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }

    this.rafId = requestAnimationFrame(() => {
      this.notify();
      this.pendingUpdate = false;
      this.rafId = null;
    });
  }

  /**
   * 获取状态值
   */
  getState(key) {
    return this.state[key];
  }

  /**
   * 订阅状态变化
   * @param {Function} fn - 状态变化时的回调函数
   */
  subscribe(fn) {
    this.subscribers.push(fn);
  }

  /**
   * 通知所有订阅者
   */
  notify() {
    this.subscribers.forEach(fn => fn());
  }

  /**
   * 清理资源
   */
  dispose() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
    this.subscribers = [];
  }
}

