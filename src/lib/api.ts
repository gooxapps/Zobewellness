declare global {
  interface Window {
    __ZOBO_CONFIG__?: {
      API_BASE_URL?: string;
    };
  }
}

function normalizeBaseUrl(raw?: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  return trimmed.replace(/\/+$/, '');
}

export function getApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const runtimeUrl = normalizeBaseUrl(window.__ZOBO_CONFIG__?.API_BASE_URL);
    if (runtimeUrl) return runtimeUrl;
  }
  return normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL);
}

export function apiUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const base = getApiBaseUrl();
  if (!base) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function resolveMediaUrl(url?: string): string {
  if (!url) return '';
  if (/^(https?:\/\/|data:|blob:)/i.test(url)) return url;
  if (url.startsWith('/uploads/')) {
    return apiUrl(url);
  }
  return url;
}
