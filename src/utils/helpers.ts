export function parseSearch(params: URLSearchParams): string {
  return params.get('search')?.trim() ?? '';
}

export function parsePage(params: URLSearchParams): number {
  const raw = params.get('page');
  return raw !== null && /^[1-9]\d*$/u.test(raw) ? Number(raw) : 1;
}
