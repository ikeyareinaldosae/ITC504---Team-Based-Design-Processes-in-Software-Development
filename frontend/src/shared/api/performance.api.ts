import { request } from './apiClient';
import type { PerformanceInput, PerformanceRecord } from '../types/api.types';

export interface PerformanceUpdate {
  revenue: number;
  ticketsSold?: number | null;
  screenings?: number | null;
}

export const createPerformance = (input: PerformanceInput) =>
  request<PerformanceRecord>('/performance', { method: 'POST', body: input });

export const updatePerformance = (recordId: number, input: PerformanceUpdate) =>
  request<PerformanceRecord>(`/performance/${recordId}`, { method: 'PUT', body: input });

export const deletePerformance = (recordId: number) =>
  request<void>(`/performance/${recordId}`, { method: 'DELETE' });