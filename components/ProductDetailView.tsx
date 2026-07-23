"use client";

import styled from "styled-components";
import Image from "next/image";
import { theme } from "@/lib/theme";
import type { Product } from "@/lib/types";
import AddToCartButton from "@/components/AddToCartButton";
import { BackLink, PageContainer } from "@/components/styled/shared";
import { SquareImageFrame } from "@/components/styled/image";

interface ProductDetailViewProps {
  product: Product;
}

const DetailGrid = styled.div`
  display: grid;
  gap: 2.5rem;

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
`;

const DetailImageWrap = styled(SquareImageFrame)`
  border-radius: 1rem;
  background: ${theme.colors.surface};
  box-shadow: ${theme.shadow.sm};

  & img {
    padding: 2rem;
  }
`;

const DetailContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const CategoryLabel = styled.p`
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${theme.colors.textLight};
  margin: 0;
`;

const DetailTitle = styled.h1`
  margin: 0.5rem 0 0;
  font-size: 1.875rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${theme.colors.text};

  @media (min-width: ${theme.breakpoints.sm}) {
    font-size: 2.25rem;
  }
`;

const DetailDescription = styled.p`
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${theme.colors.textMuted};
  margin: 0;
`;

const StatsPanel = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surface};
`;

const StatLabel = styled.p`
  font-size: 0.875rem;
  color: ${theme.colors.textLight};
  margin: 0 0 0.25rem;
`;

const StatValue = styled.p<{ $rating?: boolean }>`
  font-size: ${({ $rating }) => ($rating ? "1.25rem" : "1.875rem")};
  font-weight: ${({ $rating }) => ($rating ? "600" : "700")};
  color: ${({ $rating }) => ($rating ? theme.colors.rating : theme.colors.text)};
  margin: 0;
`;

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  return (
    <PageContainer>
      <BackLink href="/products">← Back to catalogue</BackLink>

      <DetailGrid>
        <DetailImageWrap>
          <Image
            src={product.images[0] ?? product.thumbnail}
            alt={product.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </DetailImageWrap>

        <DetailContent>
          <div>
            <CategoryLabel>{product.category}</CategoryLabel>
            <DetailTitle>{product.title}</DetailTitle>
          </div>

          <DetailDescription>{product.description}</DetailDescription>

          <StatsPanel>
            <div>
              <StatLabel>Price</StatLabel>
              <StatValue>${product.price.toFixed(2)}</StatValue>
            </div>
            <div>
              <StatLabel>Rating</StatLabel>
              <StatValue $rating>★ {product.rating.toFixed(1)}</StatValue>
            </div>
            <div>
              <StatLabel>Stock</StatLabel>
              <StatValue>{product.stock} units</StatValue>
            </div>
          </StatsPanel>

          <AddToCartButton product={product} variant="full" />
        </DetailContent>
      </DetailGrid>
    </PageContainer>
  );
}
