'use client';

import { StatCardData } from '@/lib/data';

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-300' },
  red: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-300' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-300' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-300' },
  slate: { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-300' },
};

const trendIcons: Record<string, string> = {
  up: '▲',
  down: '▼',
  neutral: '—',
};

export default function StatCard({ card, onClick }: { card: StatCardData; onClick?: () => void }) {
  const colors = colorMap[card.color ?? 'slate'];
  return (
    <div
      className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-4 flex flex-col gap-1 cursor-pointer transition-shadow hover:shadow-lg`}
      onClick={onClick}
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{card.label}</span>
      <div className="flex items-baseline gap-1">
        <span className={`text-3xl font-bold ${colors.text}`}>{card.value}</span>
        {card.unit && <span className="text-sm text-gray-400">{card.unit}</span>}
      </div>
      {card.trend && card.trend !== 'neutral' && (
        <div className="flex items-center gap-1 text-sm">
          <span className={card.trend === 'up' ? 'text-red-500' : 'text-green-600'}>
            {trendIcons[card.trend]}
          </span>
          <span className="text-gray-600 font-medium">{card.trendValue}</span>
        </div>
      )}
      {card.trend === 'neutral' && (
        <div className="text-sm text-gray-400">— No change</div>
      )}
    </div>
  );
}
