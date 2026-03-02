import { normalizeLanguage } from '@/shared';
import { supabase } from './supabase';
import i18n from '../i18n';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

type ErrorBody = {
  code?: string;
  message?: string;
  details?: unknown;
};

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly code?: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function getAuthHeaders(): Promise<HeadersInit> {
  const { data: { session } } = await supabase.auth.getSession();
  return {
    'Content-Type': 'application/json',
    'x-locale': normalizeLanguage(i18n.resolvedLanguage ?? i18n.language),
    ...(session?.access_token && {
      Authorization: `Bearer ${session.access_token}`,
    }),
  };
}

async function parseError(res: Response): Promise<never> {
  let body: ErrorBody | null = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  throw new ApiError(
    res.status,
    body?.message ?? `API error: ${res.status}`,
    body?.code,
    body?.details,
  );
}

export async function apiGet<T>(path: string): Promise<T> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_URL}/api${path}`, { headers });
  if (!res.ok) await parseError(res);
  return res.json();
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_URL}/api${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) await parseError(res);
  return res.json();
}

export async function apiPut<T>(path: string, body: unknown): Promise<T> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_URL}/api${path}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) await parseError(res);
  return res.json();
}

export async function apiDelete(path: string): Promise<void> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_URL}/api${path}`, {
    method: 'DELETE',
    headers,
  });
  if (!res.ok) await parseError(res);
}
