import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { GAMES } from './data/games';
import { playgroundAudio } from './lib/audio';

describe('App playground portal', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders playground welcome header, game cards, and upcoming teaser', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: '宝宝的小小游乐场' })).toBeInTheDocument();

    for (const game of GAMES) {
      const link = screen.getByRole('link', { name: new RegExp(game.title) });
      expect(link).toHaveAttribute('href', game.url);
      expect(link).toHaveAttribute('target', '_self');
      expect(screen.getByText(game.badge)).toBeInTheDocument();
    }

    expect(screen.getAllByText('开始玩！')).toHaveLength(GAMES.length);
    expect(screen.getByText(/更多惊喜小游戏正在路上/)).toBeInTheDocument();

    const icpLink = screen.getByRole('link', { name: '粤ICP备2026214555号' });
    expect(icpLink).toHaveAttribute('href', 'https://beian.miit.gov.cn/');
    expect(icpLink).toHaveAttribute('target', '_blank');
    expect(icpLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('toggles sound mute state and invokes audio helper safely', () => {
    const toggleSpy = vi.spyOn(playgroundAudio, 'playToggle').mockImplementation(() => {});
    const sunSpy = vi.spyOn(playgroundAudio, 'playSunChime').mockImplementation(() => {});

    render(<App />);

    const soundBtn = screen.getByRole('button', { name: '关闭游乐场音效' });
    expect(soundBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('声音开')).toBeInTheDocument();

    fireEvent.click(soundBtn);
    expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText('已静音')).toBeInTheDocument();

    // Tapping sun while muted passes enabled=false
    const sunBtn = screen.getByRole('button', { name: '点一点开心小太阳' });
    fireEvent.click(sunBtn);
    expect(sunSpy).toHaveBeenLastCalledWith(false);

    // Re-enable sound
    fireEvent.click(screen.getByRole('button', { name: '开启游乐场音效' }));
    expect(toggleSpy).toHaveBeenCalledWith(true);

    fireEvent.click(sunBtn);
    expect(sunSpy).toHaveBeenLastCalledWith(true);
  });

  it('triggers sun giggle and footprint easter egg states', () => {
    render(<App />);

    const sunBtn = screen.getByRole('button', { name: '点一点开心小太阳' });
    fireEvent.click(sunBtn);
    expect(screen.getByRole('status')).toHaveTextContent('嘻嘻');

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    const footprintBtn = screen.getByRole('button', { name: '点一点草地上的小恐龙脚印' });
    expect(footprintBtn).toHaveTextContent('草地小脚印');
    fireEvent.click(footprintBtn);
    expect(footprintBtn).toHaveTextContent('小恐龙踩了 1 个脚印！');
  });

  it('switches game card link targets between current tab and new tab', () => {
    render(<App />);

    const newTabBtn = screen.getByRole('button', { name: '新标签打开' });
    const currentTabBtn = screen.getByRole('button', { name: '当前页进入' });

    expect(currentTabBtn).toHaveAttribute('aria-pressed', 'true');
    expect(newTabBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(newTabBtn);
    expect(newTabBtn).toHaveAttribute('aria-pressed', 'true');

    for (const game of GAMES) {
      const link = screen.getByRole('link', { name: new RegExp(game.title) });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    fireEvent.click(currentTabBtn);
    for (const game of GAMES) {
      const link = screen.getByRole('link', { name: new RegExp(game.title) });
      expect(link).toHaveAttribute('target', '_self');
      expect(link).not.toHaveAttribute('rel');
    }
  });
});
