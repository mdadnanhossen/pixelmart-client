
import type { ReactNode } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export const instant = false;

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["Buyer"]}>
      {children}
    </ProtectedRoute>
  );
}
