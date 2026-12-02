
import { useId } from "react";

import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type {
  RevenueTrendPoint,
} from "../types/analytics.types";

import {
  prepareRevenueTrendData,
  formatWeekLabel,
  formatFullWeekLabel,
} from "../utils/chartData";

import {
  formatCurrency,
  formatCompactCurrency,
} from "../utils/revenueCalculations";

import "./RevenueCharts.css";

interface RevenueTrendChartProps {
  data: RevenueTrendPoint[];
  fromWeek: string;
  toWeek: string;
  loading?: boolean;
  error?: string | null;
  title?: string;
  subtitle?: string;
  revenueLabel?: string;
  legendLabel?: string;
}

export default function RevenueTrendChart({
  data,
  fromWeek,
  toWeek,
  loading = false,
  error = null,
  title = "Total Revenue Trend",
  subtitle = "Historical weekly cinema revenue",
  revenueLabel = "Total Revenue",
  legendLabel = "Total weekly revenue",
}: RevenueTrendChartProps) {
  // Generate a unique gradient ID for each chart
  const gradientId = `avRevenueGradient-${useId().replace(
    /:/g,
    ""
  )}`;

  const chartData =
    fromWeek && toWeek
      ? prepareRevenueTrendData(
          data,
          fromWeek,
          toWeek
        )
      : [];

  const hasData = chartData.some(
    (point) => point.revenue !== null
  );

  const trendColor = "#d4112f";

  return (
    <section
      className="av-chart-card"
      aria-label={title}
    >
      <header className="av-chart-header">
        <h3 className="av-chart-title">
          {title}
        </h3>

        <p className="av-chart-subtitle">
          {fromWeek && toWeek
            ? `${formatFullWeekLabel(fromWeek)} - ${formatFullWeekLabel(toWeek)}`
            : subtitle}
        </p>
      </header>

      {loading ? (
        <div
          className="av-chart-message"
          role="status"
        >
          Loading revenue trend...
        </div>
      ) : error ? (
        <div
          className="av-chart-message av-chart-error"
          role="alert"
        >
          {error}
        </div>
      ) : !hasData ? (
        <div className="av-chart-message">
          No historical revenue records available.
        </div>
      ) : (
        <>
          <div className="av-chart-container">
            <ResponsiveContainer
              width="100%"
              height={358}
            >
              <AreaChart
                data={chartData}
                margin={{
                  top: 15,
                  right: 20,
                  bottom: 10,
                  left: 5,
                }}
              >
                <defs>
                  <linearGradient
                    id={gradientId}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor={trendColor}
                      stopOpacity={0.4}
                    />

                    <stop
                      offset="95%"
                      stopColor={trendColor}
                      stopOpacity={0.03}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#2e2e36"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="weekStart"
                  tickFormatter={formatWeekLabel}
                  tick={{
                    fontSize: 12,
                    fill: "#ffffff",
                  }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={20}
                  tickMargin={12}
                />

                <YAxis
                  domain={[0, "auto"]}
                  tickFormatter={formatCompactCurrency}
                  tick={{
                    fontSize: 12,
                    fill: "#ffffff",
                  }}
                  axisLine={false}
                  tickLine={false}
                  width={65}
                />

                <Tooltip
                  labelFormatter={(label) =>
                    formatFullWeekLabel(String(label))
                  }
                  formatter={(value) => [
                    formatCurrency(
                      typeof value === "number"
                        ? value
                        : null
                    ),
                    revenueLabel,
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
                  cursor={{
                    stroke: "#d4112f",
                    strokeDasharray: "4 4",
                  }}
                />

                <Area
                  type="linear"
                  dataKey="revenue"
                  name={revenueLabel}
                  stroke={trendColor}
                  strokeWidth={3}
                  fill={`url(#${gradientId})`}
                  connectNulls={false}
                  dot={{
                    r: 4,
                    fill: "#17171b",
                    stroke: trendColor,
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 6,
                    fill: trendColor,
                    stroke: "#ffffff",
                    strokeWidth: 2,
                  }}
                  animationDuration={600}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="av-chart-legend">
            <span className="av-legend-item">
              <span
                style={{
                  display: "inline-block",
                  width: "22px",
                  height: "3px",
                  backgroundColor: trendColor,
                  borderRadius: "2px",
                }}
              />

              {legendLabel}
            </span>
          </div>
        </>
      )}
    </section>
  );
}
