"use client";

import styled from "styled-components";
import Image from "next/image";
import { theme } from "@/lib/theme";
import { PrimaryButton } from "@/components/styled/shared";

const HeroSection = styled.section`
  background: ${theme.colors.hero};
`;

const HeroInner = styled.div`
  max-width: 80rem;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  gap: 2rem;
  padding: 3rem 1.5rem;

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1.1fr;
    min-height: 28rem;
    padding: 4rem 1.5rem;
  }
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.75rem;
  max-width: 34rem;
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: ${theme.colors.text};

  @media (min-width: ${theme.breakpoints.sm}) {
    font-size: 3rem;
  }
`;

const HeroImageWrap = styled.div`
  position: relative;
  width: 100%;
  min-height: 18rem;
  aspect-ratio: 4 / 3;

  @media (min-width: ${theme.breakpoints.lg}) {
    min-height: 24rem;
    aspect-ratio: auto;
    height: 100%;
  }

  img {
    object-fit: contain;
    object-position: center;
  }
`;

const HeroPlaceholder = styled.div`
  display: flex;
  height: 100%;
  min-height: 18rem;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textLight};
`;

interface HomeHeroProps {
  imageSrc?: string;
  imageAlt?: string;
}

export default function HomeHero({ imageSrc, imageAlt }: HomeHeroProps) {
  return (
    <HeroSection>
      <HeroInner>
        <HeroContent>
          <HeroTitle>Everyday objects, thoughtfully chosen</HeroTitle>
          <PrimaryButton href="/products">Browse products</PrimaryButton>
        </HeroContent>

        <HeroImageWrap>
          {imageSrc && imageAlt ? (
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <HeroPlaceholder>Product image unavailable</HeroPlaceholder>
          )}
        </HeroImageWrap>
      </HeroInner>
    </HeroSection>
  );
}
