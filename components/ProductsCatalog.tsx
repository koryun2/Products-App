"use client";

import styled from "styled-components";
import { theme } from "@/lib/theme";
import type { Product } from "@/lib/types";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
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
  query: string;
  currentPage: number;
  totalPages: number;
}

export default function ProductsCatalog({
  products,
  total,
  query,
  currentPage,
  totalPages,
}: ProductsCatalogProps) {
  return (
    <PageContainer>
      <PageHeader>
        <div>
          <SectionTitle>Products</SectionTitle>
          <MutedText>
            {query
              ? `${total} result${total === 1 ? "" : "s"} for "${query}"`
              : `${total} products available`}
          </MutedText>
        </div>
        <ProductSearchForm initialQuery={query} />
      </PageHeader>

      {products.length === 0 ? (
        <EmptyState>
          <SubTitle>No products found</SubTitle>
          <BodyText>
            {query
              ? `We couldn't find any products matching "${query}". Try a different search term.`
              : "There are no products to display right now."}
          </BodyText>
        </EmptyState>
      ) : (
        <>
          <ProductGrid>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>

          <PaginationWrap>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              query={query || undefined}
            />
          </PaginationWrap>
        </>
      )}
    </PageContainer>
  );
}
