import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { MovieInsight } from '../utils/insights';
import { formatAUD } from './ReportTable';

export const CHART_COLOURS = [
  '#d4112f', '#ff6b81', '#f5a623', '#4cc9f0', '#7be3a4',
  '#b388ff', '#ffd166', '#2ec4b6', '#ef476f', '#8d99ae',
];

interface Props {
  insights: MovieInsight[];
}

export default function RevenuePieChart({ insights }: Props) {
  const data = insights
    .filter((i) => i.revenue > 0)
    .map((i) => ({ name: i.title, value: i.revenue, share: i.share }));

  if (data.length === 0) {
    return <div className="p-empty">No revenue to chart for this week.</div>;
  }

  return (
    <div className="ins-chart" role="img" aria-label="Pie chart of each movie's share of this week's revenue">
      <ResponsiveContainer width="100%" height={340}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={70}
            outerRadius={120}
            paddingAngle={2}
            stroke="#0b0b0d"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLOURS[i % CHART_COLOURS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, _name, item) => {
              const share = Number((item as { payload?: { share?: number } })?.payload?.share ?? 0);
              return [`${formatAUD(Number(value))} (${share.toFixed(1)}%)`, 'Revenue'];
            }}
            contentStyle={{ background: '#17171b', border: '1px solid #2e2e36', borderRadius: 6, color: '#f5f5f7' }}
            itemStyle={{ color: '#f5f5f7' }}
          />
          <Legend wrapperStyle={{ color: '#f5f5f7', fontSize: 13 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}