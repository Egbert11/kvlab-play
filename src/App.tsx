import { ExternalLink, Footprints, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GameCard } from './components/GameCard';
import { PlaygroundBackdrop } from './components/PlaygroundBackdrop';
import { SunMascot } from './components/SunMascot';
import { GAMES, UPCOMING_GAME_TEASER, type GameConfig } from './data/games';
import { playgroundAudio } from './lib/audio';

export function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [openInNewTab, setOpenInNewTab] = useState(false);
  const [sunGiggling, setSunGiggling] = useState(false);
  const [sunTapCount, setSunTapCount] = useState(0);
  const [cloudHopId, setCloudHopId] = useState(0);
  const [footprintHopCount, setFootprintHopCount] = useState(0);
  const sunTimerRef = useRef<number | null>(null);
  const cloudTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sunTimerRef.current !== null) window.clearTimeout(sunTimerRef.current);
      if (cloudTimerRef.current !== null) window.clearTimeout(cloudTimerRef.current);
    };
  }, []);

  const handleSunTap = () => {
    playgroundAudio.playSunChime(soundEnabled);
    setSunTapCount((count) => count + 1);
    setSunGiggling(true);
    if (sunTimerRef.current !== null) {
      window.clearTimeout(sunTimerRef.current);
    }
    sunTimerRef.current = window.setTimeout(() => {
      setSunGiggling(false);
    }, 950);
  };

  const handleCloudTap = (cloudIndex: number) => {
    playgroundAudio.playCloudPop(soundEnabled);
    setCloudHopId(cloudIndex);
    if (cloudTimerRef.current !== null) {
      window.clearTimeout(cloudTimerRef.current);
    }
    cloudTimerRef.current = window.setTimeout(() => {
      setCloudHopId(0);
    }, 650);
  };

  const handleFootprintTap = () => {
    playgroundAudio.playFootprintHop(soundEnabled);
    setFootprintHopCount((count) => count + 1);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playgroundAudio.playToggle(true);
    }
  };

  const handleToggleOpenMode = (newTab: boolean) => {
    setOpenInNewTab(newTab);
    playgroundAudio.playToggle(soundEnabled);
  };

  const handleLaunchGame = (_game: GameConfig) => {
    playgroundAudio.playGameLaunch(soundEnabled);
  };

  return (
    <div className="safe-pad relative flex min-h-dvh flex-col justify-between">
      <PlaygroundBackdrop cloudHopId={cloudHopId} onCloudTap={handleCloudTap} />

      {/* Top utility bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 bg-white/75 px-3.5 py-1.5 text-sm font-extrabold text-sky-700 shadow-sm backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
          <span>KVLab 绘本乐园</span>
        </div>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? '关闭游乐场音效' : '开启游乐场音效'}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-2 border-b-4 px-4 py-2 text-sm font-black shadow-sm transition-all active:translate-y-0.5 active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
            soundEnabled
              ? 'border-amber-300 border-b-amber-400 bg-amber-50/95 text-amber-800 hover:bg-amber-100'
              : 'border-slate-300 border-b-slate-400 bg-white/85 text-slate-500 hover:bg-slate-50'
          }`}
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-5 w-5 text-amber-500" aria-hidden="true" />
              <span>声音开</span>
            </>
          ) : (
            <>
              <VolumeX className="h-5 w-5 text-slate-400" aria-hidden="true" />
              <span>已静音</span>
            </>
          )}
        </button>
      </header>

      {/* Main playground content */}
      <main className="relative z-20 mx-auto my-auto flex w-full max-w-6xl flex-col items-center py-4 sm:py-6">
        {/* Welcome Hero with interactive Sun */}
        <section className="mb-6 flex flex-col items-center text-center sm:mb-8">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
            <SunMascot isGiggling={sunGiggling} tapCount={sunTapCount} onTap={handleSunTap} />
            <div className="flex flex-col items-center sm:items-start">
              <h1 className="text-3xl font-black tracking-tight text-slate-800 drop-shadow-xs sm:text-5xl">
                宝宝的小小游乐场
              </h1>
              <p className="mt-1.5 text-base font-bold text-slate-600 sm:text-xl">
                点一点大卡片马上出发，点小太阳还会笑哦！
              </p>
            </div>
          </div>
        </section>

        {/* Primary game hero grid */}
        <section
          aria-label="游乐场游戏入口"
          className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 md:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 md:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.625rem)] md:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center lg:grid-cols-3 lg:gap-6 lg:[&>*:last-child:nth-child(3n+1)]:col-start-2"
        >
          {GAMES.map((game, index) => (
            <GameCard
              key={game.id}
              game={game}
              index={index}
              openInNewTab={openInNewTab}
              onLaunch={handleLaunchGame}
            />
          ))}
        </section>

        {/* Gentle upcoming games teaser */}
        <section
          aria-label="未来新游戏预告"
          className="mt-5 w-full rounded-3xl border-2 border-dashed border-emerald-300/90 bg-white/65 px-5 py-3.5 shadow-sm backdrop-blur-xs sm:mt-6"
        >
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <span
                className="animate-float-slow inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-2xl shadow-xs"
                aria-hidden="true"
              >
                🚂
              </span>
              <div>
                <p className="text-base font-black text-slate-700 sm:text-lg">
                  {UPCOMING_GAME_TEASER.title}
                </p>
                <p className="text-xs font-bold text-slate-500 sm:text-sm">
                  {UPCOMING_GAME_TEASER.subtitle}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">
              {UPCOMING_GAME_TEASER.badge}
            </span>
          </div>
        </section>
      </main>

      {/* Minimal footer with footprint easter egg, open-tab mode toggle & ICP filing */}
      <footer className="relative z-20 mx-auto flex w-full max-w-6xl flex-col gap-2.5 pt-2">
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleFootprintTap}
            aria-label="点一点草地上的小恐龙脚印"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800 shadow-xs backdrop-blur-xs transition-transform hover:scale-105 active:scale-95"
          >
            <Footprints className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>
              {footprintHopCount > 0 ? `小恐龙踩了 ${footprintHopCount} 个脚印！` : '草地小脚印'}
            </span>
          </button>

          <div
            role="group"
            aria-label="打开方式切换"
            className="inline-flex items-center rounded-full border border-white/85 bg-white/80 p-1 shadow-xs backdrop-blur-xs"
          >
            <button
              type="button"
              onClick={() => handleToggleOpenMode(false)}
              aria-pressed={!openInNewTab}
              className={`min-h-[34px] cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-colors ${
                !openInNewTab
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              当前页进入
            </button>
            <button
              type="button"
              onClick={() => handleToggleOpenMode(true)}
              aria-pressed={openInNewTab}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition-colors ${
                openInNewTab
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>新标签打开</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center pb-0.5">
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white/60 px-3 py-0.5 text-[11px] font-medium text-emerald-950/65 backdrop-blur-xs transition-colors hover:bg-white/80 hover:text-emerald-950/90"
          >
            粤ICP备2026214555号
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
