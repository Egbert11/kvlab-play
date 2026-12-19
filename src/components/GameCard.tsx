import { Play, Sparkles } from 'lucide-react';
import { resolveGameUrl, type GameConfig, type GameThemeId } from '../data/games';
import { GameIllustration } from './GameIllustrations';

interface ThemeTokens {
  card: string;
  badge: string;
  tag: string;
  cta: string;
  ring: string;
}

const THEME_STYLES: Record<GameThemeId, ThemeTokens> = {
  amber: {
    card: 'border-amber-300 border-b-amber-400 bg-gradient-to-b from-amber-50/95 via-white/95 to-orange-50/95 hover:border-amber-400',
    badge: 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-amber-200',
    tag: 'bg-amber-100/90 text-amber-800 border border-amber-200',
    cta: 'bg-gradient-to-r from-orange-400 via-amber-500 to-orange-500 border-b-4 border-orange-700 text-white shadow-orange-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-amber-400',
  },
  sky: {
    card: 'border-sky-300 border-b-sky-400 bg-gradient-to-b from-sky-50/95 via-white/95 to-indigo-50/95 hover:border-sky-400',
    badge: 'bg-gradient-to-r from-sky-400 to-indigo-500 text-white shadow-sky-200',
    tag: 'bg-sky-100/90 text-sky-800 border border-sky-200',
    cta: 'bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 border-b-4 border-blue-700 text-white shadow-sky-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-sky-400',
  },
  emerald: {
    card: 'border-emerald-300 border-b-emerald-400 bg-gradient-to-b from-emerald-50/95 via-white/95 to-teal-50/95 hover:border-emerald-400',
    badge: 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-emerald-200',
    tag: 'bg-emerald-100/90 text-emerald-800 border border-emerald-200',
    cta: 'bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-500 border-b-4 border-teal-700 text-white shadow-emerald-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-emerald-400',
  },
  violet: {
    card: 'border-violet-300 border-b-violet-400 bg-gradient-to-b from-violet-50/95 via-white/95 to-purple-50/95 hover:border-violet-400',
    badge: 'bg-gradient-to-r from-violet-400 to-purple-500 text-white shadow-violet-200',
    tag: 'bg-violet-100/90 text-violet-800 border border-violet-200',
    cta: 'bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-500 border-b-4 border-purple-700 text-white shadow-violet-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-violet-400',
  },
  rose: {
    card: 'border-rose-300 border-b-rose-400 bg-gradient-to-b from-rose-50/95 via-white/95 to-pink-50/95 hover:border-rose-400',
    badge: 'bg-gradient-to-r from-rose-400 to-pink-500 text-white shadow-rose-200',
    tag: 'bg-rose-100/90 text-rose-800 border border-rose-200',
    cta: 'bg-gradient-to-r from-rose-400 via-pink-500 to-orange-400 border-b-4 border-rose-700 text-white shadow-rose-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-rose-400',
  },
  cyan: {
    card: 'border-cyan-300 border-b-cyan-400 bg-gradient-to-b from-cyan-50/95 via-white/95 to-sky-50/95 hover:border-cyan-400',
    badge: 'bg-gradient-to-r from-cyan-400 to-sky-500 text-white shadow-cyan-200',
    tag: 'bg-cyan-100/90 text-cyan-800 border border-cyan-200',
    cta: 'bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500 border-b-4 border-cyan-700 text-white shadow-cyan-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-cyan-400',
  },
  lime: {
    card: 'border-lime-300 border-b-lime-400 bg-gradient-to-b from-lime-50/95 via-white/95 to-yellow-50/95 hover:border-lime-400',
    badge: 'bg-gradient-to-r from-lime-500 to-green-500 text-white shadow-lime-200',
    tag: 'bg-lime-100/90 text-lime-800 border border-lime-200',
    cta: 'bg-gradient-to-r from-lime-500 via-green-500 to-emerald-500 border-b-4 border-green-700 text-white shadow-lime-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-lime-400',
  },
  indigo: {
    card: 'border-indigo-300 border-b-indigo-400 bg-gradient-to-b from-indigo-50/95 via-white/95 to-blue-50/95 hover:border-indigo-400',
    badge: 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-indigo-200',
    tag: 'bg-indigo-100/90 text-indigo-800 border border-indigo-200',
    cta: 'bg-gradient-to-r from-indigo-500 via-blue-500 to-sky-500 border-b-4 border-indigo-700 text-white shadow-indigo-200 group-hover:brightness-105',
    ring: 'focus-visible:ring-indigo-400',
  },
};

interface GameCardProps {
  game: GameConfig;
  index: number;
  openInNewTab: boolean;
  onLaunch: (game: GameConfig) => void;
}

export function GameCard({ game, index, openInNewTab, onLaunch }: GameCardProps) {
  const styles = THEME_STYLES[game.theme];
  const targetUrl = resolveGameUrl(game);

  return (
    <a
      href={targetUrl}
      target={openInNewTab ? '_blank' : '_self'}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      onClick={() => onLaunch(game)}
      style={{ animationDelay: `${index * 90}ms` }}
      className={`animate-card-enter group relative flex flex-col justify-between rounded-[2rem] border-4 border-b-[8px] p-4 shadow-xl backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1 active:border-b-4 focus:outline-none focus-visible:ring-4 sm:p-5 ${styles.card} ${styles.ring}`}
    >
      {/* Top badge row */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-black shadow-sm ${styles.badge}`}
          >
            <span aria-hidden="true">{game.badgeIcon}</span>
            <span>{game.badge}</span>
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-amber-400 shadow-xs transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        {/* Cover illustration */}
        <div className="mb-4 aspect-[360/210] w-full overflow-hidden rounded-[1.4rem] border-2 border-white/90 shadow-inner transition-transform duration-300 group-hover:scale-[1.02]">
          <GameIllustration id={game.illustration} />
        </div>

        {/* Title & kid-friendly description */}
        <div className="px-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h2 className="text-2xl font-black tracking-tight text-slate-800 sm:text-[1.75rem]">
              {game.title}
            </h2>
            <span className="text-base font-extrabold text-slate-500 sm:text-lg">
              · {game.subtitle}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-slate-600 sm:text-base">
            {game.description}
          </p>

          {/* Feature tags */}
          <div className="mt-3 flex flex-wrap gap-2">
            {game.accentTags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${styles.tag}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Giant toddler-friendly CTA button */}
      <div className="mt-5">
        <span
          className={`flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3 text-xl font-black tracking-wide shadow-lg transition-all duration-150 group-active:translate-y-0.5 group-active:border-b-2 sm:min-h-[60px] sm:text-[1.35rem] ${styles.cta}`}
        >
          <Play className="h-6 w-6 fill-current" aria-hidden="true" />
          <span>{game.ctaLabel}</span>
        </span>
      </div>
    </a>
  );
}
