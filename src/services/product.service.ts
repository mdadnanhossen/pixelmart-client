
import apiRequest, { type ApiResponse } from "@/lib/api";

export interface ProductQueryParams {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price-low" | "price-high" | "newest";
  page?: number;
  limit?: number;
}

export type ProductStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "archived";

export interface ProductFile {
  url: string;
  publicId: string;
}

export interface ProductCategory {
  _id: string;
  name: string;
  slug?: string;
}

export interface ProductSeller {
  _id: string;
  name?: string;
  storeName?: string;
}

export interface Product {
  _id: string;

  sellerId: string | ProductSeller;
  categoryId: string | ProductCategory;

  title: string;
  slug: string;
  description: string;

  price: number;
  discountPrice?: number;

  thumbnail: string;
  previewImages?: string[];

  productFile?: ProductFile;

  tags: string[];
  features: string[];

  status: ProductStatus;
  rejectionReason?: string;

  averageRating?: number;
  totalReviews?: number;

  createdAt?: string;
  updatedAt?: string;
}

export interface ProductPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductStatusCounts {
  pending: number;
  approved: number;
  rejected: number;
  archived: number;
  total: number;
}

export interface ProductListResponse {
  success: boolean;
  message: string;
  data: Product[];
  pagination: ProductPagination;
}

export interface AdminProductListResponse extends ProductListResponse {
  statusCounts: ProductStatusCounts;
}

export interface AdminProductQueryParams {
  status?: ProductStatus;
  search?: string;
  page?: number;
  limit?: number;
}

export const productService = {
  // Public: only approved products are returned by the API
  getApprovedProducts(params?: ProductQueryParams) {
    return apiRequest<ProductListResponse>("/api/v1/products", {
      method: "GET",
      params: params as Record<
        string,
        string | number | boolean | undefined
      >,
    });
  },

  // Admin: all products with status filter, search and pagination
  getAllProductsForAdmin(params?: AdminProductQueryParams) {
    return apiRequest<AdminProductListResponse>(
      "/api/v1/products/admin/all",
      {
        method: "GET",
        params: params as Record<
          string,
          string | number | boolean | undefined
        >,
      }
    );
  },

  // Admin: full product details for review
  getProductForAdmin(id: string) {
    return apiRequest<ApiResponse<Product>>(
      `/api/v1/products/admin/${id}`,
      { method: "GET" }
    );
  },

  // Admin: approve / reject / archive / restore a product
  updateProductStatus(
    id: string,
    data: { status: ProductStatus; rejectionReason?: string }
  ) {
    return apiRequest<ApiResponse<Product>>(
      `/api/v1/products/admin/${id}/status`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      }
    );
  },
};
