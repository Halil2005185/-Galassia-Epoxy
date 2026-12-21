import axios from "axios";
import apiClient from "./client";
import { demoProducts } from "@/lib/demo/catalog";
import type { Product, ProductListResponse } from "./types";

// DEMO_MODE=true always serves the bundled demo catalog. Otherwise the demo
// catalog is only a fallback for when the backend can't be reached at all
// (no response — connection refused, DNS failure, timeout), so the site
// still renders as a portfolio piece without MongoDB/R2. A real HTTP error
// from a running backend (e.g. a 500) is still surfaced as an error.
const DEMO_MODE = process.env.DEMO_MODE === "true";

function isUnreachable(error: unknown): boolean {
  return axios.isAxiosError(error) && !error.response;
}

function demoPage(page: number, limit: number): ProductListResponse {
  const start = (page - 1) * limit;
  return {
    products: demoProducts.slice(start, start + limit),
    total: demoProducts.length,
    page,
    pages: Math.max(1, Math.ceil(demoProducts.length / limit)),
  };
}

export async function getProducts(page = 1, limit = 100): Promise<ProductListResponse> {
  if (DEMO_MODE) return demoPage(page, limit);

  try {
    const { data } = await apiClient.get<ProductListResponse>("/products", {
      params: { page, limit },
    });
    return data;
  } catch (error) {
    if (isUnreachable(error)) return demoPage(page, limit);
    throw error;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (DEMO_MODE) return demoProducts.find((p) => p.slug === slug) ?? null;

  try {
    const { data } = await apiClient.get<Product>(`/products/slug/${slug}`);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    if (isUnreachable(error)) return demoProducts.find((p) => p.slug === slug) ?? null;
    throw error;
  }
}
