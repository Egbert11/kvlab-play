export type GameIllustrationId =
  | 'dino-truck'
  | 'flip-boo'
  | 'metro-driver'
  | 'block-puzzle'
  | 'rainbow-draw'
  | 'music-tap'
  | 'poker-number'
  | 'tiny-station';

export type GameThemeId =
  | 'amber'
  | 'sky'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'cyan'
  | 'lime'
  | 'indigo';

export interface GameConfig {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  badgeIcon: string;
  ctaLabel: string;
  url: string;
  ipPort: number;
  illustration: GameIllustrationId;
  theme: GameThemeId;
  accentTags: string[];
}

export const GAMES: readonly GameConfig[] = [
  {
    id: 'dino-truck-match',
    title: '恐龙与工程车',
    subtitle: '叠层三消大冒险',
    description: '点一点相同的恐龙和工程车，凑齐 3 个就能快乐消除啦！',
    badge: '动脑消消乐',
    badgeIcon: '🦕',
    ctaLabel: '开始玩！',
    url: 'https://dino.kvlab.cn/',
    ipPort: 18081,
    illustration: 'dino-truck',
    theme: 'amber',
    accentTags: ['小恐龙', '大卡车', '超解压'],
  },
  {
    id: 'flip-boo',
    title: 'Flip-Boo',
    subtitle: '英语快乐学',
    description: '翻开魔法小卡片，认识可爱动物、颜色和好玩的英文单词！',
    badge: '英文点一点',
    badgeIcon: '📚',
    ctaLabel: '开始玩！',
    url: 'https://boo.kvlab.cn/',
    ipPort: 18082,
    illustration: 'flip-boo',
    theme: 'sky',
    accentTags: ['ABC', '萌动物', '双语发音'],
  },
  {
    id: 'little-metro-driver',
    title: '开地铁啦！',
    subtitle: '广州深圳小小司机',
    description: '驾驶广深地铁炫酷列车，进站播报语音、收集星星和单词卡！',
    badge: '3D 开地铁',
    badgeIcon: '🚇',
    ctaLabel: '开始玩！',
    url: 'https://metro.kvlab.cn/',
    ipPort: 18083,
    illustration: 'metro-driver',
    theme: 'emerald',
    accentTags: ['35条线路', '粤普英报站', '3D 驾驶'],
  },
  {
    id: 'block-puzzle',
    title: '积木拼图',
    subtitle: '宝宝形状乐园',
    description: '拖一拖彩色木头积木，拼出小火箭、小恐龙和消防车，还能自由搭积木！',
    badge: '形状拼一拼',
    badgeIcon: '🧩',
    ctaLabel: '开始玩！',
    url: 'https://puzzle.kvlab.cn/',
    ipPort: 18084,
    illustration: 'block-puzzle',
    theme: 'violet',
    accentTags: ['8大主题拼图', '自由搭积木', '语音读形状'],
  },
  {
    id: 'rainbow-draw',
    title: '彩色画板',
    subtitle: '宝宝魔法涂鸦',
    description: '彩虹魔力画笔、恐龙贴纸印章，还有线稿填色底图，随便涂都好看！',
    badge: '魔法涂鸦',
    badgeIcon: '🎨',
    ctaLabel: '开始玩！',
    url: 'https://draw.kvlab.cn/',
    ipPort: 18085,
    illustration: 'rainbow-draw',
    theme: 'rose',
    accentTags: ['彩虹画笔', '趣味印章', '线稿填色'],
  },
  {
    id: 'music-tap',
    title: '音乐敲敲乐',
    subtitle: '宝宝小小演奏家',
    description: '敲响彩虹木琴、恐龙架子鼓和动物合唱团，还能跟着星星弹奏儿歌！',
    badge: '节奏启蒙',
    badgeIcon: '🎵',
    ctaLabel: '开始玩！',
    url: 'https://music.kvlab.cn/',
    ipPort: 18086,
    illustration: 'music-tap',
    theme: 'cyan',
    accentTags: ['彩虹木琴', '架子鼓', '星星跟弹'],
  },
  {
    id: 'poker-number-sense',
    title: '扑克牌数感乐园',
    subtitle: '13种双人扑克小游戏',
    description: '和电脑小伙伴比大小、排火车、凑十加减法，边玩扑克边学数学！',
    badge: '数感启蒙',
    badgeIcon: '🃏',
    ctaLabel: '开始玩！',
    url: 'https://poker.kvlab.cn/',
    ipPort: 18087,
    illustration: 'poker-number',
    theme: 'lime',
    accentTags: ['比大小', '排火车', '凑十加减'],
  },
  {
    id: 'tiny-station',
    title: '小小站长',
    subtitle: '城市地铁公交探索',
    description: '漫游 6 大城市地铁与特色公交，开关屏蔽门、听粤普英报站，边坐车边认站名汉字！',
    badge: '地铁与公交',
    badgeIcon: '🚉',
    ctaLabel: '开始玩！',
    url: 'https://station.kvlab.cn/',
    ipPort: 18088,
    illustration: 'tiny-station',
    theme: 'indigo',
    accentTags: ['6城线路', '多语报站', '站名认字'],
  },
] as const;

const IPV4_HOSTNAME_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/;

/**
 * Resolve the target URL for a game card.
 * When the portal is opened directly by IP (e.g. during domain ICP filing),
 * route to the same IP on the game's temporary port instead of the paused domain.
 */
export function resolveGameUrl(
  game: GameConfig,
  locationLike: Pick<Location, 'protocol' | 'hostname'> | undefined = typeof window !== 'undefined'
    ? window.location
    : undefined,
): string {
  if (!locationLike) return game.url;
  const { hostname, protocol } = locationLike;
  if (IPV4_HOSTNAME_RE.test(hostname)) {
    const safeProtocol = protocol === 'https:' ? 'https:' : 'http:';
    return `${safeProtocol}//${hostname}:${game.ipPort}/`;
  }
  return game.url;
}

export const UPCOMING_GAME_TEASER = {
  title: '更多惊喜小游戏正在路上…',
  subtitle: '8 大主题乐园已全部开放，更多新奇玩法正在悄悄准备中',
  badge: '持续上新',
} as const;
