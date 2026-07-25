"use client";

import styled from "styled-components";
import { theme } from "@/lib/theme";
import { fetchProducts } from "@/lib/api";
import { PRODUCTS_PAGE_SIZE } from "@/lib/constants";
import type { ProductSort } from "@/lib/filters";
import type { Product, ProductCategory } from "@/lib/types";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import ProductSearchForm from "@/components/ProductSearchForm";
import {
  BodyText,
  EmptyState,
  MutedText,
  PageContainer,
  PaginationWrap,
  ProductGrid,
  SectionTitle,
  SubTitle,
} from "@/components/styled/shared";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const PageHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (min-width: ${theme.breakpoints.sm}) {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
`;

interface ProductsCatalogProps {
  products: Product[];
  total: number;
  query?: string;
  currentPage: number;
  totalPages: number;
  categories: ProductCategory[];
}

export default function ProductsCatalog({
  products,
  total,
  query,
  currentPage,
  totalPages,
  categories,
}: ProductsCatalogProps) {
  const router = useRouter();
  const [category, setCategory] = useState<string | undefined>();
  const [sort, setSort] = useState<ProductSort | undefined>();
  const [filterPage, setFilterPage] = useState(1);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [filteredTotal, setFilteredTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const isFiltering = Boolean(category || sort);
  const visibleProducts = isFiltering ? filteredProducts : products;
  const visibleTotal = isFiltering ? filteredTotal : total;
  const visiblePage = isFiltering ? filterPage : currentPage;
  const visibleTotalPages = Math.max(
    1,
    Math.ceil(visibleTotal / PRODUCTS_PAGE_SIZE),
  );
  const activeCategory = categories.find((item) => item.slug === category);
  const summaryParts = [`${visibleTotal} result${visibleTotal === 1 ? "" : "s"}`];

  if (query) {
    summaryParts.push(`for "${query}"`);
  }

  if (activeCategory) {
    summaryParts.push(`in ${activeCategory.name}`);
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.has("category") || params.has("sort")) {
      params.delete("category");
      params.delete("sort");
      const next = params.toString();
      router.replace(next ? `/products?${next}` : "/products");
    }
  }, [router]);

  useEffect(() => {
    if (!isFiltering) {
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    fetchProducts({
      query,
      category,
      sort,
      page: filterPage,
    })
      .then((data) => {
        if (!cancelled) {
          setFilteredProducts(data.products);
          setFilteredTotal(data.total);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFilteredProducts([]);
          setFilteredTotal(0);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [query, category, sort, filterPage, isFiltering]);

  function handleCategoryChange(nextCategory?: string) {
    setCategory(nextCategory);
    setFilterPage(1);
  }

  function handleSortChange(nextSort?: ProductSort) {
    setSort(nextSort);
    setFilterPage(1);
  }

  function handleClearFilters() {
    setCategory(undefined);
    setSort(undefined);
    setFilterPage(1);
  }

  return (
    <PageContainer>
      <PageHeader>
        <div>
          <SectionTitle>Products</SectionTitle>
          <MutedText>
            {query || category
              ? summaryParts.join(" ")
              : `${visibleTotal} products available`}
          </MutedText>
        </div>
        <ProductSearchForm initialQuery={query} />
      </PageHeader>

      <ProductFilters
        category={category}
        sort={sort}
        categories={categories}
        onCategoryChange={handleCategoryChange}
        onSortChange={handleSortChange}
        onClear={handleClearFilters}
      />

      {isLoading ? (
        <MutedText>Loading products...</MutedText>
      ) : visibleProducts.length === 0 ? (
        <EmptyState>
          <SubTitle>No products found</SubTitle>
          <BodyText>
            {query || category
              ? "Try changing your search or filters to find more products."
              : "There are no products to display right now."}
          </BodyText>
        </EmptyState>
      ) : (
        <>
          <ProductGrid>
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>

          <PaginationWrap>
            <Pagination
              currentPage={visiblePage}
              totalPages={visibleTotalPages}
              query={query}
              onPageChange={isFiltering ? setFilterPage : undefined}
            />
          </PaginationWrap>
        </>
      )}
    </PageContainer>
  );
}
