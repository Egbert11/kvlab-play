import { describe, expect, it } from 'vitest';
import { GAMES, UPCOMING_GAME_TEASER } from './games';

describe('games catalog configuration', () => {
  it('contains the core toddler games with exact target URLs', () => {
    expect(GAMES).toHaveLength(3);

    const dinoGame = GAMES.find((g) => g.id === 'dino-truck-match');
    const booGame = GAMES.find((g) => g.id === 'flip-boo');
    const metroGame = GAMES.find((g) => g.id === 'little-metro-driver');

    expect(dinoGame).toBeDefined();
    expect(dinoGame?.url).toBe('https://dino.kvlab.cn/');
    expect(dinoGame?.badge).toBe('动脑消消乐');
    expect(dinoGame?.ctaLabel).toBe('开始玩！');

    expect(booGame).toBeDefined();
    expect(booGame?.url).toBe('https://boo.kvlab.cn/');
    expect(booGame?.badge).toBe('英文点一点');
    expect(booGame?.ctaLabel).toBe('开始玩！');

    expect(metroGame).toBeDefined();
    expect(metroGame?.url).toBe('https://metro.kvlab.cn/');
    expect(metroGame?.badge).toBe('3D 开地铁');
    expect(metroGame?.ctaLabel).toBe('开始玩！');
  });

  it('has unique IDs, valid HTTPS URLs, and non-empty labels', () => {
    const ids = new Set(GAMES.map((g) => g.id));
    expect(ids.size).toBe(GAMES.length);

    for (const game of GAMES) {
      expect(game.url.startsWith('https://')).toBe(true);
      expect(game.title.trim().length).toBeGreaterThan(0);
      expect(game.ctaLabel.trim().length).toBeGreaterThan(0);
      expect(game.accentTags.length).toBeGreaterThan(0);
    }

    expect(UPCOMING_GAME_TEASER.title).toContain('更多惊喜小游戏');
  });
});
