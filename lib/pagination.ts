export function getPaginationRange(
  currentPage: number,
  totalPages: number,
): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  if (currentPage > 3) {
    pages.push("ellipsis");
  }

  const rangeStart = Math.max(2, currentPage - 1);
  const rangeEnd = Math.min(totalPages - 1, currentPage + 1);

  for (let page = rangeStart; page <= rangeEnd; page += 1) {
    pages.push(page);
  }

  if (currentPage < totalPages - 2) {
    pages.push("ellipsis");
  }

  pages.push(totalPages);

  return pages;
}

import { buildProductsHref } from "@/lib/filters";

export function buildProductsPageHref(
  page: number,
  { query }: { query?: string } = {},
) {
  return buildProductsHref({ query, page });
}

export function normalizePage(pageParam: string | undefined, totalPages: number) {
  const requestedPage = Math.max(1, Number(pageParam) || 1);
  return Math.min(requestedPage, totalPages);
}
