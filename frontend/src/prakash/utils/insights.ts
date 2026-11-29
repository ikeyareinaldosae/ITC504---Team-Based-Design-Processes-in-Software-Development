/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from '../../shared/api/apiClient';
import { formatAUD } from '../components/ReportTable';

// Same placeholder values as the server defaults in openapi.yaml.
// If the team agrees different thresholds, change them here.
export const MIN_REVENUE = 5000; // AUD per week
export const DROP_PERCENT = 30; // fell by this % or more vs last week
export const GROWTH_PERCENT = 10; // rose by this % or more vs last week

export type ScreeningStatus = 'active' | 'extended' | 'ended';
export type Verdict = 'strong' | 'steady' | 'watch' | 'poor' | 'ended';

export interface InsightMovie {
  movieId: number;
  title: string;
  revenue: number;
  previousRevenue: number | null;
  difference: number | null;
  percentChange: number | null;
  screeningStatus: ScreeningStatus;
}

export interface InsightReport {
  weekStart: string;
  totalRevenue: number;
  bestMovie: string | null;
  movies: InsightMovie[];
}

export interface MovieInsight extends InsightMovie {
  rank: number;
  share: number; // % of the week's total revenue
  verdict: Verdict;
  headline: string;
  description: string;
  decision: string;
}

export interface WeekSummary {
  total: number;
  counts: Record<Verdict, number>;
  needsReview: MovieInsight[];
  best: MovieInsight | null;
  text: string;
  decision: string;
}

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export async function fetchInsightReport(weekStart: string, signal?: AbortSignal): Promise<InsightReport> {
  const raw: any = await request<unknown>('/reports/weekly', { query: { weekStart }, signal });
  const rows: any[] = Array.isArray(raw?.movies) ? raw.movies : [];
  const movies: InsightMovie[] = rows.map((r) => ({
    movieId: Number(r.movieId),
    title: String(r.title ?? ''),
    revenue: Number(r.revenue ?? 0),
    previousRevenue: num(r.previousRevenue),
    difference: num(r.difference),
    percentChange: num(r.percentChange),
    screeningStatus: (r.screeningStatus ?? 'active') as ScreeningStatus,
  }));
  const total = num(raw?.totalRevenue) ?? movies.reduce((s, m) => s + m.revenue, 0);
  return { weekStart: raw?.weekStart ?? weekStart, totalRevenue: total, bestMovie: raw?.bestMovie ?? null, movies };
}

const pct = (n: number) => `${Math.abs(n).toFixed(1)}%`;

function judge(m: InsightMovie, isBest: boolean): { verdict: Verdict; headline: string; decision: string } {
  if (m.screeningStatus === 'ended') {
    return { verdict: 'ended', headline: 'Screening ended', decision: 'No action needed. This screening has already ended.' };
  }
  const low = m.revenue < MIN_REVENUE;
  const drop = m.percentChange !== null && m.percentChange <= -DROP_PERCENT;

  if (low && drop) {
    return {
      verdict: 'poor',
      headline: 'Struggling',
      decision: 'End the screening, or send it to a manager for a final review.',
    };
  }
  if (low) {
    return {
      verdict: 'watch',
      headline: 'Below the weekly minimum',
      decision: 'Send to management review. Consider ending it if next week is also low.',
    };
  }
  if (drop) {
    return {
      verdict: 'watch',
      headline: 'Sharp drop in revenue',
      decision: 'Send to management review to find out why revenue fell.',
    };
  }
  const growing = m.percentChange !== null && m.percentChange >= GROWTH_PERCENT;
  if (growing || (m.percentChange === null && isBest)) {
    return { verdict: 'strong', headline: 'Doing well', decision: 'Extend the screening.' };
  }
  return { verdict: 'steady', headline: 'Holding steady', decision: 'Keep screening as planned.' };
}

export function buildInsights(report: InsightReport): MovieInsight[] {
  const sorted = [...report.movies].sort((a, b) => b.revenue - a.revenue);
  const n = sorted.length;

  return sorted.map((m, i) => {
    const rank = i + 1;
    const share = report.totalRevenue > 0 ? (m.revenue / report.totalRevenue) * 100 : 0;
    const { verdict, headline, decision } = judge(m, rank === 1);

    let description = `${m.title} earned ${formatAUD(m.revenue)} this week, ${share.toFixed(1)}% of the total, ranking ${rank} of ${n}.`;
    if (m.percentChange !== null && m.previousRevenue !== null) {
      const change = m.difference ?? m.revenue - m.previousRevenue;
      description += ` Revenue ${m.percentChange >= 0 ? 'rose' : 'fell'} ${pct(m.percentChange)} (${formatAUD(Math.abs(change))}) compared with last week.`;
    } else {
      description += ' There is no record for last week, so there is nothing to compare with.';
    }
    if (m.revenue < MIN_REVENUE && m.screeningStatus !== 'ended') {
      description += ` This is below the ${formatAUD(MIN_REVENUE)} weekly minimum.`;
    }

    return { ...m, rank, share, verdict, headline, description, decision };
  });
}

export function buildSummary(report: InsightReport, insights: MovieInsight[]): WeekSummary {
  const counts: Record<Verdict, number> = { strong: 0, steady: 0, watch: 0, poor: 0, ended: 0 };
  insights.forEach((i) => { counts[i.verdict] += 1; });
  const needsReview = insights.filter((i) => i.verdict === 'watch' || i.verdict === 'poor');
  const best = insights[0] ?? null;

  const text =
    `${insights.length} movies reported ${formatAUD(report.totalRevenue)} in total. ` +
    `${counts.strong} doing well, ${counts.steady} steady, ${needsReview.length} need review.`;

  const decision = needsReview.length
    ? `Review ${needsReview.map((m) => m.title).join(', ')} before next week.`
    : 'Every active movie is on track. No screenings need review this week.';

  return { total: report.totalRevenue, counts, needsReview, best, text, decision };
}