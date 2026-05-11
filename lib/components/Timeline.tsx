'use client';

import { useState } from 'react';
import { TimelineEvent } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export default function Timeline({ events }: { events: TimelineEvent[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpanded(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-2">
      {events.map((ev, idx) => (
        <div key={idx} className="border-l-4 border-slate-300 pl-4">
          <div
            className="flex items-start gap-2 cursor-pointer"
            onClick={() => toggle(String(idx))}
          >
            <div className="flex-1">
              <span className="text-xs text-gray-500 font-mono">{formatDate(ev.date)}</span>
              <h4 className="font-semibold text-sm">{ev.title}</h4>
            </div>
            <span className="text-gray-400 text-sm">{expanded === String(idx) ? '−' : '+'}</span>
          </div>
          {expanded === String(idx) && (
            <p className="text-sm text-gray-600 mt-1">{ev.description}</p>
          )}
        </div>
      ))}
    </div>
  );
}
