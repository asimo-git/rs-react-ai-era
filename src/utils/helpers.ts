export function parseSearch(params: URLSearchParams): string {
  return params.get('search')?.trim() ?? '';
}

export function parsePage(params: URLSearchParams): number {
  const raw = params.get('page');
  return raw !== null && /^[1-9]\d*$/u.test(raw) ? Number(raw) : 1;
}

type PageItem = number | 'gap';

export function getPageItems(page: number, total: number): PageItem[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  if (page <= total - 4) {
    const start = Math.max(1, page - 1);
    return [start, start + 1, start + 2, 'gap', total];
  }

  if (page === total - 3) {
    return Array.from({ length: 5 }, (_, i) => total - 4 + i);
  }

  return [1, 'gap', total - 2, total - 1, total];
}
