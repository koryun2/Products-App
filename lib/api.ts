import { API_BASE_URL, PRODUCTS_PAGE_SIZE } from "./constants";
import { parseProductSort } from "./filters";
import type {
  Product,
  ProductCategory,
  ProductNotFoundResponse,
  ProductsResponse,
} from "./types";

export class ProductsApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProductsApiError";
  }
}

interface FetchProductsOptions {
  query?: string;
  category?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

function buildProductsEndpoint({
  query,
  category,
  sort,
  skip,
  limit,
}: {
  query?: string;
  category?: string;
  sort?: string;
  skip: number;
  limit: number;
}) {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  const { sortBy, order } = parseProductSort(sort);

  if (sortBy) {
    params.set("sortBy", sortBy);
  }

  if (order) {
    params.set("order", order);
  }

  if (query && category) {
    params.set("q", query);
    return `${API_BASE_URL}/products/search?${params.toString()}`;
  }

  if (query) {
    params.set("q", query);
    return `${API_BASE_URL}/products/search?${params.toString()}`;
  }

  if (category) {
    return `${API_BASE_URL}/products/category/${encodeURIComponent(category)}?${params.toString()}`;
  }

  return `${API_BASE_URL}/products?${params.toString()}`;
}

async function requestProducts(url: string): Promise<ProductsResponse> {
  const response = await fetch(url, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new ProductsApiError("Failed to fetch products.");
  }

  return response.json() as Promise<ProductsResponse>;
}

export async function fetchProducts({
  query,
  category,
  sort,
  page = 1,
  limit = PRODUCTS_PAGE_SIZE,
}: FetchProductsOptions = {}): Promise<ProductsResponse> {
  const skip = (page - 1) * limit;

  if (query && category) {
    const searchParams = new URLSearchParams({
      q: query,
      limit: "0",
    });
    const { sortBy, order } = parseProductSort(sort);

    if (sortBy) {
      searchParams.set("sortBy", sortBy);
    }

    if (order) {
      searchParams.set("order", order);
    }

    const searchResponse = await requestProducts(
      `${API_BASE_URL}/products/search?${searchParams.toString()}`,
    );
    const filteredProducts = searchResponse.products.filter(
      (product) => product.category === category,
    );

    return {
      products: filteredProducts.slice(skip, skip + limit),
      total: filteredProducts.length,
      skip,
      limit,
    };
  }

  return requestProducts(
    buildProductsEndpoint({ query, category, sort, skip, limit }),
  );
}

export async function fetchCategories(): Promise<ProductCategory[]> {
  const response = await fetch(`${API_BASE_URL}/products/categories`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new ProductsApiError("Failed to fetch categories.");
  }

  return response.json() as Promise<ProductCategory[]>;
}

export async function fetchProduct(id: number): Promise<Product | null> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    next: { revalidate: 60 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new ProductsApiError("Failed to fetch product.");
  }

  const data = (await response.json()) as Product | ProductNotFoundResponse;

  if ("message" in data) {
    return null;
  }

  return data;
}
