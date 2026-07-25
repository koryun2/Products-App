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
  onPageChange?: (page: number) => void;
}

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const pageButtonStyles = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.5rem;
  height: 2.5rem;
  padding: 0 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
`;

const PageLink = styled(Link)<{ $active?: boolean }>`
  ${pageButtonStyles}
  border: 1px solid
    ${({ $active }) => ($active ? theme.colors.primary : theme.colors.borderDark)};
  background: ${({ $active }) => ($active ? theme.colors.primary : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : theme.colors.textMuted)};
  text-decoration: none;

  &:hover {
    background: ${({ $active }) =>
      $active ? theme.colors.primary : theme.colors.background};
  }
`;

const PageButton = styled.button<{ $active?: boolean }>`
  ${pageButtonStyles}
  border: 1px solid
    ${({ $active }) => ($active ? theme.colors.primary : theme.colors.borderDark)};
  background: ${({ $active }) => ($active ? theme.colors.primary : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : theme.colors.textMuted)};
  cursor: pointer;

  &:hover {
    background: ${({ $active }) =>
      $active ? theme.colors.primary : theme.colors.background};
  }
`;

const ControlText = styled.span`
  ${pageButtonStyles}
  border: 1px solid ${theme.colors.border};
  color: ${theme.colors.textLight};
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
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = getPaginationRange(currentPage, totalPages);

  if (onPageChange) {
    return (
      <Nav aria-label="Products pagination">
        <PageSummary>
          Page {currentPage} of {totalPages}
        </PageSummary>

        {currentPage > 1 ? (
          <PageButton type="button" onClick={() => onPageChange(currentPage - 1)}>
            Previous
          </PageButton>
        ) : (
          <ControlText>Previous</ControlText>
        )}

        {pages.map((page, index) =>
          page === "ellipsis" ? (
            <Ellipsis key={`ellipsis-${index}`}>…</Ellipsis>
          ) : (
            <PageButton
              key={page}
              type="button"
              aria-current={page === currentPage ? "page" : undefined}
              $active={page === currentPage}
              onClick={() => onPageChange(page)}
            >
              {page}
            </PageButton>
          ),
        )}

        {currentPage < totalPages ? (
          <PageButton type="button" onClick={() => onPageChange(currentPage + 1)}>
            Next
          </PageButton>
        ) : (
          <ControlText>Next</ControlText>
        )}
      </Nav>
    );
  }

  return (
    <Nav aria-label="Products pagination">
      <PageSummary>
        Page {currentPage} of {totalPages}
      </PageSummary>

      {currentPage > 1 ? (
        <PageLink href={buildProductsPageHref(currentPage - 1, { query })}>
          Previous
        </PageLink>
      ) : (
        <ControlText>Previous</ControlText>
      )}

      {pages.map((page, index) =>
        page === "ellipsis" ? (
          <Ellipsis key={`ellipsis-${index}`}>…</Ellipsis>
        ) : (
          <PageLink
            key={page}
            href={buildProductsPageHref(page, { query })}
            aria-current={page === currentPage ? "page" : undefined}
            $active={page === currentPage}
          >
            {page}
          </PageLink>
        ),
      )}

      {currentPage < totalPages ? (
        <PageLink href={buildProductsPageHref(currentPage + 1, { query })}>
          Next
        </PageLink>
      ) : (
        <ControlText>Next</ControlText>
      )}
    </Nav>
  );
}
