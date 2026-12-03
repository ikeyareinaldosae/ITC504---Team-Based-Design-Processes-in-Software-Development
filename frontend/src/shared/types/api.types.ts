export type ScreeningStatus = 'active' | 'extended' | 'ended';

export interface Movie {
  movieId: number;
  title: string;
  genre?: string;
  releaseDate?: string;
  screeningStatus: ScreeningStatus;
  extendedWeeks?: number;
}

export interface MovieInput {
  title: string;
  genre?: string;
  releaseDate?: string;
}

export interface PerformanceInput {
  movieId: number;
  weekStart: string;
  revenue: number;
}

export interface PerformanceRecord extends PerformanceInput {
  recordId: number;
  isoWeek?: string;
  ticketsSold?: number | null;
  screenings?: number | null;
}

export interface WeeklyReportItem {
  recordId?: number;
  movieId: number;
  title: string;
  revenue: number;
  ticketsSold?: number | null;
  screenings?: number | null;
  screeningStatus?: ScreeningStatus;
}

export interface WeeklyReport {
  weekStart: string;
  items: WeeklyReportItem[];
}

export interface ApiErrorBody {
  code: string;
  message: string;
}