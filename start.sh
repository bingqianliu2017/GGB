#!/bin/bash

echo "========================================"
echo "  GeoGebra 风格数学可视化系统"
echo "========================================"
echo ""
echo "正在启动本地服务器..."
echo "请在浏览器中访问:"
echo ""
echo "  http://localhost:8000"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "========================================"
echo ""

python3 -m http.server 8000

