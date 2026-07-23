import { API_BASE_URL, PRODUCTS_PAGE_SIZE } from "./constants";
import type {
  Product,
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
  page?: number;
  limit?: number;
}

export async function fetchProducts({
  query,
  page = 1,
  limit = PRODUCTS_PAGE_SIZE,
}: FetchProductsOptions = {}): Promise<ProductsResponse> {
  const skip = (page - 1) * limit;
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  if (query) {
    params.set("q", query);
  }

  const endpoint = query
    ? `${API_BASE_URL}/products/search?${params.toString()}`
    : `${API_BASE_URL}/products?${params.toString()}`;

  const response = await fetch(endpoint, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new ProductsApiError("Failed to fetch products.");
  }

  return response.json() as Promise<ProductsResponse>;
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
