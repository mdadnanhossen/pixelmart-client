
import apiRequest, { type ApiResponse } from "@/lib/api";

export type AdminActivityType = "product" | "seller" | "user" | "category";

export interface AdminActivity {
  id: string;
  type: AdminActivityType;
  title: string;
  description: string;
  /** ISO timestamp of the underlying record's creation */
  timestamp: string;
}

export type AdminPendingActionKey = "products" | "sellers";

export interface AdminPendingAction {
  key: AdminPendingActionKey;
  title: string;
  description: string;
  count: number;
}

export interface AdminDashboardStats {
  totals: {
    users: number;
    sellers: number;
    products: number;
    categories: number;
    pendingProducts: number;
    approvedProducts: number;
    pendingSellers: number;
  };
  thisMonth: {
    users: number;
    sellers: number;
    products: number;
  };
  revenue: {
    available: boolean;
    total: number | null;
    reason: string;
  };
  pendingActions: AdminPendingAction[];
  activities: AdminActivity[];
}

export const adminService = {
  getDashboardStats: () =>
    apiRequest<ApiResponse<AdminDashboardStats>>("/api/v1/admin/stats"),
};
