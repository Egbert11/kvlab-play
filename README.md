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
- **小小站长 · 城市地铁公交探索** — `https://bus.kvlab.cn/`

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

## 儿童模式

大厅不计时。游戏站从前台打开起计时，包含站内菜单和全部玩法。顶部显示全站余量。30 分钟用尽时关闭游戏框架，未保存的本局进度可能丢失。连续休息满 2 小时后，可点「继续玩」或重新打开游戏。中途离开也适用同一休息规则。

同一浏览器存储环境通过 kvlab.cn 第一方域 Cookie kvChild1 保存累计毫秒数和最后计时结束时间，随同站请求发送。无账号、身份标识或分析上报。请允许 Cookie。清站点数据、更换浏览器或独立存储的 PWA、修改系统时间可能影响限制。每 500 毫秒和页面生命周期切换时同步，合并重叠区间，超过 5 秒的心跳空档按暂停处理。旧版离线缓存需联网更新后重新打开。

共享源在 src/childMode.ts。各仓库同级检出，在大厅执行 node scripts/sync-child.mjs 同步，逐仓运行 npm test、npm run lint、npm run build。在工作区根目录、可解析 playwright 且装有 Chrome 的环境执行 node repos/kvlab-play/scripts/check-child.cjs 验证各 dist，加 --live 验证线上。脚本仅在独立测试上下文模拟时间。
