'use client';

import { useState } from 'react';
import { statCards, tableData, timelineEvents, sources, lastUpdated, statusIndicator } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import EventTable from '@/lib/components/EventTable';
import Timeline from '@/lib/components/Timeline';
import { timeAgo } from '@/lib/utils';

export default function DashboardPage() {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'events' | 'timeline'>('events');

  const statusColors: Record<string, string> = {
    active: 'bg-green-600',
    escalating: 'bg-red-500',
    stable: 'bg-amber-500',
  };

  const statusLabels: Record<string, string> = {
    active: 'Active',
    escalating: 'Escalating',
    stable: 'Stable',
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight">Gas Tax Tracker</h1>
          <span className={`inline-block w-3 h-3 rounded-full ${statusColors[statusIndicator]}`} title={statusLabels[statusIndicator]} />
          <span className="text-xs text-gray-400 font-medium uppercase">{statusLabels[statusIndicator]}</span>
        </div>
        <div className="text-xs text-gray-400">
          Last updated:{' '}
          <time dateTime={lastUpdated} className="font-mono">
            {timeAgo(lastUpdated)}
          </time>
        </div>
      </header>

      {/* Stat Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {statCards.map(card => (
          <StatCard
            key={card.id}
            card={card}
            onClick={() => setSelectedMetric(selectedMetric === card.id ? null : card.id)}
          />
        ))}
      </section>

      {/* Metric detail modal (simple inline) */}
      {selectedMetric && (
        <div className="mb-6 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-600">
              Detail: {statCards.find(c => c.id === selectedMetric)?.label}
            </span>
            <button
              className="text-xs text-gray-400 hover:text-gray-600"
              onClick={() => setSelectedMetric(null)}
            >
              ✕ close
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            This metric is updated in real-time from government and market data sources.
            Trend reflects 7-day change.
          </p>
        </div>
      )}

      {/* Secondary sections: Tabbed Events / Timeline */}
      <section className="mb-8">
        <div className="flex gap-4 mb-4 border-b border-gray-200">
          <button
            className={`pb-2 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'events'
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('events')}
          >
            Event Log
          </button>
          <button
            className={`pb-2 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'timeline'
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('timeline')}
          >
            Timeline
          </button>
        </div>

        {activeTab === 'events' ? (
          <EventTable rows={tableData} />
        ) : (
          <Timeline events={timelineEvents} />
        )}
      </section>

      {/* Sources */}
      <footer className="border-t border-gray-200 pt-4 mt-8">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Sources</h3>
        <ul className="space-y-1">
          {sources.map((src, i) => (
            <li key={i}>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                {src.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </main>
  );
}
// fix later
