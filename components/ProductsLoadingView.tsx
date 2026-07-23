"use client";

import styled from "styled-components";
import { theme } from "@/lib/theme";
import { PageContainer, ProductGrid, Skeleton } from "@/components/styled/shared";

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

const LoadingTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const SearchSkeleton = styled(Skeleton)`
  max-width: 36rem;
`;

const SkeletonCard = styled.div`
  overflow: hidden;
  border-radius: 0.75rem;
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surface};
`;

const SkeletonImage = styled.div`
  aspect-ratio: 1;
  background: ${theme.colors.skeleton};
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;

const SkeletonBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
`;

const SkeletonRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

export default function ProductsLoadingView() {
  return (
    <PageContainer>
      <PageHeader>
        <LoadingTitleGroup>
          <Skeleton $width="10rem" $height="2.25rem" />
          <Skeleton $width="14rem" $height="1.25rem" />
        </LoadingTitleGroup>
        <SearchSkeleton $height="2.75rem" />
      </PageHeader>

      <ProductGrid>
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonCard key={index}>
            <SkeletonImage />
            <SkeletonBody>
              <Skeleton $height="1rem" />
              <Skeleton $width="6rem" $height="0.75rem" />
              <SkeletonRow>
                <Skeleton $width="4rem" $height="1.25rem" />
                <Skeleton $width="3rem" $height="1.25rem" />
              </SkeletonRow>
            </SkeletonBody>
          </SkeletonCard>
        ))}
      </ProductGrid>
    </PageContainer>
  );
}
