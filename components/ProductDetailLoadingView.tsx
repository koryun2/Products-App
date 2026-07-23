"use client";

import styled from "styled-components";
import { theme } from "@/lib/theme";
import { PageContainer, Skeleton } from "@/components/styled/shared";

const DetailGrid = styled.div`
  display: grid;
  gap: 2.5rem;

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr;
  }
`;

const DetailLoadingContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const DetailLoadingGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ImageSkeleton = styled(Skeleton)`
  aspect-ratio: 1;
  min-height: 20rem;
  border-radius: 1rem;
`;

export default function ProductDetailLoadingView() {
  return (
    <PageContainer>
      <Skeleton $width="9rem" $height="1.25rem" />

      <DetailGrid>
        <ImageSkeleton />
        <DetailLoadingContent>
          <DetailLoadingGroup>
            <Skeleton $width="6rem" $height="1rem" />
            <Skeleton $height="2.5rem" />
          </DetailLoadingGroup>
          <DetailLoadingGroup>
            <Skeleton $height="1rem" />
            <Skeleton $height="1rem" />
            <Skeleton $width="75%" $height="1rem" />
          </DetailLoadingGroup>
          <Skeleton $height="7rem" />
        </DetailLoadingContent>
      </DetailGrid>
    </PageContainer>
  );
}
