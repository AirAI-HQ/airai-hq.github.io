<p align="center"><img src="docs/public/airai.svg" alt="AirAI" width="88"></p>

# AirAI 官网与文档

[官网](https://airai-hq.github.io/) · [产品进度](docs/progress.md) · [反馈](https://github.com/AirAI-HQ/.github/issues)

站点使用 VitePress 和 Vue。首页的网络与模型选择演示完全在浏览器本地运行。开发和构建均无需模型密钥。

## 本地开发

推荐 Node.js 24，在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

编辑 `docs/` 下的 Markdown 更新文档。导航、搜索和侧栏位于 `docs/.vitepress/config.mts`，首页组件和样式位于 `docs/.vitepress/theme/`。

## 验证与发布

```sh
npm run build
npm run preview
```

首次部署时将仓库 Settings → Pages → Source 设为 GitHub Actions。推送至 main 后，工作流构建并发布 `docs/.vitepress/dist`。也可在 Actions 中手动运行 Deploy AirAI Pages。
