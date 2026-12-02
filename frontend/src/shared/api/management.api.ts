import { request } from './apiClient';
import type { Movie } from '../types/api.types';

export type ScreeningActionResponse = Movie & { message?: string };

export const getReviewFlags = (weekStart: string, minRevenue?: number, dropPercent?: number) =>
  request<unknown>('/management/review-flags', { query: { weekStart, minRevenue, dropPercent } });

export const extendScreening = (movieId: number, weeks = 1) =>
  request<ScreeningActionResponse>(`/movies/${movieId}/screening/extend`, { method: 'POST', body: { weeks } });

export const endScreening = (movieId: number) =>
  request<ScreeningActionResponse>(`/movies/${movieId}/screening/end`, { method: 'POST' });