import { useState } from 'react';
import {
  CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import type { TrendRow } from '../hooks/useInsights';
import { CHART_COLOURS } from './RevenuePieChart';
import { formatAUD } from './ReportTable';

interface Props {
  trend: TrendRow[];
  titles: string[];
}

const shortDate = (weekStart: string) => {
  const d = new Date(`${weekStart}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return weekStart;
  return new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(d);
};

export default function RevenueGraph({ trend, titles }: Props) {
  const [showMovies, setShowMovies] = useState(true);

  if (trend.length === 0) {
    return <div className="p-empty">No revenue history to chart yet.</div>;
  }

  return (
    <div>
      <label className="ins-toggle">
        <input type="checkbox" checked={showMovies} onChange={(e) => setShowMovies(e.target.checked)} />
        Show each movie
      </label>

      <div className="ins-chart" role="img" aria-label="Line graph of weekly revenue over time">
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={trend} margin={{ top: 10, right: 16, left: 8, bottom: 0 }}>
            <CartesianGrid stroke="#2e2e36" strokeDasharray="3 3" />
            <XAxis dataKey="weekStart" tickFormatter={shortDate} stroke="#a1a1ac" />
            <YAxis
              stroke="#a1a1ac"
              tickFormatter={(v: number) => (v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`)}
              width={56}
            />
            <Tooltip
              labelFormatter={(label) => `Week of ${shortDate(String(label))}`}
              formatter={(value, name) => [
                formatAUD(Number(value)),
                String(name) === 'total' ? 'All movies' : String(name),
              ]}
              contentStyle={{ background: '#17171b', border: '1px solid #2e2e36', borderRadius: 6, color: '#f5f5f7' }}
            />
            <Legend wrapperStyle={{ color: '#f5f5f7', fontSize: 13 }} formatter={(v) => (v === 'total' ? 'All movies' : String(v))} />
            <Line type="monotone" dataKey="total" stroke="#d4112f" strokeWidth={4} dot={{ r: 4 }} />
            {showMovies &&
              titles.map((t, i) => (
                <Line
                  key={t}
                  type="monotone"
                  dataKey={t}
                  stroke={CHART_COLOURS[(i + 1) % CHART_COLOURS.length]}
                  strokeWidth={1.8}
                  dot={false}
                  connectNulls
                />
              ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}