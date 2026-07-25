export type ProductSort =
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "title-asc";

export interface ProductsFilterParams {
  query?: string;
  category?: string;
  sort?: ProductSort;
}

export const PRODUCT_SORT_OPTIONS: {
  value: ProductSort | "";
  label: string;
}[] = [
  { value: "", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Top Rated" },
  { value: "title-asc", label: "Title: A to Z" },
];

export function parseProductSort(sort?: string): {
  sortBy?: string;
  order?: "asc" | "desc";
} {
  switch (sort) {
    case "price-asc":
      return { sortBy: "price", order: "asc" };
    case "price-desc":
      return { sortBy: "price", order: "desc" };
    case "rating-desc":
      return { sortBy: "rating", order: "desc" };
    case "title-asc":
      return { sortBy: "title", order: "asc" };
    default:
      return {};
  }
}

export function isProductSort(value: string | undefined): value is ProductSort {
  return PRODUCT_SORT_OPTIONS.some(
    (option) => option.value !== "" && option.value === value,
  );
}

export function buildProductsHref({
  query,
  page = 1,
}: {
  query?: string;
  page?: number;
} = {}) {
  const params = new URLSearchParams();

  if (query) {
    params.set("q", query);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const queryString = params.toString();
  return queryString ? `/products?${queryString}` : "/products";
}

export function hasActiveFilters({
  category,
  sort,
}: Pick<ProductsFilterParams, "category" | "sort">) {
  return Boolean(category || sort);
}
