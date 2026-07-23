"use client";

import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";
import {
  buildProductsPageHref,
  getPaginationRange,
} from "@/lib/pagination";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  query?: string;
}

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const PageLink = styled(Link)<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.5rem;
  height: 2.5rem;
  padding: 0 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid
    ${({ $active }) => ($active ? theme.colors.primary : theme.colors.borderDark)};
  background: ${({ $active }) => ($active ? theme.colors.primary : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : theme.colors.textMuted)};
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.2s, color 0.2s, border-color 0.2s;

  &:hover {
    background: ${({ $active }) =>
      $active ? theme.colors.primary : theme.colors.background};
  }
`;

const ControlButton = styled(PageLink)``;

const ControlText = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.5rem;
  height: 2.5rem;
  padding: 0 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid ${theme.colors.border};
  color: ${theme.colors.textLight};
  font-size: 0.875rem;
  font-weight: 500;
  cursor: not-allowed;
`;

const Ellipsis = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  height: 2.5rem;
  color: ${theme.colors.textLight};
  font-size: 0.875rem;
`;

const PageSummary = styled.p`
  width: 100%;
  margin: 0 0 0.75rem;
  text-align: center;
  font-size: 0.875rem;
  color: ${theme.colors.textMuted};
`;

export default function Pagination({
  currentPage,
  totalPages,
  query,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = getPaginationRange(currentPage, totalPages);

  return (
    <Nav aria-label="Products pagination">
      <PageSummary>
        Page {currentPage} of {totalPages}
      </PageSummary>

      {currentPage > 1 ? (
        <ControlButton href={buildProductsPageHref(currentPage - 1, query)}>
          Previous
        </ControlButton>
      ) : (
        <ControlText>Previous</ControlText>
      )}

      {pages.map((page, index) =>
        page === "ellipsis" ? (
          <Ellipsis key={`ellipsis-${index}`}>…</Ellipsis>
        ) : (
          <PageLink
            key={page}
            href={buildProductsPageHref(page, query)}
            aria-current={page === currentPage ? "page" : undefined}
            $active={page === currentPage}
          >
            {page}
          </PageLink>
        ),
      )}

      {currentPage < totalPages ? (
        <ControlButton href={buildProductsPageHref(currentPage + 1, query)}>
          Next
        </ControlButton>
      ) : (
        <ControlText>Next</ControlText>
      )}
    </Nav>
  );
}
