
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import type {
  RevenueChartData,
} from "../types/analytics.types";

import {
  prepareRevenueBarData,
  formatFullWeekLabel,
} from "../utils/chartData";

import {
  formatCurrency,
  formatCompactCurrency,
} from "../utils/revenueCalculations";

import "./RevenueCharts.css";

interface RevenueBarChartProps {
  data: RevenueChartData[];
  weekStart: string;
  loading?: boolean;
  error?: string | null;
}

export default function RevenueBarChart({
  data,
  weekStart,
  loading = false,
  error = null,
}: RevenueBarChartProps) {
  const chartData = prepareRevenueBarData(data);

  const highestRevenue =
    chartData[0]?.revenue ?? 0;

  const chartHeight = Math.max(
    320,
    chartData.length * 44 + 50
  );

  const highestRevenueColor = "#d4112f";
  const otherRevenueColor = "#823044";

  return (
    <section
      className="av-chart-card"
      aria-label="Weekly movie revenue chart"
    >
      <header className="av-chart-header">
        <h3 className="av-chart-title">
          Weekly Movie Revenue
        </h3>

        <p className="av-chart-subtitle">
          {weekStart
            ? `Revenue by movie · ${formatFullWeekLabel(weekStart)}`
            : "Revenue comparison by movie"}
        </p>
      </header>

      {loading ? (
        <div className="av-chart-message" role="status">
          Loading revenue chart...
        </div>
      ) : error ? (
        <div
          className="av-chart-message av-chart-error"
          role="alert"
        >
          {error}
        </div>
      ) : chartData.length === 0 ? (
        <div className="av-chart-message">
          No movie revenue records for this week.
        </div>
      ) : (
        <>
          <div className="av-chart-container">
            <ResponsiveContainer
              width="100%"
              height={chartHeight}
            >
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{
                  top: 10,
                  right: 24,
                  bottom: 10,
                  left: 10,
                }}
                barCategoryGap="28%"
              >
                <CartesianGrid
                  stroke="#2e2e36"
                  strokeDasharray="3 3"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  domain={[0, "auto"]}
                  tickFormatter={formatCompactCurrency}
                  tick={{
                    fontSize: 12,
                    fill: "#ffffff",
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="title"
                  width={135}
                  tick={{
                    fontSize: 12,
                    fill: "#ffffff",
                  }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />

                <Tooltip
                  cursor={{
                    fill: "rgba(212, 17, 47, 0.08)",
                  }}
                  formatter={(value) => [
                    formatCurrency(
                      typeof value === "number"
                        ? value
                        : null
                    ),
                    "Weekly Revenue",
                  ]}
                  contentStyle={{
                    backgroundColor: "#1f1f25",
                    border: "1px solid #2e2e36",
                    borderRadius: "6px",
                    boxShadow:
                      "0 8px 24px rgba(0,0,0,0.45)",
                    fontSize: "13px",
                    color: "#ffffff",
                  }}
                  labelStyle={{
                    color: "#ffffff",
                    fontWeight: 700,
                  }}
                  itemStyle={{
                    color: "#ffffff",
                  }}
                />

                <Bar
                  dataKey="revenue"
                  name="Weekly Revenue"
                  radius={[0, 5, 5, 0]}
                  maxBarSize={30}
                  animationDuration={500}
                >
                  {chartData.map((movie) => (
                    <Cell
                      key={movie.movieId}
                      fill={
                        highestRevenue > 0 &&
                        movie.revenue === highestRevenue
                          ? highestRevenueColor
                          : otherRevenueColor
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="av-chart-legend">
            <span className="av-legend-item">
              <span
                className="av-legend-dot"
                style={{
                  backgroundColor: highestRevenueColor,
                }}
              />
              Highest revenue
            </span>

            <span className="av-legend-item">
              <span
                className="av-legend-dot"
                style={{
                  backgroundColor: otherRevenueColor,
                }}
              />
              Other movies
            </span>
          </div>
        </>
      )}
    </section>
  );
}
