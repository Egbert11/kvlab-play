# kvlab-play (宝宝的小小游乐场 · KVLab Play)

## 项目定位
- 专为 3 岁男宝宝打造的童趣绘本风游戏乐园总入口首页（`https://game.kvlab.cn/`），适配手机、iPad 与桌面端大触控体验。
- 技术栈：React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + `lucide-react` + Vitest + `@testing-library/react` + `oxlint`。

## 目录结构
- `src/data/games.ts` & `games.test.ts`：已挂载游戏清单、外部域名链接与数据校验测试
- `src/components/`：页面视觉与卡片组件
  - `GameCard.tsx`：单个游戏卡片（含点击音效与跳转）
  - `GameIllustrations.tsx`：各挂载游戏的定制矢量插画
  - `PlaygroundBackdrop.tsx` & `SunMascot.tsx`：绘本风动态背景与太阳吉祥物
- `src/lib/audio.ts`：Web Audio API 交互提示音
- `src/App.tsx` & `App.test.tsx`：主页面入口与组件渲染测试
- `.github/workflows/deploy.yml`：推送 `main` 后自动执行 `test -> lint -> build -> SSH/tar 部署 dist/`

## 常用命令
- 安装依赖：`npm install`
- 本地开发：`npm run dev -- --host`
- 单元测试：`npm test`（Vitest）
- 代码检查：`npm run lint`（`oxlint`）
- 生产构建：`npm run build`（`tsc -b && vite build`）

## 本项目约定与已知坑点
- **新增挂载游戏**：只需编辑 `src/data/games.ts` 与 `src/components/GameIllustrations.tsx`，并同步更新 `README.md`。
- **构建门禁**：每次提交前必须确保 `npm test`、`npm run lint`、`npm run build` 全部通过。
- **部署安全**：1Panel / 腾讯云服务器信息全走 GitHub Secrets（`SERVER_HOST` / `SERVER_PORT` / `SERVER_USER` / `SERVER_SSH_KEY` / `SERVER_DEPLOY_PATH`），严禁写入仓库。
