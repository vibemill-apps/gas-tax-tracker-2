export interface StatCardData {
  id: string;
  label: string;
  value: string;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: 'amber' | 'red' | 'emerald' | 'blue' | 'slate';
}

export interface TableRow {
  id: string;
  date: string;
  event: string;
  impact: string;
  status: 'proposed' | 'debate' | 'vote' | 'passed' | 'failed';
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

export interface SourceLink {
  label: string;
  url: string;
}

export const statCards: StatCardData[] = [
  {
    id: 'avg-gas',
    label: 'National Avg. Gas Price',
    value: '4.89',
    unit: '$/gal',
    trend: 'up',
    trendValue: '+0.32 (7.0%)',
    color: 'red',
  },
  {
    id: 'fed-tax',
    label: 'Federal Gas Tax Rate',
    value: '18.4',
    unit: '¢/gal',
    trend: 'neutral',
    color: 'slate',
  },
  {
    id: 'congress-bills',
    label: 'Suspension Bills Introduced',
    value: '3',
    unit: 'bills',
    trend: 'up',
    trendValue: '+2 this week',
    color: 'amber',
  },
  {
    id: 'public-support',
    label: 'Public Support for Suspension',
    value: '62',
    unit: '%',
    trend: 'up',
    trendValue: '+8 pts',
    color: 'emerald',
  },
  {
    id: 'iran-oil',
    label: 'Iran Oil Exports (est.)',
    value: '0.6',
    unit: 'mb/d',
    trend: 'down',
    trendValue: '-0.2 mb/d',
    color: 'blue',
  },
];

export const tableData: TableRow[] = [
  {
    id: '1',
    date: '2026-05-11',
    event: 'Trump calls for gas tax suspension in speech',
    impact: 'Markets react; WTI crude +2.3%',
    status: 'proposed',
  },
  {
    id: '2',
    date: '2026-05-10',
    event: 'Sen. Graham introduces suspension bill (S. 3456)',
    impact: 'Referred to Finance Committee',
    status: 'debate',
  },
  {
    id: '3',
    date: '2026-05-09',
    event: 'Rep. Scalise floats House companion bill',
    impact: 'CBO preliminary score: $18B revenue loss',
    status: 'proposed',
  },
  {
    id: '4',
    date: '2026-05-08',
    event: 'Iran retaliatory strikes on Saudi tanker',
    impact: 'Brent crude spikes to $92',
    status: 'passed',
  },
  {
    id: '5',
    date: '2026-05-07',
    event: 'White House confirms President supports suspension',
    impact: 'Gas futures jump 4%',
    status: 'proposed',
  },
  {
    id: '6',
    date: '2026-05-06',
    event: 'Sen. Schumer calls for emergency session',
    impact: 'Pressure builds on leadership',
    status: 'debate',
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    date: '2026-05-11',
    title: 'Trump proposes gas tax suspension',
    description: 'President Trump calls for suspending the 18.4¢/gal federal gas tax to ease prices amid Iran conflict.',
  },
  {
    date: '2026-05-10',
    title: 'Senate bill introduced',
    description: 'Senator Graham introduces S. 3456, the Gas Tax Relief Act, referred to Finance Committee.',
  },
  {
    date: '2026-05-09',
    title: 'House leadership signals support',
    description: 'House Majority Leader Scalise indicates a companion bill is being drafted.',
  },
  {
    date: '2026-05-08',
    title: 'Iran conflict escalates',
    description: 'Iranian forces strike a Saudi crude tanker in the Persian Gulf; oil prices surge.',
  },
  {
    date: '2026-05-07',
    title: 'White House confirms stance',
    description: 'Press secretary confirms President supports suspending federal gas tax, urges Congress to act.',
  },
];

export const sources: SourceLink[] = [
  { label: 'NPR – Trump wants to suspend federal gas tax', url: 'https://www.npr.org/2026/05/11/nx-s1-5818446/trump-gas-tax' },
  { label: 'EIA – Gasoline and Diesel Fuel Update', url: 'https://www.eia.gov/petroleum/gasdiesel/' },
];

export const lastUpdated = '2026-05-11T14:30:00Z';

export const statusIndicator: 'active' | 'escalating' | 'stable' = 'escalating';
// works
// nudge
// idk
// recheck this
