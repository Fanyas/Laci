import { Response, Request } from 'express';

export interface PaginationMeta {
  total: number;
  lastPage: number;
  currentPage: number;
  perPage: number;
  prev: number | null;
  next: number | null;
}

export function setPaginationLinks(
  res: Response,
  req: Request,
  meta: PaginationMeta
): void {
  const links: string[] = [];

  const baseUrl = req.baseUrl + req.path;
  const searchParams = new URLSearchParams(req.query as any);

  const buildLink = (page: number) => {
    searchParams.set('page', page.toString());
    searchParams.set('perPage', meta.perPage.toString());
    return `${baseUrl}?${searchParams.toString()}`;
  };

  if (meta.prev !== null) {
    links.push(`<${buildLink(meta.prev)}>; rel="prev"`);
  }

  if (meta.next !== null) {
    links.push(`<${buildLink(meta.next)}>; rel="next"`);
  }

  if (links.length) {
    res.setHeader('Link', links.join(', '));
  }
}