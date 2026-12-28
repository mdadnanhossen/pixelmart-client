
import apiRequest, { type ApiResponse } from "@/lib/api";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentCategory?: string | { _id: string; name?: string } | null;
  isActive: boolean;
  productCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryFormData {
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  isActive?: boolean;
}

export type CategoryListResponse = ApiResponse<Category[]>;
export type CategoryResponse = ApiResponse<Category>;

export const categoryService = {
  // Public / seller: only active categories
  getActiveCategories() {
    return apiRequest<CategoryListResponse>("/api/v1/categories", {
      method: "GET",
    });
  },

  // Admin: every category (active + inactive) with product counts
  getAllCategoriesForAdmin() {
    return apiRequest<CategoryListResponse>(
      "/api/v1/categories/admin/all",
      { method: "GET" }
    );
  },

  createCategory(data: CategoryFormData) {
    return apiRequest<CategoryResponse>("/api/v1/categories", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  updateCategory(id: string, data: Partial<CategoryFormData>) {
    return apiRequest<CategoryResponse>(`/api/v1/categories/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  deleteCategory(id: string) {
    return apiRequest<ApiResponse<{ _id: string; name: string }>>(
      `/api/v1/categories/${id}`,
      { method: "DELETE" }
    );
  },
};
