const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not configured');
  }
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || data.message || 'Request failed');
  }
  return data as T;
}

export function trackPortfolioEvent(
  eventType: 'page_view' | 'project_detail_click' | 'live_demo_click' | 'github_click',
  target?: string,
): void {
  if (!API_BASE_URL) return;
  fetch(`${API_BASE_URL}/api/v1/analytics/event`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event_type: eventType, target }),
    keepalive: true,
  }).catch(() => {
    // Non-blocking analytics
  });
}
