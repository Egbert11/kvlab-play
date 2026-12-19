import { describe, expect, it } from 'vitest';
import { GAMES, UPCOMING_GAME_TEASER, resolveGameUrl } from './games';

describe('games catalog configuration', () => {
  it('contains the core toddler games with exact target URLs', () => {
    expect(GAMES).toHaveLength(8);

    const expectedEntries = [
      { id: 'dino-truck-match', url: 'https://dino.kvlab.cn/', badge: '动脑消消乐' },
      { id: 'flip-boo', url: 'https://boo.kvlab.cn/', badge: '英文点一点' },
      { id: 'little-metro-driver', url: 'https://metro.kvlab.cn/', badge: '3D 开地铁' },
      { id: 'block-puzzle', url: 'https://puzzle.kvlab.cn/', badge: '形状拼一拼' },
      { id: 'rainbow-draw', url: 'https://draw.kvlab.cn/', badge: '魔法涂鸦' },
      { id: 'music-tap', url: 'https://music.kvlab.cn/', badge: '节奏启蒙' },
      { id: 'poker-number-sense', url: 'https://poker.kvlab.cn/', badge: '数感启蒙' },
      { id: 'tiny-station', url: 'https://station.kvlab.cn/', badge: '地铁与公交' },
    ];

    for (const expected of expectedEntries) {
      const game = GAMES.find((g) => g.id === expected.id);
      expect(game).toBeDefined();
      expect(game?.url).toBe(expected.url);
      expect(game?.badge).toBe(expected.badge);
      expect(game?.ctaLabel).toBe('开始玩！');
    }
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
    expect(UPCOMING_GAME_TEASER.subtitle).toContain('8 大主题乐园');
  });

  it('resolves temporary IP port URLs when accessed by IPv4 and keeps HTTPS domains otherwise', () => {
    const first = GAMES[0];
    expect(resolveGameUrl(first, { protocol: 'http:', hostname: '42.194.247.159' })).toBe(
      `http://42.194.247.159:${first.ipPort}/`,
    );
    expect(resolveGameUrl(first, { protocol: 'https:', hostname: 'game.kvlab.cn' })).toBe(
      first.url,
    );
    expect(resolveGameUrl(first, { protocol: 'http:', hostname: 'localhost' })).toBe(first.url);
  });
});
