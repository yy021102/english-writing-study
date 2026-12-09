# 慢慢写 · 英语作文自习室

面向考研英语大作文的轻量交互前端：20 张入门句卡、理解 / 遮挡回忆 / 仿写、收藏、掌握标记、草稿自动保存、5 分钟专注计时。

支持 PWA、离线资源缓存、桌面图标和 iOS / Android 安全区。所有资源使用相对路径，可部署在 GitHub Pages 项目子目录。

## 运行

`dist/` 为可直接部署的静态文件，无需构建。使用任意本地 HTTP 静态服务器打开；Service Worker 需要 HTTPS 或 localhost。

## GitHub Pages

在仓库 Settings → Pages → Build and deployment 中选择 **GitHub Actions**。提交到 `main` 后，仓库工作流会部署 `dist/`。也可以在 Actions 页面手动运行工作流。

## PDF 与隐私

仓库不包含原始 PDF 或提取后的完整原文。打开「PDF 原文库」，在本机选择讲义。浏览器用 PDF.js 本地解析，PDF 和文本保存在 IndexedDB，不上传服务器。清理站点数据或无痕模式可能导致进度和 PDF 丢失。设备之间不自动同步。扫描 PDF 暂不提供 OCR，可打开原件阅读。

句卡根据用户提供的 AI 归来《考研英语大作文模板（英一英二通用）》整理，部分空位及中文学习提示为辅助整理；保留 PDF 页码以便个人学习对照，不保证导入其他版本时页码一致。

## 安装

首次联网访问完成缓存后可以离线使用。iPhone / iPad 在 Safari 分享菜单选择「添加到主屏幕」；Android / 桌面使用浏览器安装入口。PDF 必须在该浏览器中导入后才能离线查看。平台是否显示安装按钮由浏览器决定。

## 第三方

PDF.js 的许可保存在 `dist/vendor/PDFJS-LICENSE`。应用不使用统计或第三方云存储。
