export type GameIllustrationId = 'dino-truck' | 'flip-boo' | 'metro-driver';

export type GameThemeId = 'amber' | 'sky' | 'emerald';

export interface GameConfig {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  badgeIcon: string;
  ctaLabel: string;
  url: string;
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
    illustration: 'metro-driver',
    theme: 'emerald',
    accentTags: ['35条线路', '粤普英报站', '3D 驾驶'],
  },
] as const;

export const UPCOMING_GAME_TEASER = {
  title: '更多惊喜小游戏正在路上…',
  subtitle: '积木拼图、彩色画板和音乐敲敲乐正在悄悄准备中',
  badge: '敬请期待',
} as const;
