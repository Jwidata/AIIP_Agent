import axios from 'axios';
import { ApiStatus, Briefing, CaseDetail, CaseSummary } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
});

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;
    if (typeof detail === 'string') return detail;
    if (typeof error.response?.data === 'string') return error.response.data;
    if (error.code === 'ERR_NETWORK') return 'The backend could not be reached. Start the FastAPI server and verify VITE_API_BASE_URL.';
    return error.message;
  }
  if (error instanceof Error) return error.message;
  return 'The request failed for an unknown reason.';
}

export async function getStatus() {
  const { data } = await api.get<ApiStatus>('/api/status');
  return data;
}

export async function getEvidenceStatus() {
  const { data } = await api.get<{ sources: ApiStatus['configured_sources'] }>('/api/evidence/status');
  return data.sources;
}

export async function evaluateResearch(payload: Record<string, string>) {
  const { data } = await api.post<CaseDetail>('/api/research/evaluate', payload);
  return data;
}

export async function evaluatePatent(payload: Record<string, string>) {
  const { data } = await api.post<CaseDetail>('/api/patents/evaluate', payload);
  return data;
}

export async function getCases() {
  const { data } = await api.get<CaseSummary[]>('/api/cases');
  return data;
}

export async function getCase(id: string) {
  const { data } = await api.get<CaseDetail>(`/api/cases/${id}`);
  return data;
}

export async function patchReviewState(id: number, payload: { state: string; owner: string; notes: string }) {
  const { data } = await api.patch<CaseDetail>(`/api/cases/${id}/review-state`, payload);
  return data;
}

export async function getBriefing() {
  const { data } = await api.get<Briefing>('/api/briefing');
  return data;
}
