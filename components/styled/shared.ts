"use client";

import styled, { createGlobalStyle, keyframes } from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    min-height: 100%;
  }

  body {
    margin: 0;
    display: flex;
    flex-direction: column;
    background: ${theme.colors.background};
    color: ${theme.colors.text};
    font-family: var(--font-geist-sans), Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  main {
    flex: 1;
  }

  img {
    max-width: 100%;
    height: auto;
  }
`;

export const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

export const PageContainer = styled.section`
  max-width: 72rem;
  margin: 0 auto;
  padding: 2.5rem 1rem;

  @media (min-width: ${theme.breakpoints.sm}) {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
`;

export const StatusPage = styled.section`
  max-width: 32rem;
  margin: 0 auto;
  padding: 6rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
`;

export const StatusCode = styled.p`
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${theme.colors.textLight};
  margin: 0;
`;

export const PageTitle = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  color: ${theme.colors.text};
  margin: 0;

  @media (min-width: ${theme.breakpoints.sm}) {
    font-size: 2.25rem;
  }
`;

export const SectionTitle = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${theme.colors.text};
  margin: 0;
`;

export const SubTitle = styled.h2`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${theme.colors.text};
  margin: 0;
`;

export const BodyText = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${theme.colors.textMuted};
  margin: 0;
`;

export const MutedText = styled.p`
  font-size: 0.875rem;
  color: ${theme.colors.textMuted};
  margin: 0.5rem 0 0;
`;

export const PrimaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 1rem;
  padding: 0.625rem 1.25rem;
  border-radius: 0.5rem;
  background: ${theme.colors.primary};
  color: #fff !important;
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.2s;

  &:hover {
    background: ${theme.colors.primaryHover};
  }
`;

export const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.875rem 1.5rem;
  border-radius: 0.375rem;
  background: ${theme.colors.primary};
  color: #fff !important;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.2s;

  &:hover {
    background: ${theme.colors.primaryHover};
  }
`;

export const ActionButton = styled.button`
  margin-top: 0.5rem;
  padding: 0.625rem 1.25rem;
  border: none;
  border-radius: 0.5rem;
  background: ${theme.colors.primary};
  color: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${theme.colors.primaryHover};
  }
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  margin-bottom: 2rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: ${theme.colors.textMuted};
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.text};
  }
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: ${theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: ${theme.breakpoints.xl}) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 4rem 1.5rem;
  border: 1px dashed ${theme.colors.borderDark};
  border-radius: 0.75rem;
  background: ${theme.colors.surface};
  text-align: center;
`;

export const PaginationWrap = styled.div`
  margin-top: 2.5rem;
`;

export const Skeleton = styled.div<{ $width?: string; $height?: string }>`
  width: ${({ $width }) => $width ?? "100%"};
  height: ${({ $height }) => $height ?? "1rem"};
  border-radius: 0.5rem;
  background: ${theme.colors.skeleton};
  animation: ${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;
