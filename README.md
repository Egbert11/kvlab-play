# 宝宝的小小游乐场 · KVLab Play

专为 3 岁男宝宝打造的绘本风游戏乐园总入口首页，适配手机、iPad 与桌面端大触控体验。

正式入口域名：<https://game.kvlab.cn/>

## 已挂载游戏

- **恐龙与工程车 · 叠层三消** — `https://dino.kvlab.cn/`
- **Flip-Boo · 英语快乐学** — `https://boo.kvlab.cn/`
- **开地铁啦！· 广州深圳小小司机** — `https://metro.kvlab.cn/`
- **积木拼图 · 宝宝形状乐园** — `https://puzzle.kvlab.cn/`
- **彩色画板 · 宝宝魔法涂鸦** — `https://draw.kvlab.cn/`
- **音乐敲敲乐 · 宝宝小小演奏家** — `https://music.kvlab.cn/`
- **扑克牌数感乐园 · 13种双人扑克小游戏** — `https://poker.kvlab.cn/`
- **小小站长 · 城市地铁公交探索** — `https://station.kvlab.cn/`

如需新增更多游戏，只需编辑 `src/data/games.ts` 与 `src/components/GameIllustrations.tsx`。

## 本地开发

```bash
npm install
npm run dev
```

## 测试、规范检查与构建

```bash
npm test
npm run lint
npm run build
```

## 部署

仓库已配置 `.github/workflows/deploy.yml`，支持自动测试、Lint、构建并通过 SSH 部署静态产物至 1Panel 服务器（未配置 Secrets 时自动跳过部署步骤，CI 仍为绿灯）。

所需 Secrets：`SERVER_HOST`、`SERVER_PORT`（可选，默认 22）、`SERVER_USER`、`SERVER_SSH_KEY`、`SERVER_DEPLOY_PATH`。1Panel 站点域名为 `game.kvlab.cn`，部署目录指向该站点的静态根目录。
