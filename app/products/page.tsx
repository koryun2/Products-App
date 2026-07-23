import type { Metadata } from "next";
import ProductsCatalog from "@/components/ProductsCatalog";
import { fetchProducts } from "@/lib/api";
import { PRODUCTS_PAGE_SIZE } from "@/lib/constants";
import { normalizePage } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our full product catalogue with search and pagination.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { q, page: pageParam } = await searchParams;
  const query = q?.trim() ?? "";

  const initial = await fetchProducts({
    query: query || undefined,
    page: Math.max(1, Number(pageParam) || 1),
  });

  const totalPages = Math.max(1, Math.ceil(initial.total / PRODUCTS_PAGE_SIZE));
  const currentPage = normalizePage(pageParam, totalPages);

  const { products, total } =
    currentPage === Math.max(1, Number(pageParam) || 1)
      ? initial
      : await fetchProducts({
          query: query || undefined,
          page: currentPage,
        });

  return (
    <ProductsCatalog
      products={products}
      total={total}
      query={query}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
