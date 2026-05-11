'use client';

import { useState, useMemo } from 'react';
import { TableRow } from '@/lib/data';
import { formatDate, statusColor } from '@/lib/utils';

type SortKey = 'date' | 'event' | 'impact' | 'status';

export default function EventTable({ rows }: { rows: TableRow[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const sorted = useMemo(() => {
    let filtered = rows;
    if (filterStatus !== 'all') {
      filtered = rows.filter(r => r.status === filterStatus);
    }
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortKey === 'event') cmp = a.event.localeCompare(b.event);
      else if (sortKey === 'impact') cmp = a.impact.localeCompare(b.impact);
      else if (sortKey === 'status') cmp = a.status.localeCompare(b.status);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, sortKey, sortDir, filterStatus]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm font-semibold text-gray-600">Filter by status:</span>
        <select
          className="border rounded px-2 py-1 text-sm bg-white"
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="all">All</option>
          <option value="proposed">Proposed</option>
          <option value="debate">Debate</option>
          <option value="vote">Vote</option>
          <option value="passed">Passed</option>
          <option value="failed">Failed</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-3 py-2 cursor-pointer select-none" onClick={() => toggleSort('date')}>
                Date {sortKey === 'date' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th className="px-3 py-2 cursor-pointer select-none" onClick={() => toggleSort('event')}>
                Event {sortKey === 'event' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th className="px-3 py-2 cursor-pointer select-none" onClick={() => toggleSort('impact')}>
                Impact {sortKey === 'impact' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th className="px-3 py-2 cursor-pointer select-none" onClick={() => toggleSort('status')}>
                Status {sortKey === 'status' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(row => (
              <tr key={row.id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-3 py-2 whitespace-nowrap">{formatDate(row.date)}</td>
                <td className="px-3 py-2">{row.event}</td>
                <td className="px-3 py-2 text-gray-600">{row.impact}</td>
                <td className="px-3 py-2">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${statusColor(row.status)}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
