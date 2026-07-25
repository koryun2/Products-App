"use client";

import styled from "styled-components";
import { theme } from "@/lib/theme";
import {
  PRODUCT_SORT_OPTIONS,
  hasActiveFilters,
  isProductSort,
  type ProductSort,
} from "@/lib/filters";
import type { ProductCategory } from "@/lib/types";

interface ProductFiltersProps {
  category?: string;
  sort?: ProductSort;
  categories: ProductCategory[];
  onCategoryChange: (category?: string) => void;
  onSortChange: (sort?: ProductSort) => void;
  onClear: () => void;
}

const FiltersBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.75rem;
  margin-bottom: 2rem;
`;

const FilterField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  min-width: 11rem;
`;

const FilterLabel = styled.label`
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${theme.colors.textLight};
`;

const Select = styled.select`
  padding: 0.625rem 0.875rem;
  border: 1px solid ${theme.colors.borderDark};
  border-radius: 0.5rem;
  background: ${theme.colors.surface};
  font-size: 0.875rem;
  color: ${theme.colors.text};
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: ${theme.colors.textLight};
    box-shadow: 0 0 0 3px ${theme.colors.border};
  }
`;

const ClearButton = styled.button`
  padding: 0.625rem 0.875rem;
  border: 1px solid ${theme.colors.borderDark};
  border-radius: 0.5rem;
  background: transparent;
  color: ${theme.colors.textMuted};
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;

  &:hover {
    border-color: ${theme.colors.text};
    color: ${theme.colors.text};
  }
`;

export default function ProductFilters({
  category,
  sort,
  categories,
  onCategoryChange,
  onSortChange,
  onClear,
}: ProductFiltersProps) {
  return (
    <FiltersBar>
      <FilterField>
        <FilterLabel htmlFor="product-category">Category</FilterLabel>
        <Select
          id="product-category"
          value={category ?? ""}
          onChange={(event) =>
            onCategoryChange(event.target.value || undefined)
          }
        >
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </Select>
      </FilterField>

      <FilterField>
        <FilterLabel htmlFor="product-sort">Sort by</FilterLabel>
        <Select
          id="product-sort"
          value={sort ?? ""}
          onChange={(event) => {
            const value = event.target.value;
            onSortChange(isProductSort(value) ? value : undefined);
          }}
        >
          {PRODUCT_SORT_OPTIONS.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </FilterField>

      {hasActiveFilters({ category, sort }) ? (
        <ClearButton type="button" onClick={onClear}>
          Clear filters
        </ClearButton>
      ) : null}
    </FiltersBar>
  );
}
