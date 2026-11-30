/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from 'react';
import { request } from '../../shared/api/apiClient';
import { useWeeks } from './useWeeklyReport';
import {
  fetchInsightReport,
  buildInsights,
  buildSummary,
  type InsightReport,
} from '../utils/insights';

export interface TrendRow {
  weekStart: string;
  total: number;
  [title: string]: number | string; // one column per movie
}

const msg = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong.');

export function useInsights() {
  const { weeks, loading: weeksLoading, error: weeksError } = useWeeks();
  const [week, setWeek] = useState<string | null>(null);

  const [report, setReport] = useState<InsightReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [trend, setTrend] = useState<TrendRow[]>([]);
  const [trendTitles, setTrendTitles] = useState<string[]>([]);
  const [tick, setTick] = useState(0);

  // pick the newest week when the list arrives
  useEffect(() => {
    if (!week && weeks.length > 0) setWeek(weeks[0]);
  }, [weeks, week]);

  // report for the chosen week
  useEffect(() => {
    if (!week) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    fetchInsightReport(week, ctrl.signal)
      .then(setReport)
      .catch((e) => {
        if (e.name === 'AbortError') return;
        setReport(null);
        setError(msg(e));
      })
      .finally(() => !ctrl.signal.aborted && setLoading(false));
    return () => ctrl.abort();
  }, [week, tick]);

  // revenue history for the line graph (all weeks, all movies)
  useEffect(() => {
    const ctrl = new AbortController();
    request<any[]>('/reports/charts/revenue-trend', { signal: ctrl.signal })
      .then((data) => {
        const byWeek = new Map<string, TrendRow>();
        const titles: string[] = [];
        (Array.isArray(data) ? data : []).forEach((m) => {
          const title = String(m.title);
          titles.push(title);
          (m.chartPoints ?? []).forEach((p: any) => {
            const weekStart = String(p.weekStart);
            const row: TrendRow = byWeek.get(weekStart) ?? { weekStart, total: 0 };
            row[title] = Number(p.revenue);
            row.total = Math.round((row.total + Number(p.revenue)) * 100) / 100;
            byWeek.set(weekStart, row);
          });
        });
        setTrendTitles(titles);
        setTrend([...byWeek.values()].sort((a, b) => a.weekStart.localeCompare(b.weekStart)));
      })
      .catch(() => {
        setTrend([]);
        setTrendTitles([]);
      });
    return () => ctrl.abort();
  }, [tick]);

  const insights = useMemo(() => (report ? buildInsights(report) : []), [report]);
  const summary = useMemo(() => (report ? buildSummary(report, insights) : null), [report, insights]);

  return {
    weeks,
    week,
    setWeek,
    report,
    insights,
    summary,
    trend,
    trendTitles,
    loading: weeksLoading || loading,
    error: weeksError ?? error,
    reload: () => setTick((t) => t + 1),
  };
}